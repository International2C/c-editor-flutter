package team.international2c.c_editor

import android.content.Intent
import android.content.pm.ApplicationInfo
import android.content.pm.PackageInfo
import android.content.pm.PackageManager
import android.os.Build
import io.flutter.embedding.android.FlutterActivity
import io.flutter.embedding.engine.FlutterEngine
import io.flutter.plugin.common.MethodChannel
import io.flutter.plugin.common.StandardMethodCodec
import java.io.File
import java.io.FileInputStream

class MainActivity : FlutterActivity() {
    override fun configureFlutterEngine(flutterEngine: FlutterEngine) {
        super.configureFlutterEngine(flutterEngine)
        val messenger = flutterEngine.dartExecutor.binaryMessenger
        ApkInstallerBridge(this).register(messenger)
        // Package lookups and opening an APK must not block Flutter's UI thread.
        MethodChannel(
            messenger,
            "c_editor/installed_game_apk",
            StandardMethodCodec.INSTANCE,
            messenger.makeBackgroundTaskQueue(),
        ).setMethodCallHandler { call, result ->
            when (call.method) {
                "listInstalledGameApks" -> {
                    try {
                        result.success(listInstalledGameApks())
                    } catch (_: Exception) {
                        result.error("installedAppsUnavailable", null, null)
                    }
                }
                "selectInstalledGameApk" -> {
                    val packageName = (call.arguments as? Map<*, *>)?.get("packageName") as? String
                    if (packageName == null || !isGamePackage(packageName)) {
                        result.error("installedAppUnavailable", null, null)
                    } else {
                        try {
                            // Resolve afresh; never accept a Dart-provided path.
                            val info = packageInfo(packageName)
                            val app = info.applicationInfo
                            if (app == null) {
                                result.error("installedAppUnavailable", null, null)
                            } else if (isSplit(app)) {
                                // A base APK alone is incomplete for split installs.
                                result.error("installedAppSplit", null, null)
                            } else {
                                val source = app.publicSourceDir?.let { File(it) }
                                if (source == null || !source.isFile ||
                                    !source.name.endsWith(".apk", ignoreCase = true) ||
                                    !source.canRead()
                                ) {
                                    result.error("installedAppUnreadable", null, null)
                                } else {
                                    // A read-only open checks access without copying
                                    // the APK or entering the app's private data dir.
                                    FileInputStream(source).use { }
                                    result.success(packageMetadata(info, app) +
                                        ("sourcePath" to source.absolutePath))
                                }
                            }
                        } catch (_: PackageManager.NameNotFoundException) {
                            result.error("installedAppUnavailable", null, null)
                        } catch (_: Exception) {
                            result.error("installedAppUnreadable", null, null)
                        }
                    }
                }
                else -> result.notImplemented()
            }
        }
    }

    private fun isGamePackage(packageName: String): Boolean =
        packageName.startsWith("com.popcap.pvz2cthd") &&
            packageName.matches(Regex("[a-zA-Z0-9_]+(?:\\.[a-zA-Z0-9_]+)+"))

    @Suppress("DEPRECATION")
    private fun packageInfo(packageName: String): PackageInfo =
        packageManager.getPackageInfo(packageName, 0)

    private fun isSplit(app: ApplicationInfo): Boolean =
        !app.splitPublicSourceDirs.isNullOrEmpty() || !app.splitSourceDirs.isNullOrEmpty()

    @Suppress("DEPRECATION")
    private fun packageMetadata(
        info: PackageInfo,
        app: ApplicationInfo,
    ): Map<String, Any> = mapOf(
        "label" to app.loadLabel(packageManager).toString().ifBlank { info.packageName },
        "packageName" to info.packageName,
        "versionName" to (info.versionName ?: ""),
        "versionCode" to if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            info.longVersionCode
        } else {
            info.versionCode.toLong()
        },
        "isSplit" to isSplit(app),
    )

    @Suppress("DEPRECATION")
    private fun listInstalledGameApks(): List<Map<String, Any>> {
        val launcher = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER)
        val packages = packageManager.queryIntentActivities(launcher, 0)
            .map { it.activityInfo.packageName }
            .filter { isGamePackage(it) }
            .distinct()
        return packages.mapNotNull { packageName ->
            try {
                val info = packageInfo(packageName)
                info.applicationInfo?.let { packageMetadata(info, it) }
            } catch (_: PackageManager.NameNotFoundException) {
                // The application may have been uninstalled during discovery.
                null
            }
        }.sortedWith(compareBy<Map<String, Any>> { (it["label"] as String).lowercase() }
            .thenBy { it["packageName"] as String })
    }
}
