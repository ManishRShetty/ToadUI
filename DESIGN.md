# ToadUI — Design & Website Specification Document

This document captures the complete **ToadUI** visual design system, feature inventory, interactive playground specification, and a ready-to-use build prompt for creating the dedicated product website (**`toadui.manishetty.dev`**).

---

## 1. Brand & Aesthetic Direction

- **Brand Name:** ToadUI
- **Website:** `https://toadui.manishetty.dev`
- **Repository:** `https://github.com/ManishRShetty/ToadUI`
- **Logo Assets:** `icons/SVG/logologo.svg` (white vector mark) & `icons/2x/logologo.png`
- **Visual Language:** Minimal **macOS Sequoia / iOS 18** Apple-glass aesthetic—deep atmospheric backdrops, subtle specular top-edge highlights, ultra-clean Lucide-style iconography, and smooth physics-inspired transitions.

---

## 2. Design Tokens & Visual System

### Typography
- **Display Clock Font (Default):** `Esperano` (`fonts/Esperano.ttf`)
  - Sizes: `clamp(220px, 46vh, 560px)` (resizable `20vh`–`65vh` via corner handles)
  - `line-height: 0.88`, `letter-spacing: 0.01em`, `font-variant-numeric: tabular-nums`
- **UI & System Font:** `-apple-system, BlinkMacSystemFont, "SF Pro Display", "Geist", "Inter", sans-serif`
- **Labels & Chrome:** `"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif` (`11px`–`14px`, `font-weight: 500`)

### Clock Face Styles
1. **Glass (Default):**
   - `background: linear-gradient(180deg, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.42) 55%, rgba(255,255,255,0.16) 100%)`
   - `-webkit-text-stroke: 1.5px rgba(255, 255, 255, 0.32)`
   - `filter: drop-shadow(0 12px 32px rgba(0, 0, 0, 0.28))`
2. **Dynamic (Album Art):** Samples the active album art (or mountain wallpaper) on a `24×24` offscreen canvas and extracts two legible dominant colors into a `135deg` gradient.
3. **Gradient:** Custom two-color `135deg` gradient (`--clock-grad-1` → `--clock-grad-2`).
4. **Solid Color:** Crisp solid fill (`--clock-color`).

### Apple Surface Material (`.apple-glass`)
```css
background: rgba(20, 20, 22, 0.45);
backdrop-filter: blur(24px) saturate(180%);
-webkit-backdrop-filter: blur(24px) saturate(180%);
border: 1px solid rgba(255, 255, 255, 0.08);
box-shadow:
  inset 0 1px 0 rgba(255, 255, 255, 0.14),
  0 12px 32px rgba(0, 0, 0, 0.3);
```

### Background & Depth
- **Fallback Gradient:** `#0b0f19` → `#141a29` → `#0e1320` with subtle blue/violet radial glows.
- **Vignette:** `radial-gradient(circle at 50% 45%, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.45) 100%)`
- **Wallpaper Blur:** Configurable `0px`–`24px` (default `11px`) for Album Art; crisp (`brightness(0.92)`) for Dynamic Mountain.
- **Transition Speeds:** `Smooth` (`1s`), `Slow Blend` (`3.2s`), `Ultra Slow` (`6s`), `Instant` (`0s`).

---

## 3. Complete Feature Inventory

1. **Dynamic Wallpaper Engine**
   - **Auto: Mountain + Music (Default):** Shows the sun-synced **Dynamic Mountain** when no music tab has an active track, crossfades to blurred **Album Art** when music plays (staying on Album Art when paused), and blends back to the mountain when the music tab is closed.
   - **Symmetrical 24h Sun Cycle:** `night → sunset (sunrise glow) → dawn → day → dawn → sunset → night` using continuous dual-layer opacity blending across `mountain-dawn.png`, `mountain-day.png`, `mountain-sunset.png`, and `mountain-night.png`.
   - **Custom Wallpaper:** Upload local image or paste URL.

2. **Multi-Service Music Player (4 Designs)**
   - **Supported Web Players:** YouTube Music, Spotify, Apple Music, Amazon Music, SoundCloud.
   - **4 Player Shapes:**
     - **Dynamic Island (`pill`):** `320–380px × 54px` pill with `36×36px` album art, stacked title/artist, borderless controls, and `2px` bottom progress line.
     - **Vinyl Record (`vinyl`):** `138×138px` grooved circular disc with spinning center album-art label and hover controls.
     - **Artwork Only (`cover`):** `132×132px` rounded-square cover with zero text and hover controls.
     - **Glass Card (`card`):** `210px` vertical mini-card with `112×112px` artwork and centered controls.
   - **Visualizer Modes:** `Off (Default)`, `Gaussian Drift` (roaming masked `backdrop-filter: blur(26px)` spots), `Spectrum Bars`.

3. **Customize Mode & Saved Layout Presets**
   - **Draggable Everything:** Clock, Music Player, Weather Pill, App Icons, Custom Widgets, and the Customize Toolbar itself.
   - **4-Corner Drag-to-Resize Handles:** Resize Clock, Music Player, Custom Text, Custom Images/PNGs, and API Widgets directly by dragging any corner dot.
   - **Custom Text, PNG & API Widgets (Beta):** Add styled custom text (with font picker), transparent PNGs/images, or live **Custom API Widgets** (Text/JSON path extraction or Image endpoints with auto-refresh) + `APIs ▾` manager dropdown.
   - **Custom Font Import:** Upload `.ttf`, `.otf`, `.woff`, or `.woff2` fonts.
   - **Saved Layout Presets:** Save, switch, update, and delete named layout snapshots.

