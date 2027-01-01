[![Lurics — Floating lyrics for Windows. A compact player stays above your apps.](assets/banner.jpg)](https://lurics.app/)

<h1 align="center">Lurics · Floating lyrics for Windows 11</h1>

<p align="center">Keep synced lyrics on top of your desktop apps while you work, browse, or play.</p>

<div align="center">

[![Download for Windows](assets/download.svg)](https://github.com/fraulan/lurics-releases/releases/latest/download/Lurics-Setup.exe)

[![Lurics 1.0.1](https://img.shields.io/github/v/release/fraulan/lurics-releases?color=1756af)](https://github.com/fraulan/lurics-releases/releases/tag/v1.0.1)
[![Windows 11 x64](https://img.shields.io/badge/Windows-11%20x64-1756af)](https://lurics.app/help/)
[![Installer downloads for the latest release](https://img.shields.io/github/downloads/fraulan/lurics-releases/latest/Lurics-Setup.exe?label=setup%20downloads&color=16765b)](https://github.com/fraulan/lurics-releases/releases/latest)

[Try the demo](https://lurics.app/#modes) &nbsp; · &nbsp; [Check your player](https://lurics.app/help/compatibility/) &nbsp; · &nbsp; [Help](https://lurics.app/help/)

</div>

## Three ways to display lyrics

<p align="center">
  <a href="assets/compact.png"><img src="assets/compact.png" width="32%" alt="Compact mode with playback controls and three lines of lyrics"></a>
  <a href="assets/full.png"><img src="assets/full.png" width="32%" alt="Full Lyrics mode with a scrolling verse and playback timeline"></a>
  <a href="assets/subtitle.png"><img src="assets/subtitle.png" width="32%" alt="Subtitle mode with a narrow strip of lyrics"></a>
</p>

- **Compact** combines a mini player with three lines of synced lyrics.
- **Full Lyrics** lets you scroll ahead and return to the current line.
- **Subtitle** shows lyrics in a slim strip above your other windows.

<p align="center">
  <a href="https://lurics.app/#modes"><img src="assets/demo.gif" width="560" alt="Compact mode highlights each new line as the song plays over a desktop notes window"></a>
</p>

<details>
<summary><strong>Match the overlay to your album cover</strong></summary>

Turn on **Dynamic album color** in **Settings → Appearance**. Lurics uses the cover from your player to pick colors locally for Compact and Full Lyrics.

</details>

## Which music players work with Lurics?

<p align="center">
<a href="https://lurics.app/help/compatibility/">
  <picture>
    <source media="(max-width: 700px)" srcset="assets/players-mobile.png">
    <img src="assets/players.png" width="100%" alt="Spotify, YouTube Music, Apple Music, TIDAL, Deezer and SoundCloud">
  </picture>
</a>
</p>

Play a song in **Spotify**, **YouTube Music**, **Apple Music**, **TIDAL**, **Deezer** or **SoundCloud**. Lurics uses the track title and playback position from Windows media controls to keep the lyrics in sync.

Support varies by app, browser and song. [Check your player’s compatibility](https://lurics.app/help/compatibility/).

## Install Lurics on Windows 11

Lurics is free for personal, noncommercial use on Windows 11 x64 with .NET Framework 4.8. There are no ads or subscriptions.

**The installer is unsigned.** Windows may show “Unknown publisher”. Keep Windows security enabled and verify the file before running it.

<details>
<summary><strong>Verify the installer with SHA-256</strong></summary>

Open PowerShell in the download folder and run this command.

```powershell
(Get-FileHash -Algorithm SHA256 -LiteralPath '.\Lurics-Setup.exe').Hash
```

Compare the result with the expected hash for **1.0.1**. If they differ, stop and download the installer again.

```text
A06E33D895C9026288FF2A75063EC6F5C7C721A714B8897D909D326FA5FE3911
```

</details>

1. Verify **Lurics-Setup.exe**, run it and choose **Install**.
2. Open Lurics and choose **Enable Auto Lyrics** or **Use local lyrics only**.
3. Play a song in your usual player. Right-click the Lurics icon in the Windows system tray to open **Settings**.

## Online lyrics, offline LRC files and privacy

**Local lyrics** stay on your PC. Choose **Use local lyrics only** and [add a timed LRC file](https://lurics.app/help/lrc/) to display lyrics offline.

**Auto Lyrics** searches LRCLIB for synced lyrics. LRCLIB receives the song title, artist and your IP address. This can include video titles and channel names from your browser. You can turn it off in **Settings → Lyrics**.

GitHub receives your IP address during update checks. Use only media and services you’re authorized to use. No catalog-wide permission for lyrics, metadata or artwork has been confirmed.

## Frequently asked questions

<details>
<summary><strong>How do I get a Spotify lyrics overlay on Windows?</strong></summary>

Open Lurics, choose **Enable Auto Lyrics** and play a song in Spotify. Switch to another app. If a timed match is available, the current line stays visible above your window. Choose **Subtitle** to hide the playback controls.

</details>

<details>
<summary><strong>Can I see YouTube Music lyrics outside the browser?</strong></summary>

Yes, if your browser shares the song title and playback position with Windows. Start a track in YouTube Music and check that the timeline moves in Windows media controls. Keep the tab open while you use other apps.

</details>

<details>
<summary><strong>Why is the song title visible but the lyrics are missing?</strong></summary>

Check **Settings → Lyrics**. Auto Lyrics needs a timed match for the title and artist. If there’s no match, choose **Open Lyrics folder**, add a UTF-8 file named `Artist - Title.lrc`, then switch songs and come back.

</details>

<details>
<summary><strong>How do I fix lyrics that are out of sync?</strong></summary>

Adjust lyric timing in Lurics. If the gap grows as the song plays, check whether the lyrics match your recording. A live version can have different timing from the studio track.

</details>

<details>
<summary><strong>How do I check for updates?</strong></summary>

If you installed Lurics with Setup, open **Settings → About → Check for updates**. You can also browse the [release notes](https://github.com/fraulan/lurics-releases/releases).

</details>

## Feedback

<div align="center">

[![Report Bug](assets/bug.svg)](mailto:fraulan@outlook.com?subject=Lurics%20%7C%20Report%20Bug&body=Windows%20version%3A%0D%0ALurics%20version%3A%0D%0APlayer%3A%0D%0ASteps%20to%20reproduce%3A%0D%0AExpected%20result%3A%0D%0AActual%20result%3A) [![Request Feature](assets/feature.svg)](mailto:fraulan@outlook.com?subject=Lurics%20%7C%20Request%20Feature&body=What%20would%20you%20like%20to%20do%3F%0D%0A%0D%0AHow%20would%20this%20help%20you%3F%0D%0A)

Both buttons open an email draft. Please remove personal details from screenshots.

</div>

---

<div align="center">

[Privacy](https://github.com/fraulan/lurics-releases/releases/download/v1.0.1/PRIVACY.txt) · [Terms](https://github.com/fraulan/lurics-releases/releases/download/v1.0.1/TERMS.txt) · [Copyright](https://github.com/fraulan/lurics-releases/releases/download/v1.0.1/COPYRIGHT.txt) · [Rights reports](https://github.com/fraulan/lurics-releases/releases/download/v1.0.1/TAKEDOWN.txt)

Made by [Fraulan](mailto:fraulan@outlook.com) · [lurics.app](https://lurics.app/)

</div>
