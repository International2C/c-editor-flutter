package team.international2c.c_editor

import android.app.Activity
import android.content.ActivityNotFoundException
import android.content.ClipData
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.provider.Settings
import io.flutter.plugin.common.BinaryMessenger
import io.flutter.plugin.common.MethodChannel
import io.flutter.plugin.common.StandardMethodCodec

/** Opens only system UI after Flutter has obtained the user's confirmation. */
internal class ApkInstallerBridge(private val activity: Activity) {
    fun register(messenger: BinaryMessenger) {
        MethodChannel(
            messenger, "c_editor/apk_installer", StandardMethodCodec.INSTANCE,
            messenger.makeBackgroundTaskQueue(),
        ).setMethodCallHandler { call, result ->
            when (call.method) {
                "getApkInstallPermission" -> {
                    try {
                        result.success(hasPermission())
                    } catch (_: SecurityException) {
                        result.error("apkInstallPermissionDenied", null, null)
                    } catch (_: Exception) {
                        result.error("apkInstallFailed", null, null)
                    }
                }
                "openApkInstallPermissionSettings" -> onMain(result) {
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                        try {
                            activity.startActivity(Intent(
                                Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                                Uri.parse("package:${activity.packageName}"),
                            ))
                        } catch (_: ActivityNotFoundException) {
                            throw ApkInstallException("apkInstallSettingsUnavailable")
                        }
                    }
                }
                "openApkInstaller" -> {
                    val args = call.arguments as? Map<*, *>
                    val path = args?.get("path") as? String
                    val root = args?.get("workspaceRoot") as? String
                    val chooser = args?.get("chooseInstaller") as? Boolean ?: false
                    val title = args?.get("chooserTitle") as? String
                    try {
                        if (path == null || root == null) {
                            throw ApkInstallException("apkInstallInvalidFile")
                        }
                        val selected = WorkspaceApkGuard.validate(path, root, ApkInstallFileIdentity::capture)
                        if (!hasPermission()) {
                            throw ApkInstallException("apkInstallPermissionRequired")
                        }
                        val uri = ApkInstallGrantStore.issue(activity.applicationContext, selected)
                        onMain(result, uri) {
                            if (!hasPermission()) {
                                throw ApkInstallException("apkInstallPermissionRequired")
                            }
                            ApkInstallGrantStore.resolve(activity.applicationContext, uri)
                            val view = Intent(Intent.ACTION_VIEW).apply {
                                setDataAndType(uri, APK_INSTALL_MIME)
                                clipData = ClipData.newRawUri(selected.file.name, uri)
                                addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                            }
                            @Suppress("DEPRECATION")
                            val handlers = activity.packageManager.queryIntentActivities(
                                view, PackageManager.MATCH_DEFAULT_ONLY,
                            )
                            if (handlers.isEmpty()) {
                                throw ApkInstallException("apkInstallerUnavailable")
                            }
                            val launch = if (chooser) {
                                Intent.createChooser(view, title).apply {
                                    clipData = view.clipData
                                    addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                                }
                            } else {
                                view
                            }
                            activity.startActivity(launch)
                        }
                    } catch (failure: ApkInstallException) {
                        result.error(failure.code, null, null)
                    } catch (_: SecurityException) {
                        result.error("apkInstallPermissionDenied", null, null)
                    } catch (_: Exception) {
                        result.error("apkInstallFailed", null, null)
                    }
                }
                else -> result.notImplemented()
            }
        }
    }

    private fun hasPermission(): Boolean = Build.VERSION.SDK_INT < Build.VERSION_CODES.O ||
        activity.packageManager.canRequestPackageInstalls()

    private fun onMain(
        result: MethodChannel.Result,
        sharedUri: Uri? = null,
        action: () -> Unit,
    ) {
        activity.runOnUiThread {
            try {
                if (activity.isFinishing || activity.isDestroyed) {
                    throw ApkInstallException("apkInstallFailed")
                }
                action()
                // Only reports that system UI opened, never that an APK installed.
                result.success(null)
            } catch (failure: ApkInstallException) {
                discard(sharedUri)
                result.error(failure.code, null, null)
            } catch (_: ActivityNotFoundException) {
                discard(sharedUri)
                result.error("apkInstallerUnavailable", null, null)
            } catch (_: SecurityException) {
                discard(sharedUri)
                result.error("apkInstallPermissionDenied", null, null)
            } catch (_: java.io.FileNotFoundException) {
                discard(sharedUri)
                result.error("apkInstallFileUnavailable", null, null)
            } catch (_: Exception) {
                discard(sharedUri)
                result.error("apkInstallFailed", null, null)
            }
        }
    }

    private fun discard(uri: Uri?) {
        if (uri == null) return
        try {
            ApkInstallGrantStore.discard(activity.applicationContext, uri)
        } catch (_: Exception) {
            // A failed launch must not mask the original user-facing error.
        }
    }
}
