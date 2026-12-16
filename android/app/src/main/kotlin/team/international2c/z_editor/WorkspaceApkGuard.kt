package team.international2c.c_editor

import java.io.File
import java.io.FileInputStream

internal class ApkInstallException(val code: String) : Exception(code)

internal data class ApkFileIdentity(
    val device: Long,
    val inode: Long,
    val size: Long,
    val modifiedSeconds: Long,
    val modifiedNanos: Long,
    val changedSeconds: Long,
    val changedNanos: Long,
)

internal typealias ApkFileIdentityReader = (FileInputStream, File) -> ApkFileIdentity

internal data class WorkspaceApk(
    val file: File,
    val root: File,
    val size: Long,
    val modified: Long,
    val identity: ApkFileIdentity? = null,
)

/** Validates one selected APK without copying or reading its contents. */
internal object WorkspaceApkGuard {
    fun validate(
        path: String,
        workspaceRoot: String,
        identityReader: ApkFileIdentityReader? = null,
    ): WorkspaceApk {
        if (path.isBlank() || workspaceRoot.isBlank() ||
            path.indexOf('\u0000') >= 0 || workspaceRoot.indexOf('\u0000') >= 0
        ) {
            throw ApkInstallException("apkInstallInvalidFile")
        }
        try {
            val requested = File(path)
            val requestedRoot = File(workspaceRoot)
            if (!requested.isAbsolute || !requestedRoot.isAbsolute ||
                !requested.extension.equals("apk", ignoreCase = true)
            ) {
                throw ApkInstallException("apkInstallInvalidFile")
            }
            val root = requestedRoot.canonicalFile
            val file = requested.canonicalFile
            // A workspace must be a real directory, never the filesystem root.
            if (!root.isDirectory || root.parentFile == null || !isWithin(file, root)) {
                throw ApkInstallException("apkInstallOutsideWorkspace")
            }
            if (!file.extension.equals("apk", ignoreCase = true)) {
                throw ApkInstallException("apkInstallInvalidFile")
            }
            if (!file.isFile || !file.canRead()) {
                throw ApkInstallException("apkInstallFileUnavailable")
            }
            FileInputStream(file).use { input ->
                val size = input.channel.size()
                if (size <= 0) throw ApkInstallException("apkInstallInvalidFile")
                // Recheck canonical scope after opening and after binding the
                // descriptor identity, in case a directory or symlink changed.
                if (file.canonicalFile != file || root.canonicalFile != root) {
                    throw ApkInstallException("apkInstallOutsideWorkspace")
                }
                val identity = identityReader?.invoke(input, file)
                if (file.canonicalFile != file || root.canonicalFile != root ||
                    (identity != null && identity.size != size)
                ) {
                    throw ApkInstallException("apkInstallFileUnavailable")
                }
                return WorkspaceApk(file, root, size, file.lastModified(), identity)
            }
        } catch (failure: ApkInstallException) {
            throw failure
        } catch (_: Exception) {
            throw ApkInstallException("apkInstallFileUnavailable")
        }
    }

    private fun isWithin(file: File, root: File): Boolean {
        var ancestor = file.parentFile
        while (ancestor != null) {
            if (ancestor == root) return true
            ancestor = ancestor.parentFile
        }
        return false
    }
}

/** Persisted metadata only. It remains usable after the editor process restarts. */
internal data class ApkInstallGrantRecord(
    val token: String,
    val path: String,
    val root: String,
    val displayName: String,
    val size: Long,
    val modified: Long,
    val createdAt: Long,
    val expiresAt: Long,
    val identity: ApkFileIdentity,
) {
    fun resolve(now: Long, identityReader: ApkFileIdentityReader): WorkspaceApk {
        if (createdAt < 0 || expiresAt <= createdAt ||
            expiresAt - createdAt > TTL_MILLIS || now >= expiresAt ||
            now < createdAt - 60_000L || size <= 0 || modified < 0 ||
            identity.device < 0 || identity.inode < 0 || identity.size != size
        ) {
            throw ApkInstallException("apkInstallFileUnavailable")
        }
        val selected = WorkspaceApkGuard.validate(path, root, identityReader)
        if (selected.file.path != path || selected.root.path != root ||
            selected.file.name != displayName || selected.size != size ||
            selected.modified != modified || selected.identity != identity
        ) {
            throw ApkInstallException("apkInstallFileUnavailable")
        }
        return selected
    }

    companion object {
        const val TTL_MILLIS = 60 * 60 * 1000L
    }
}
