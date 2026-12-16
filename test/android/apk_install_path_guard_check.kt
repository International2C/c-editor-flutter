@file:JvmName("ApkInstallPathGuardCheck")

package team.international2c.c_editor

import java.io.File
import java.nio.file.Files

/** Standalone JVM checks: no Android device, Gradle dependency or APK contents. */
fun main() {
    val scratch = Files.createTempDirectory("apk_install_guard_").toFile()
    var checks = 0
    fun expectCode(code: String, action: () -> Unit) {
        try {
            action()
            error("Expected $code")
        } catch (failure: ApkInstallException) {
            check(failure.code == code) { "Expected $code, got ${failure.code}" }
        }
        checks++
    }
    try {
        val root = File(scratch, "workspace").apply { mkdir() }
        val nested = File(root, "nested").apply { mkdir() }
        val source = File(nested, "关卡测试.APK").apply { writeBytes(byteArrayOf(1, 2, 3, 4)) }
        val original = source.readBytes()
        val originalFiles = scratch.walkTopDown().map { it.relativeTo(scratch).path }.toSet()
        val selected = WorkspaceApkGuard.validate(source.path, root.path)
        check(selected.file == source.canonicalFile && selected.root == root.canonicalFile)
        check(selected.size == 4L && selected.modified == source.lastModified())
        check(source.readBytes().contentEquals(original))
        check(originalFiles == scratch.walkTopDown().map { it.relativeTo(scratch).path }.toSet())
        checks++

        val now = System.currentTimeMillis()
        val identity = ApkFileIdentity(1, 2, selected.size, now / 1000, 0, now / 1000, 0)
        val identityReader: ApkFileIdentityReader = { _, _ -> identity }
        val persisted = ApkInstallGrantRecord(
            "opaque-token", selected.file.path, selected.root.path, selected.file.name,
            selected.size, selected.modified, now, now + ApkInstallGrantRecord.TTL_MILLIS,
            identity,
        )
        // Constructing a fresh record simulates restoring only private metadata.
        check(persisted.copy().resolve(now, identityReader).file == source.canonicalFile)
        checks++
        expectCode("apkInstallFileUnavailable") { persisted.resolve(persisted.expiresAt, identityReader) }
        expectCode("apkInstallFileUnavailable") { persisted.resolve(now - 61_000L, identityReader) }
        expectCode("apkInstallFileUnavailable") {
            persisted.copy(expiresAt = now + ApkInstallGrantRecord.TTL_MILLIS + 1).resolve(now, identityReader)
        }
        expectCode("apkInstallFileUnavailable") { persisted.copy(size = 99).resolve(now, identityReader) }
        expectCode("apkInstallFileUnavailable") { persisted.copy(modified = selected.modified + 1).resolve(now, identityReader) }
        expectCode("apkInstallFileUnavailable") { persisted.copy(displayName = "other.apk").resolve(now, identityReader) }
        expectCode("apkInstallFileUnavailable") {
            persisted.resolve(now) { _, _ -> identity.copy(inode = identity.inode + 1) }
        }
        expectCode("apkInstallFileUnavailable") {
            persisted.resolve(now) { _, _ -> identity.copy(changedNanos = 1) }
        }

        expectCode("apkInstallInvalidFile") { WorkspaceApkGuard.validate("relative.apk", root.path) }
        expectCode("apkInstallInvalidFile") { WorkspaceApkGuard.validate(source.path, "relative") }
        expectCode("apkInstallInvalidFile") { WorkspaceApkGuard.validate(source.path + '\u0000', root.path) }
        val text = File(root, "level.json").apply { writeText("{}") }
        expectCode("apkInstallInvalidFile") { WorkspaceApkGuard.validate(text.path, root.path) }
        val empty = File(root, "empty.apk").apply { createNewFile() }
        expectCode("apkInstallInvalidFile") { WorkspaceApkGuard.validate(empty.path, root.path) }
        expectCode("apkInstallFileUnavailable") {
            WorkspaceApkGuard.validate(File(root, "missing.apk").path, root.path)
        }
        val directory = File(root, "directory.apk").apply { mkdir() }
        expectCode("apkInstallFileUnavailable") { WorkspaceApkGuard.validate(directory.path, root.path) }
        val outside = File(scratch, "outside.apk").apply { writeText("outside") }
        expectCode("apkInstallOutsideWorkspace") { WorkspaceApkGuard.validate(outside.path, root.path) }
        expectCode("apkInstallOutsideWorkspace") {
            WorkspaceApkGuard.validate(File(nested, "../../outside.apk").path, root.path)
        }
        val sibling = File(scratch, "workspace-sibling").apply { mkdir() }
        val siblingApk = File(sibling, "test.apk").apply { writeText("other root") }
        expectCode("apkInstallOutsideWorkspace") { WorkspaceApkGuard.validate(siblingApk.path, root.path) }

        source.appendBytes(byteArrayOf(9))
        expectCode("apkInstallFileUnavailable") { persisted.resolve(now, identityReader) }
        source.delete()
        expectCode("apkInstallFileUnavailable") { persisted.resolve(now, identityReader) }

        val link = File(root, "outside-link.apk")
        try {
            Files.createSymbolicLink(link.toPath(), outside.toPath())
            if (link.canonicalFile == outside.canonicalFile) {
                expectCode("apkInstallOutsideWorkspace") { WorkspaceApkGuard.validate(link.path, root.path) }
                println("Symlink escape check passed")
            } else {
                println("Symlink escape check skipped: host File.canonicalFile does not resolve symbolic links")
            }
        } catch (_: java.io.IOException) {
            println("Symlink escape check skipped: host denies creating symbolic links")
        } catch (_: UnsupportedOperationException) {
            println("Symlink escape check skipped: host filesystem does not support symbolic links")
        }
        println("APK workspace/read-only/expiry/change checks passed: $checks")
    } finally {
        // Only this test's verified temporary tree is removed.
        val temporaryRoot = File(checkNotNull(System.getProperty("java.io.tmpdir"))).canonicalPath
        check(scratch.canonicalPath.startsWith(temporaryRoot + File.separator))
        scratch.deleteRecursively()
    }
}
