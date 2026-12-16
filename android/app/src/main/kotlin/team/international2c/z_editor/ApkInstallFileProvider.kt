package team.international2c.c_editor

import android.content.ContentProvider
import android.content.ContentValues
import android.content.Context
import android.content.Intent
import android.content.pm.ProviderInfo
import android.database.Cursor
import android.database.MatrixCursor
import android.net.Uri
import android.os.ParcelFileDescriptor
import android.os.Build
import android.provider.OpenableColumns
import android.system.Os
import android.system.OsConstants
import android.system.StructStat
import java.io.File
import java.io.FileDescriptor
import java.io.FileInputStream
import java.io.FileNotFoundException
import java.util.UUID

internal const val APK_INSTALL_MIME = "application/vnd.android.package-archive"

/**
 * A private single-file provider. There are no filesystem path roots in its URI
 * space: only the current opaque token can name a previously approved APK.
 */
class ApkInstallFileProvider : ContentProvider() {
    override fun attachInfo(context: Context, info: ProviderInfo) {
        if (info.exported || !info.grantUriPermissions) {
            throw SecurityException("APK sharing requires a private grant-only provider")
        }
        super.attachInfo(context, info)
    }

    override fun onCreate(): Boolean = context != null

    override fun getType(uri: Uri): String {
        ApkInstallGrantStore.resolve(providerContext(), uri)
        return APK_INSTALL_MIME
    }

    override fun query(
        uri: Uri,
        projection: Array<out String>?,
        selection: String?,
        selectionArgs: Array<out String>?,
        sortOrder: String?,
    ): Cursor {
        val selected = ApkInstallGrantStore.resolve(providerContext(), uri)
        val columns = (projection ?: arrayOf(OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE))
            .filter { it == OpenableColumns.DISPLAY_NAME || it == OpenableColumns.SIZE }
            .toTypedArray()
        return MatrixCursor(columns, 1).apply {
            addRow(Array<Any?>(columns.size) { index ->
                when (columns[index]) {
                    OpenableColumns.DISPLAY_NAME -> selected.file.name
                    OpenableColumns.SIZE -> selected.size
                    else -> null
                }
            })
        }
    }

    override fun openFile(uri: Uri, mode: String): ParcelFileDescriptor {
        if (mode != "r") throw FileNotFoundException("APK access is read only")
        val selected = ApkInstallGrantStore.resolve(providerContext(), uri)
        val identity = selected.identity ?: throw FileNotFoundException("APK share unavailable")
        // O_NOFOLLOW rejects a final-component symlink; fstat binds the actual
        // descriptor to the approved device/inode, even if a path was replaced.
        val descriptor = try {
            Os.open(
                selected.file.path,
                OsConstants.O_RDONLY or OsConstants.O_NOFOLLOW or OsConstants.O_CLOEXEC,
                0,
            )
        } catch (_: Exception) {
            throw FileNotFoundException("Selected APK is unavailable")
        }
        try {
            if (ApkInstallFileIdentity.fromDescriptor(descriptor) != identity ||
                selected.file.canonicalFile != selected.file ||
                selected.root.canonicalFile != selected.root ||
                selected.file.lastModified() != selected.modified
            ) {
                throw FileNotFoundException("Selected APK changed")
            }
            return ParcelFileDescriptor.dup(descriptor)
        } catch (_: Exception) {
            throw FileNotFoundException("Selected APK is unavailable")
        } finally {
            Os.close(descriptor)
        }
    }

    override fun insert(uri: Uri, values: ContentValues?): Uri =
        throw UnsupportedOperationException("APK access is read only")

    override fun update(
        uri: Uri,
        values: ContentValues?,
        selection: String?,
        selectionArgs: Array<out String>?,
    ): Int = throw UnsupportedOperationException("APK access is read only")

    override fun delete(uri: Uri, selection: String?, selectionArgs: Array<out String>?): Int =
        throw UnsupportedOperationException("APK access is read only")

    private fun providerContext(): Context = context ?: throw FileNotFoundException("APK unavailable")
}

/** One short-lived record in app-private preferences, never any APK bytes. */
internal object ApkInstallGrantStore {
    private const val PREFERENCES = "c_editor_apk_install_share"

    private fun authority(context: Context): String = "${context.packageName}.apk_installer"

    private fun uriFor(context: Context, token: String, name: String): Uri = Uri.Builder()
        .scheme("content")
        .authority(authority(context))
        .appendPath(token)
        .appendPath(name)
        .build()

