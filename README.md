# Lurics for Windows

Follow the lyrics while you work, browse or play. Switch between Compact, Full Lyrics and Subtitle, or adjust the type and colors to fit your desktop.

## [Lurics 1.0.1](https://github.com/fraulan/lurics-releases/releases/tag/v1.0.1)

[Download for Windows](https://github.com/fraulan/lurics-releases/releases/latest/download/Lurics-Setup.exe) · [Release notes and checksums](https://github.com/fraulan/lurics-releases/releases/tag/v1.0.1) · [Help](https://lurics.app/help/)

Windows 11 x64 with .NET Framework 4.8. Free for personal, noncommercial use. For a first installation, verify the download and choose **Install**. The source archives contain only files from this download repository.

**Verify your download.** The installer is unsigned. Windows may show “Unknown publisher”. Keep Windows security enabled. In PowerShell, open the folder containing the download and run `(Get-FileHash -Algorithm SHA256 -LiteralPath '.\Lurics-Setup.exe').Hash`. If the result differs from the SHA-256 below, stop and download the file again.

```text
A06E33D895C9026288FF2A75063EC6F5C7C721A714B8897D909D326FA5FE3911
```

## Updating from 1.0.0

Use the **manual update** once. Version 1.0.0 can download the update but fail to start the installer.

1. Save pending changes with **Apply changes**. Right-click the tray icon and choose **Quit Lurics**.
2. Download and verify the installer above. Run it under the same Windows account. Keep your existing installation.
3. Confirm **1.0.0 → 1.0.1**, then choose **Update** and **Open Lurics**.
4. Check **Settings → About** for version **1.0.1**. Use **Check for updates** there for future releases.

We tested the manual upgrade in a Windows 11 virtual machine. Saved settings, timing adjustments and local lyrics were preserved. The in-app upgrade used a test client with the updater fix.

## Privacy and support

[Privacy](https://github.com/fraulan/lurics-releases/releases/download/v1.0.1/PRIVACY.txt) · [Terms](https://github.com/fraulan/lurics-releases/releases/download/v1.0.1/TERMS.txt) · [Copyright](https://github.com/fraulan/lurics-releases/releases/download/v1.0.1/COPYRIGHT.txt) · [Rights reports](https://github.com/fraulan/lurics-releases/releases/download/v1.0.1/TAKEDOWN.txt)

Use only media and services you are authorized to use. No catalog-wide permission for lyrics, metadata or artwork has been confirmed. The app uses player thumbnails locally for optional album colors. GitHub receives your IP address during update checks.

Auto Lyrics is optional. When enabled, it sends titles and artists to LRCLIB, which can include browser video titles and channel names. LRCLIB sees your IP address. Choose local lyrics only to keep matching offline.

For help, privacy questions or copyright reports, contact [Fraulan](mailto:fraulan@outlook.com).