4. **Mood Orientator**
   - Bottom-right icon-only switcher (**Default**, **Coding**, **Movies**, **Football**, **Music**, plus **Custom Moods**) with Lucide SVG icons, ambient theme tints, and per-mood app shortcuts.

5. **Weather & Browser Session Timer**
   - **Weather Pill (Off by default):** Open-Meteo temperature, location, Lucide weather icon, and UV index badge.
   - **Session Timer (Bottom-left):** Tracks how long Chrome has been open with escalating status messages (*"Just getting started"* → *"Locked in"* → *"Still cooking"* → *"Hydration check"* → *"Bro, go touch some grass"*).

---

## 4. Dedicated Website (`toadui.manishetty.dev`) Architecture

To let visitors experience **ToadUI** before installing, the website should mirror the extension's exact glassmorphic UI:

1. **Interactive Live Hero (Full-Viewport Playground)**
   - Opens directly into a working **ToadUI** simulation with the Esperano clock, Dynamic Mountain sunset/day/night switcher, and a sample music track playing.
   - **Floating Interactive Controls:** Visitors can click **Customize (Pencil)** right on the website to:
     - Switch **Music Player Shapes** (`Dynamic Island`, `Vinyl Record`, `Artwork Only`, `Glass Card`)
     - Switch **Clock Styles** (`Glass`, `Dynamic`, `Gradient`, `Solid`) & **Fonts**
     - Drag & resize the clock, player, and circular app icons
     - Toggle **Moods** (`Default`, `Coding`, `Movies`, `Football`, `Music`) and **Mountain Time** (`Dawn`, `Day`, `Sunset`, `Night`)
     - Preview **Gaussian Drift** vs **Spectrum Bars**
2. **Feature Showcase Grid**
   - Clean Apple-glass bento cards highlighting Multi-Service Music Sync, Dynamic Sun-Cycle Mountains, Mood Orientator, Custom API Widgets, and Privacy-First local storage.
3. **Download & Installation Section**
   - **Primary CTA:** **Download ToadUI v0.1.0 (.zip)** (direct link to GitHub Releases asset `ToadUI-v0.1.0.zip`)
   - **Store Badges:** Microsoft Edge Add-ons (Free) & Chrome Web Store (Coming Soon / Link)
   - **Step-by-Step Install Guide (Load Unpacked):**
     1. Download and extract `ToadUI-v0.1.0.zip`.
     2. Open `chrome://extensions` (or `edge://extensions`).
     3. Turn on **Developer mode** (top right).
     4. Click **Load unpacked** and select the extracted `ToadUI` folder.
     5. Open a new tab (`Ctrl+T` / `Cmd+T`).
4. **Footer**
   - ToadUI SVG logo, links to GitHub repo, Privacy Policy (`PRIVACY.md`), and creator credit (`manishetty.dev`).

---

## 5. Copy-Paste Prompt to Build the Website

Use the prompt below to build **`toadui.manishetty.dev`**:

> Build a modern, minimal macOS Sequoia / iOS 18 inspired product website for **ToadUI** (`toadui.manishetty.dev`), a Chrome & Edge New Tab extension.
>
> **Visual Style:**
> - Use the exact ToadUI Apple-glass aesthetic: `rgba(20, 20, 22, 0.45)` surfaces, `backdrop-filter: blur(24px) saturate(180%)`, `1px solid rgba(255, 255, 255, 0.08)` borders, and `inset 0 1px 0 rgba(255, 255, 255, 0.14)` specular highlights.
> - Use **Esperano** (`fonts/Esperano.ttf`) for the hero display clock and **Inter / SF Pro** for UI chrome.
> - Include the ToadUI white SVG logo (`icons/SVG/logologo.svg`) in the top-left header.
>
> **Section 1 — Interactive Live ToadUI Playground (100vh Hero):**
> - Render a live, interactive simulation of the ToadUI New Tab page right in the hero section, backed by the 4 Dynamic Mountain wallpapers (`mountain-dawn.png`, `mountain-day.png`, `mountain-sunset.png`, `mountain-night.png`) with a smooth time-of-day switcher.
> - Let visitors experiment live without installing:
>   - Switch **Music Player Designs**: `Dynamic Island` (pill), `Vinyl Record` (spinning disc), `Artwork Only` (square cover), and `Glass Card`.
>   - Switch **Clock Face Styles**: `Glass`, `Dynamic (Album Art)`, `Gradient` (2 color pickers), and `Solid Color`, plus font switching.
>   - Drag and drop circular desktop app icons and corner-resize the clock and music player.
>   - Switch **Moods** (`Default`, `Coding`, `Movies`, `Football`, `Music`) via a bottom-right Lucide icon bar.
>   - Show a clean floating CTA pill: **Download .zip** + **How to Install**.
>
> **Section 2 — Feature Bento Showcase:**
> - Glassmorphic cards explaining:
>   1. **Multi-Service Music Sync** (YouTube Music, Spotify, Apple Music, Amazon Music, SoundCloud)
>   2. **Dynamic Mountain Sun Cycle** (symmetrical 24h blending + auto-switch on music playback)
>   3. **Full Customize Mode** (drag anything, 4-corner resize handles, custom text/PNG/API widgets, saved layout presets)
>   4. **100% Local & Private** (all layouts, fonts, and moods stay in browser storage)
>
> **Section 3 — Download & Installation Guide:**
> - Prominent **Download ToadUI (.zip)** button linking to `https://github.com/ManishRShetty/ToadUI/releases`.
> - Buttons/badges for **Microsoft Edge Add-ons** and **Chrome Web Store**.
> - Clear 5-step **Load Unpacked** instructions (`chrome://extensions` or `edge://extensions` → Enable **Developer mode** → **Load unpacked** → select folder → open New Tab).
> - Responsive on mobile and desktop, fast-loading, and zero clutter.
