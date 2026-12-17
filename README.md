<div align="center">
  <img src="icons/SVG/logologo.svg" alt="ToadUI Logo" width="88" />
  <h1>ToadUI</h1>
  <p>A minimal, macOS-inspired Chrome New Tab extension featuring glassmorphic typography, live YouTube Music integration, freely draggable desktop shortcuts, and mood-based themes.</p>
</div>

## Screenshots

### Album Art Ambience & Dynamic Clock Colors
*Automatically blurs the playing track's album art into the wallpaper and adapts the clock gradient to match the cover.*

![ToadUI Album Art Mode](assets/screenshots/album-art-mode.jpg)

### Dynamic Mountain Wallpaper (Day & Sunset)
*When no music is active, ToadUI smoothly blends through a 24-hour sun cycle (`night → sunset → dawn → day → dawn → sunset → night`).*

![ToadUI Dynamic Mountain Day](assets/screenshots/mountain-day.jpg)

![ToadUI Dynamic Mountain Sunset](assets/screenshots/mountain-sunset.jpg)

## Features

- **Glassmorphic Display Clock**: Uses **Esperano** by default with a translucent gradient fill, plus a built-in font switcher and custom font import (`.ttf`, `.otf`, `.woff`, `.woff2`).
- **Dynamic Island YouTube Music Player**: Automatically syncs with `music.youtube.com` tabs to show track metadata, album art, playback progress, and Previous / Play-Pause / Next controls.
- **Album-Art Wallpaper Ambience**: Smoothly crossfades the New Tab background to a blurred version of the currently playing track's album art (with optional **Gaussian Drift** or **Spectrum Bars** visualizer modes in Settings).
- **Mood Orientator**: Switch between built-in moods (**Default**, **Coding**, **Movies**, **Football**, **Music**) or create custom moods with their own icon, ambient tint, and per-mood app shortcuts.
- **Customize Mode**: Click the pencil icon in the top-right corner to freely drag and reposition the clock, music player, and circular app icons anywhere on screen, add shortcuts, or import custom fonts.
- **Settings**: Toggle the 24H/12H clock, show/hide or upload a custom logo, adjust clock size and wallpaper blur, or set a custom background image (URL or local upload).

## Installation (Chrome & Edge)

1. Download the latest `ToadUI-v0.1.0.zip` from [GitHub Releases](https://github.com/ManishRShetty/ToadUI/releases) (or clone this repository) and extract it.
2. Open `chrome://extensions` in Chrome (or `edge://extensions` in Microsoft Edge).
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the extracted `ToadUI` folder.
5. Open a new tab (`Ctrl+T` / `Cmd+T`) to launch **ToadUI**.

> **Note:** If you already had `music.youtube.com` open before loading the extension, refresh that tab once so the content script attaches.

## Privacy

ToadUI stores all settings and customizations locally in your browser. See [PRIVACY.md](PRIVACY.md) for details.

## Project Structure

```text
ToadUI/
├── manifest.json       # Chrome Extension Manifest V3 configuration
├── newtab.html         # New Tab page markup and modals
├── styles.css          # Glassmorphic styling and layout
├── newtab.js           # Clock, drag-and-drop, moods, settings, and UI sync
├── background.js       # Service worker relaying YouTube Music state & controls
├── content-ytm.js      # Content script reading YouTube Music player state
├── fonts/
│   └── Esperano.ttf    # Default display clock font
└── icons/              # Extension icons and default brand logo (logologo.svg)
```