    @Synchronized
    fun issue(context: Context, selected: WorkspaceApk): Uri {
        val preferences = context.getSharedPreferences(PREFERENCES, Context.MODE_PRIVATE)
        val previous = readRecord(context)
        val identity = selected.identity ?: throw ApkInstallException("apkInstallFileUnavailable")
        val now = System.currentTimeMillis()
        val record = ApkInstallGrantRecord(
            UUID.randomUUID().toString(), selected.file.path, selected.root.path,
            selected.file.name, selected.size, selected.modified,
            now, now + ApkInstallGrantRecord.TTL_MILLIS,
            identity,
        )
        if (!preferences.edit().clear()
                .putString("token", record.token)
                .putString("path", record.path)
                .putString("root", record.root)
                .putString("displayName", record.displayName)
                .putLong("size", record.size)
                .putLong("modified", record.modified)
                .putLong("createdAt", record.createdAt)
                .putLong("expiresAt", record.expiresAt)
                .putLong("device", identity.device)
                .putLong("inode", identity.inode)
                .putLong("identitySize", identity.size)
                .putLong("modifiedSeconds", identity.modifiedSeconds)
                .putLong("modifiedNanos", identity.modifiedNanos)
                .putLong("changedSeconds", identity.changedSeconds)
                .putLong("changedNanos", identity.changedNanos)
                .commit()
        ) {
            throw ApkInstallException("apkInstallFailed")
        }
        if (previous != null) {
            context.revokeUriPermission(
                uriFor(context, previous.token, previous.displayName),
                Intent.FLAG_GRANT_READ_URI_PERMISSION,
            )
        }
        return uriFor(context, record.token, record.displayName)
    }

    @Synchronized
    fun resolve(context: Context, uri: Uri): WorkspaceApk {
        if (uri.scheme != "content" || uri.authority != authority(context) ||
            uri.query != null || uri.fragment != null || uri.pathSegments.size != 2
        ) {
            throw FileNotFoundException("APK share unavailable")
        }
        val record = readRecord(context) ?: throw FileNotFoundException("APK share unavailable")
        if (uri.pathSegments[0] != record.token || uri.pathSegments[1] != record.displayName) {
            throw FileNotFoundException("APK share unavailable")
        }
        try {
            return record.resolve(System.currentTimeMillis(), ApkInstallFileIdentity::capture)
        } catch (_: Exception) {
            throw FileNotFoundException("APK share expired or file changed")
        }
    }

    @Synchronized
    fun discard(context: Context, uri: Uri) {
        val preferences = context.getSharedPreferences(PREFERENCES, Context.MODE_PRIVATE)
        if (preferences.getString("token", null) == uri.pathSegments.firstOrNull()) {
            preferences.edit().clear().commit()
        }
        context.revokeUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION)
    }

    private fun readRecord(context: Context): ApkInstallGrantRecord? {
        return try {
            val preferences = context.getSharedPreferences(PREFERENCES, Context.MODE_PRIVATE)
            ApkInstallGrantRecord(
                preferences.getString("token", null) ?: return null,
                preferences.getString("path", null) ?: return null,
                preferences.getString("root", null) ?: return null,
                preferences.getString("displayName", null) ?: return null,
                preferences.getLong("size", -1),
                preferences.getLong("modified", -1),
                preferences.getLong("createdAt", -1),
                preferences.getLong("expiresAt", -1),
                ApkFileIdentity(
                    preferences.getLong("device", -1),
                    preferences.getLong("inode", -1),
                    preferences.getLong("identitySize", -1),
                    preferences.getLong("modifiedSeconds", -1),
                    preferences.getLong("modifiedNanos", -1),
                    preferences.getLong("changedSeconds", -1),
                    preferences.getLong("changedNanos", -1),
                ),
            )
        } catch (_: Exception) {
            null
        }
    }
}

/** Android descriptor identity, separated from the platform-neutral path guard. */
internal object ApkInstallFileIdentity {
    fun capture(input: FileInputStream, file: File): ApkFileIdentity {
        val opened = fromDescriptor(input.fd)
        if (opened != fromStat(Os.stat(file.path))) {
            throw ApkInstallException("apkInstallFileUnavailable")
        }
        return opened
    }

    fun fromDescriptor(descriptor: FileDescriptor): ApkFileIdentity =
        fromStat(Os.fstat(descriptor))

    private fun fromStat(stat: StructStat): ApkFileIdentity {
        if (!OsConstants.S_ISREG(stat.st_mode)) {
            throw ApkInstallException("apkInstallFileUnavailable")
        }
        return ApkFileIdentity(
            stat.st_dev, stat.st_ino, stat.st_size,
            stat.st_mtime,
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O_MR1) stat.st_mtim.tv_nsec else -1,
            stat.st_ctime,
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O_MR1) stat.st_ctim.tv_nsec else -1,
        )
    }
}
