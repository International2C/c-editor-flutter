# Level testing mod creator (bundled)

Creates a separate, signed Android test APK from a compatible original game APK
and levels in the existing level library. Select original world slots, review the
assignments, build, then save the APK. The source APK and levels are kept.
The plugin never installs or uninstalls applications automatically.

Supported: Windows, Android, and supported web browsers. An APK can be selected
directly from local files without importing it into the level library. iOS apps
and iPhone/iPad browsers are disabled: the Android JNI/DEX hook is not usable in
an IPA and iOS has a separate signing mechanism. IPA generation is unsupported.
Web browsers require Web Workers, Web Crypto and OPFS with synchronous worker
file access, in a secure HTTPS or localhost context. Unsupported environments
show an explicit compatibility message; no APK work falls back to the UI thread.

Web exports offer OPFS output and, when the browser provides a save-file picker,
direct output to a new local APK file. Choose the local destination before level
encoding begins. Existing nonempty files are rejected. Direct output plans ZIP
entries using references to the original APK, signs and checks that virtual
output, then streams the signed bytes to one writable file stream and commits
it once. No full unsigned or signed APK is staged in OPFS in this mode; the small
signing identity and lock still use OPFS. Browsers may use a temporary disk file
to commit the selected destination. OPFS results still need saving/downloading
before leaving the result screen; local results have already been saved.

Browser storage estimates are reported as remaining browser quota, independently
of actual disk free space, which browser APIs cannot determine here. A reported
10 GiB remainder is marked as possibly static, not as a guaranteed allowance.
Failure details can be copied from the dialog, including the failing write
offset/chunk size, output size, and storage estimates before and after cleanup.

All APK, level and signing-key processing stays local. A test signing identity is
persisted in application-private storage or browser OPFS, independently of the
level library. Export/import its .apkkey backup to use the same identity on other
devices and update your own test installations. Backups contain the private key:
keep them secure. A test signature usually cannot update the official game.
Uninstalling a game may erase local saves and No_Backup data; back up first.

Plugin id: `team.international2c.level_testing_mod`

The existing plugin screen and workspace menu entry are retained. Disable the
plugin from Plugins to hide those entries. No data-package downloads are used.

Native builds write a unique partial APK directly beside the output in the
selected level library, then rename it on success. They do not stage a complete
APK in the system temporary directory or copy it a second time to the library.
The final review shows estimated additional space on that volume, current free
space, and a refresh action. Estimates include 64 MiB of headroom and are checked
again using the rebuilt resource sizes before writing. Source files are already
on disk and are not counted twice. Saving another copy needs space at its own
destination. Space and access failures report the affected location separately.

Output names keep the original APK name after a visible test prefix:
`level_test_original.apk`, `level_test_1_original.apk`, and so on. Native exports
choose an unused name in the output library; OPFS web exports persist numbering
in browser storage. Direct local exports suggest the test prefix and let the
user choose a new destination name. No timestamp or random identifier is added.
APKs appear in the workspace with an Android icon and file information. File
operations retain the APK extension; APKs are not opened or converted as levels.
Web APK downloads use file-backed Blobs. Folder ZIP downloads containing APKs
show a notice to download those APKs separately instead.

The Android compatibility payload is based on viiguess/SignatureHook
(https://github.com/viiguess/SignatureHook, baseline 9940136). The bundled variant
only adapts signature queries; it has no account-binding or zoom modifications.
Its GPL-3.0 license and corresponding JNI/Java source are included in
`assets/payload/SIGNATUREHOOK_LICENSE` and
`assets/payload/signature_hook_sources.zip`. The original public certificate is
included for compatibility; no game signing private key is supplied.

The APK pipeline supports the compatible TwApplication/PvZ2C package layout,
Android API 24 or newer, ARM game libraries, and raw RSB v3/v4 containers with
supported Packages compression (including Zstd). It replaces existing level
slots and rejects incompatible APKs. New editor installations or cleared browser
storage create a new test identity; import your backup before building if you
need to update an earlier test installation. Web builds require a secure context,
Web Workers, and OPFS synchronous access handles, with sufficient free storage.

DEX loader compatibility follows the verified selector method and its library
loading branches. Changes to unrelated channel SDK code, DEX table indices or
file offsets do not require registering another whole-file hash. Ambiguous or
changed loading logic is rejected. Native game libraries still require an exact
supported build profile for the device-binding patch.

Application entries may also be verified API 24+ wrappers around TwApplication,
including the Xiaomi MiApplication layout. Their complete constructors and
supported lifecycle methods must only delegate to the superclass or use the
known AndroidX MultiDex initialization template. Extra state, initialization or
explicit external dependencies on a wrapper's type are rejected. The original
certificate check still applies to every unhooked channel, and TwApplication's
own initialization remains in the inheritance chain.
