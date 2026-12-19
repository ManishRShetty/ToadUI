const MOOD_ICONS = {
  compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  film: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/></svg>',
  trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="12 7 16.5 10.3 14.8 15.5 9.2 15.5 7.5 10.3"/><path d="M12 2v5"/><path d="M21.5 9 16.5 10.3"/><path d="M17.8 20.1 14.8 15.5"/><path d="M6.2 20.1 9.2 15.5"/><path d="M2.5 9 7.5 10.3"/></svg>',
  headphones: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg>',
  sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>',
  coffee: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/></svg>',
  gamepad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="6" x2="10" y1="12" y2="12"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="15" x2="15.01" y1="13" y2="13"/><line x1="18" x2="18.01" y1="11" y2="11"/><rect width="20" height="12" x="2" y="6" rx="2"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
};

const DEFAULT_MOODS = [
  {
    id: "default",
    name: "Default",
    icon: "compass",
    tint: "",
    isCustom: false,
    apps: [
      { id: "ytmusic", name: "YT Music", url: "https://music.youtube.com", x: 30, y: 85 },
      { id: "youtube", name: "YouTube", url: "https://www.youtube.com", x: 38, y: 85 },
      { id: "gmail", name: "Gmail", url: "https://mail.google.com", x: 46, y: 85 },
      { id: "github", name: "GitHub", url: "https://github.com", x: 54, y: 85 },
      { id: "drive", name: "Drive", url: "https://drive.google.com", x: 62, y: 85 },
      { id: "gemini", name: "Gemini", url: "https://gemini.google.com", x: 70, y: 85 },
    ],
  },
  {
    id: "coding",
    name: "Coding",
    icon: "code",
    tint: "#3b82f6",
    isCustom: false,
    apps: [
      { id: "github-c", name: "GitHub", url: "https://github.com", x: 30, y: 85 },
      { id: "mdn", name: "MDN", url: "https://developer.mozilla.org", x: 38, y: 85 },
      { id: "so", name: "StackOverflow", url: "https://stackoverflow.com", x: 46, y: 85 },
      { id: "chatgpt", name: "ChatGPT", url: "https://chatgpt.com", x: 54, y: 85 },
      { id: "vercel", name: "Vercel", url: "https://vercel.com", x: 62, y: 85 },
      { id: "localhost", name: "Localhost", url: "http://localhost:3000", x: 70, y: 85 },
    ],
  },
  {
    id: "entertainment",
    name: "Movies",
    icon: "film",
    tint: "#e11d48",
    isCustom: false,
    apps: [
      { id: "yt-e", name: "YouTube", url: "https://www.youtube.com", x: 30, y: 85 },
      { id: "netflix", name: "Netflix", url: "https://www.netflix.com", x: 38, y: 85 },
      { id: "twitch", name: "Twitch", url: "https://www.twitch.tv", x: 46, y: 85 },
      { id: "prime", name: "Prime Video", url: "https://www.primevideo.com", x: 54, y: 85 },
      { id: "reddit-e", name: "Reddit", url: "https://www.reddit.com", x: 62, y: 85 },
      { id: "ytm-e", name: "YT Music", url: "https://music.youtube.com", x: 70, y: 85 },
    ],
  },
  {
    id: "football",
    name: "Football",
    icon: "trophy",
    tint: "#10b981",
    isCustom: false,
    apps: [
      { id: "fotmob", name: "FotMob", url: "https://www.fotmob.com", x: 34, y: 85 },
      { id: "espn", name: "ESPN", url: "https://www.espn.com/soccer/", x: 42, y: 85 },
      { id: "pl", name: "Premier League", url: "https://www.premierleague.com", x: 50, y: 85 },
      { id: "yt-f", name: "YouTube", url: "https://www.youtube.com", x: 58, y: 85 },
      { id: "x-f", name: "X", url: "https://x.com", x: 66, y: 85 },
    ],
  },
  {
    id: "music",
    name: "Music",
    icon: "headphones",
    tint: "#8b5cf6",
    isCustom: false,
    apps: [
      { id: "ytm-m", name: "YT Music", url: "https://music.youtube.com", x: 34, y: 85 },
      { id: "spotify", name: "Spotify", url: "https://open.spotify.com", x: 42, y: 85 },
      { id: "soundcloud", name: "SoundCloud", url: "https://soundcloud.com", x: 50, y: 85 },
      { id: "genius", name: "Genius", url: "https://genius.com", x: 58, y: 85 },
      { id: "bandcamp", name: "Bandcamp", url: "https://bandcamp.com", x: 66, y: 85 },
    ],
  },
];

const DEFAULT_SETTINGS = {
  use24Hour: true,
  showLogo: true,
  customLogo: "",
  showMusicPill: true,
  showWeather: false,
  syncAlbumBg: true,
  wallpaperMode: "auto",
  mountainTime: "auto",
  visualizerMode: "off",
  musicStyle: "pill",
  musicScale: 1,
  clockSizeVh: 46,
  bgBlurPx: 11,
  bgTransition: "smooth",
  bgFill: "cover",
  customBg: "",
  clockFont: "esperano",
  clockStyle: "glass",
  clockColor: "#ffffff",
  clockGrad1: "#7dd3fc",
  clockGrad2: "#c084fc",
  customFontData: "",
  customFontName: "",
  musicPos: null,
  clockPos: null,
  weatherPos: null,
  customizeBarPos: null,
};

const LOCAL_MOODS_KEY = "toadui_moods_v3";
const LOCAL_ACTIVE_MOOD_KEY = "toadui_active_mood_v1";
const LOCAL_SETTINGS_KEY = "toadui_settings_v1";
const LOCAL_WIDGETS_KEY = "toadui_widgets_v1";
const LOCAL_LAYOUTS_KEY = "toadui_layouts_v1";
const LOCAL_WEATHER_CACHE_KEY = "toadui_weather_cache_v1";
const STORAGE_KEYS = { YTM: "ytmState" };

// DOM Elements
const weatherPill = document.getElementById("weather-pill");
const weatherIconEl = document.getElementById("weather-icon");
const weatherTempEl = document.getElementById("weather-temp");
const weatherLocEl = document.getElementById("weather-loc");
const weatherUvEl = document.getElementById("weather-uv");
const settingShowWeather = document.getElementById("setting-show-weather");
const brandLogo = document.getElementById("brand-logo");
const customLogoImg = document.getElementById("custom-logo-img");
const defaultLogoImg = document.getElementById("default-logo-img");

const clockGroup = document.getElementById("clock-group");
const clockDisplay = document.getElementById("clock-display");
const dateDisplay = document.getElementById("date-display");

const bgMoodTint = document.getElementById("bg-mood-tint");
const bgCustom = document.getElementById("bg-custom");
const bgLayerA = document.getElementById("bg-layer-a");
const bgLayerB = document.getElementById("bg-layer-b");
const bgBlurDrift = document.getElementById("bg-blur-drift");

const musicPill = document.getElementById("music-pill");
const musicArt = document.getElementById("music-art");
const musicTitle = document.getElementById("music-title");
const musicArtist = document.getElementById("music-artist");
const musicProgressBar = document.getElementById("music-progress-bar");
const iconPlay = document.getElementById("icon-play");
const iconPause = document.getElementById("icon-pause");

const desktopAppsEl = document.getElementById("desktop-apps");
const moodBarEl = document.getElementById("mood-bar");

// Modals & Customize
const addAppBtn = document.getElementById("add-app-btn");
const addAppModal = document.getElementById("add-app-modal");
const addAppForm = document.getElementById("add-app-form");
const cancelModalBtn = document.getElementById("cancel-modal-btn");
const appNameInput = document.getElementById("app-name-input");
const appUrlInput = document.getElementById("app-url-input");

const addMoodBtn = document.getElementById("add-mood-btn");
const addMoodModal = document.getElementById("add-mood-modal");
const addMoodForm = document.getElementById("add-mood-form");
const cancelMoodBtn = document.getElementById("cancel-mood-btn");
const moodNameInput = document.getElementById("mood-name-input");
const moodIconInput = document.getElementById("mood-icon-input");
const moodColorInput = document.getElementById("mood-color-input");

const settingsBtn = document.getElementById("settings-btn");
const settingsModal = document.getElementById("settings-modal");
const closeSettingsBtn = document.getElementById("close-settings-btn");
const setting24h = document.getElementById("setting-24h");
const settingShowLogo = document.getElementById("setting-show-logo");
const settingLogoFile = document.getElementById("setting-logo-file");
const resetLogoBtn = document.getElementById("reset-logo-btn");
const settingMusicPill = document.getElementById("setting-music-pill");
const settingAlbumBg = document.getElementById("setting-album-bg");
const settingWallpaperMode = document.getElementById("setting-wallpaper-mode");
const mountainTimeRow = document.getElementById("mountain-time-row");
const settingMountainTime = document.getElementById("setting-mountain-time");
const settingVisualizer = document.getElementById("setting-visualizer");
const liveBeatSyncBtn = document.getElementById("live-beat-sync-btn");
const liveSyncStatus = document.getElementById("live-sync-status");
const pillVisualizerEl = document.getElementById("pill-visualizer");
const settingClockSize = document.getElementById("setting-clock-size");
const clockSizeVal = document.getElementById("clock-size-val");
const settingBgBlur = document.getElementById("setting-bg-blur");
const bgBlurVal = document.getElementById("bg-blur-val");
const settingBgTransition = document.getElementById("setting-bg-transition");
const settingBgFill = document.getElementById("setting-bg-fill");
const settingBgUrl = document.getElementById("setting-bg-url");
const applyBgUrlBtn = document.getElementById("apply-bg-url-btn");
const settingBgFile = document.getElementById("setting-bg-file");
const resetBgBtn = document.getElementById("reset-bg-btn");

const customizeBtn = document.getElementById("customize-btn");
const customizeBar = document.getElementById("customize-bar");
const fontSelect = document.getElementById("font-select");
const importFontInput = document.getElementById("import-font-input");
const clockStyleSelect = document.getElementById("clock-style-select");
const clockColor1 = document.getElementById("clock-color-1");
const clockColor2 = document.getElementById("clock-color-2");
const musicStyleSelect = document.getElementById("music-style-select");
const resetLayoutBtn = document.getElementById("reset-layout-btn");
const doneCustomizeBtn = document.getElementById("done-customize-btn");

// Custom Widgets DOM
const customWidgetsEl = document.getElementById("custom-widgets");
const addTextBtn = document.getElementById("add-text-btn");
const addTextModal = document.getElementById("add-text-modal");
const addTextForm = document.getElementById("add-text-form");
const cancelTextBtn = document.getElementById("cancel-text-btn");
const customTextInput = document.getElementById("custom-text-input");
const customTextFont = document.getElementById("custom-text-font");
const customTextSize = document.getElementById("custom-text-size");
const customTextSizeVal = document.getElementById("custom-text-size-val");
const customTextColor = document.getElementById("custom-text-color");

const addImageBtn = document.getElementById("add-image-btn");
const addImageModal = document.getElementById("add-image-modal");
const addImageForm = document.getElementById("add-image-form");
const cancelImageBtn = document.getElementById("cancel-image-btn");
const customImageUrl = document.getElementById("custom-image-url");
const customImageFile = document.getElementById("custom-image-file");
const customImageFileLabel = document.getElementById("custom-image-file-label");
const customImageSize = document.getElementById("custom-image-size");
const customImageSizeVal = document.getElementById("custom-image-size-val");

const addApiBtn = document.getElementById("add-api-btn");
const addApiModal = document.getElementById("add-api-modal");
const addApiForm = document.getElementById("add-api-form");
const cancelApiBtn = document.getElementById("cancel-api-btn");
const apiTitleInput = document.getElementById("api-title-input");
const apiUrlInput = document.getElementById("api-url-input");
const apiTypeInput = document.getElementById("api-type-input");
const apiPathInput = document.getElementById("api-path-input");
const apiRefreshInput = document.getElementById("api-refresh-input");
const apiMenuBtn = document.getElementById("api-menu-btn");
const apiMenuDropdown = document.getElementById("api-menu-dropdown");
const apiMenuList = document.getElementById("api-menu-list");

const layoutSelect = document.getElementById("layout-select");
const saveLayoutBtn = document.getElementById("save-layout-btn");
const deleteLayoutBtn = document.getElementById("delete-layout-btn");
const saveLayoutModal = document.getElementById("save-layout-modal");
const saveLayoutForm = document.getElementById("save-layout-form");
const cancelLayoutBtn = document.getElementById("cancel-layout-btn");
const layoutNameInput = document.getElementById("layout-name-input");

let isCustomizing = false;
let loadedCustomFontUrl = "";
let activeBgLayer = "A";
let currentArtworkUrl = "";
let latestMusicState = null;
let settings = loadSettings();
let moods = loadMoods();
let widgets = loadWidgets();
let layouts = loadLayouts();
let pendingImageDataUrl = "";
let activeMoodId = localStorage.getItem(LOCAL_ACTIVE_MOOD_KEY) || moods[0].id;

/* ---------- Settings Persistence & Application ---------- */
function loadSettings() {
  try {
    const raw = localStorage.getItem(LOCAL_SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

function saveSettings() {
  try {
    localStorage.setItem(LOCAL_SETTINGS_KEY, JSON.stringify(settings));
  } catch (err) {
    console.warn("Could not save settings to localStorage:", err);
  }
}

function applySettings() {
  // Logo visibility & custom logo
  brandLogo?.classList.toggle("hidden", !settings.showLogo);
  if (settings.customLogo && customLogoImg) {
    customLogoImg.src = settings.customLogo;
    customLogoImg.classList.remove("hidden");
    defaultLogoImg?.classList.add("hidden");
  } else {
    customLogoImg?.classList.add("hidden");
    defaultLogoImg?.classList.remove("hidden");
  }

  // Music pill & weather visibility + style
  musicPill.classList.toggle("hidden", !settings.showMusicPill);
  weatherPill?.classList.toggle("hidden", !settings.showWeather);
  musicPill.classList.remove("style-vinyl", "style-cover", "style-card");
  if (settings.musicStyle && settings.musicStyle !== "pill") {
    musicPill.classList.add(`style-${settings.musicStyle}`);
  }

  // Clock size, face style, music scale & background blur CSS variables
  document.documentElement.style.setProperty("--clock-size", `${settings.clockSizeVh}vh`);
  document.documentElement.style.setProperty("--music-scale", String(settings.musicScale ?? 1));
  document.documentElement.style.setProperty("--bg-blur", `${settings.bgBlurPx}px`);
  document.documentElement.style.setProperty("--clock-color", settings.clockColor || "#ffffff");
  document.documentElement.style.setProperty("--clock-grad-1", settings.clockGrad1 || "#7dd3fc");
  document.documentElement.style.setProperty("--clock-grad-2", settings.clockGrad2 || "#c084fc");

  const cStyle = ["glass", "dynamic", "gradient", "solid"].includes(settings.clockStyle) ? settings.clockStyle : "glass";
  clockDisplay.classList.remove("style-gradient", "style-solid");
  if (cStyle === "gradient" || cStyle === "dynamic") {
    clockDisplay.classList.add("style-gradient");
  } else if (cStyle === "solid") {
    clockDisplay.classList.add("style-solid");
  }
  if (clockStyleSelect) clockStyleSelect.value = cStyle;
  if (clockColor1) {
    clockColor1.classList.toggle("hidden", cStyle === "glass" || cStyle === "dynamic");
    clockColor1.value = cStyle === "solid" ? (settings.clockColor || "#ffffff") : (settings.clockGrad1 || "#7dd3fc");
  }
  if (clockColor2) {
    clockColor2.classList.toggle("hidden", cStyle !== "gradient");
    clockColor2.value = settings.clockGrad2 || "#c084fc";
  }
  if (cStyle === "dynamic") {
    updateDynamicClockColors();
  }

  const transitionMap = {
    smooth: "1s cubic-bezier(0.22, 1, 0.36, 1)",
    slow: "3.2s cubic-bezier(0.22, 1, 0.36, 1)",
    ultra: "6s ease-in-out",
    instant: "0s",
  };
  const trKey = settings.bgTransition in transitionMap ? settings.bgTransition : "smooth";
  document.documentElement.style.setProperty("--bg-transition", transitionMap[trKey]);
  if (settingBgTransition) settingBgTransition.value = trKey;

  const fillMap = {
    cover: { size: "cover", repeat: "no-repeat" },
    contain: { size: "contain", repeat: "no-repeat" },
    stretch: { size: "100% 100%", repeat: "no-repeat" },
    tile: { size: "auto", repeat: "repeat" },
  };
  const fillKey = settings.bgFill in fillMap ? settings.bgFill : "cover";
  document.documentElement.style.setProperty("--bg-size", fillMap[fillKey].size);
  document.documentElement.style.setProperty("--bg-repeat", fillMap[fillKey].repeat);
  if (settingBgFill) settingBgFill.value = fillKey;

  // Custom background
  if (settings.customBg) {
    bgCustom.style.backgroundImage = `url("${settings.customBg}")`;
    bgCustom.classList.add("is-visible");
  } else {
    bgCustom.classList.remove("is-visible");
    bgCustom.style.backgroundImage = "";
  }

  // Wallpaper mode & album art sync
  const modeVal = ["auto", "mountain", "album"].includes(settings.wallpaperMode) ? settings.wallpaperMode : "auto";
  if (settingWallpaperMode) settingWallpaperMode.value = modeVal;
  mountainTimeRow?.classList.toggle("hidden", modeVal === "album");
  if (settingMountainTime) settingMountainTime.value = settings.mountainTime || "auto";

  setBackgroundArtwork(latestMusicState?.artwork || "");

  // Sync settings modal inputs
  setting24h.checked = settings.use24Hour;
  settingShowLogo.checked = settings.showLogo;
  settingMusicPill.checked = settings.showMusicPill;
  if (settingShowWeather) settingShowWeather.checked = settings.showWeather;
  settingAlbumBg.checked = settings.syncAlbumBg;
  const mode = settings.visualizerMode || "off";
  settingVisualizer.value = ["off", "beat", "drift", "bars", "ring"].includes(mode) ? mode : "off";
  pillVisualizerEl.classList.toggle("hidden", mode !== "bars");
  bgBlurDrift.classList.toggle("hidden", mode !== "drift");
  musicPill.classList.toggle("viz-ring", mode === "ring");
  settingClockSize.value = settings.clockSizeVh;
  musicStyleSelect.value = settings.musicStyle || "pill";
  clockSizeVal.textContent = `${settings.clockSizeVh}vh`;
  settingBgBlur.value = settings.bgBlurPx;
  bgBlurVal.textContent = `${settings.bgBlurPx}px`;
  settingBgUrl.value = settings.customBg.startsWith("data:") ? "" : settings.customBg;

  applyClockFont();
  applyElementPosition(musicPill, settings.musicPos);
  applyElementPosition(clockGroup, settings.clockPos);
  applyElementPosition(weatherPill, settings.weatherPos);
  applyElementPosition(customizeBar, settings.customizeBarPos);
  updateClock();
}

function applyElementPosition(el, pos) {
  if (pos && typeof pos.x === "number" && typeof pos.y === "number") {
    el.classList.add("is-custom-pos");
    el.style.left = `${pos.x}%`;
    el.style.top = `${pos.y}%`;
  } else {
    el.classList.remove("is-custom-pos");
    el.style.left = "";
    el.style.top = "";
  }
}

async function applyClockFont() {
  let customOpt = fontSelect.querySelector('option[value="custom"]');
  if (settings.customFontData) {
    if (!customOpt) {
      customOpt = document.createElement("option");
      customOpt.value = "custom";
      fontSelect.appendChild(customOpt);
    }
    customOpt.textContent = `Custom: ${settings.customFontName || "Imported"}`;

    if (loadedCustomFontUrl !== settings.customFontData) {
      try {
        const face = new FontFace("ToadCustomFont", `url("${settings.customFontData}")`);
        await face.load();
        document.fonts.add(face);
        loadedCustomFontUrl = settings.customFontData;
      } catch (err) {
        console.warn("Failed to load custom font:", err);
      }
    }
  } else if (customOpt) {
    customOpt.remove();
  }

  const fontMap = {
    esperano: '"Esperano", var(--font-system)',
    system: "var(--font-system)",
    serif: 'Georgia, "Times New Roman", serif',
    mono: '"SF Mono", "JetBrains Mono", Consolas, monospace',
    custom: '"ToadCustomFont", "Esperano", var(--font-system)',
  };

  const selected = settings.clockFont in fontMap ? settings.clockFont : "esperano";
  document.documentElement.style.setProperty("--clock-font", fontMap[selected]);
  fontSelect.value = selected;
}

/* ---------- Clock & Date ---------- */
function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  if (!settings.use24Hour) {
    hours = hours % 12 || 12;
  }
  const hh = String(hours).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  clockDisplay.textContent = `${hh}:${mm}`;

  dateDisplay.textContent = now.toLocaleDateString(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  if (shouldShowMountain() && settings.mountainTime === "auto") {
    applyMountainAutoBlend();
  }
}

function shouldShowMountain() {
  if (settings.wallpaperMode === "mountain") return true;
  if (settings.wallpaperMode === "album") return false;
  // Auto mode: show mountain unless a music tab has an active/paused track with artwork (or user set a custom static bg)
  const musicHasArt = Boolean(
    settings.syncAlbumBg && latestMusicState?.hasTrack && latestMusicState?.artwork
  );
  if (musicHasArt) return false;
  if (settings.customBg) return false;
  return true;
}

/* ---------- Dynamic Mountain (Beta) & Wallpaper Crossfade ---------- */
function mountainUrl(phase) {
  return `assets/mountain/mountain-${phase}.png`;
}

function getMountainBlendState() {
  const now = new Date();
  const mins = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;

  // Symmetrical 24h sun cycle: night -> sunset (sunrise) -> dawn -> day -> dawn -> sunset -> night
  if (mins >= 270 && mins < 360) {
    // 04:30 -> 06:00: night -> sunset (sunrise glow)
    return { from: "night", to: "sunset", alpha: (mins - 270) / 90 };
  }
  if (mins >= 360 && mins < 450) {
    // 06:00 -> 07:30: sunset -> dawn (morning mist)
    return { from: "sunset", to: "dawn", alpha: (mins - 360) / 90 };
  }
  if (mins >= 450 && mins < 540) {
    // 07:30 -> 09:00: dawn -> day
    return { from: "dawn", to: "day", alpha: (mins - 450) / 90 };
  }
  if (mins >= 540 && mins < 960) {
    // 09:00 -> 16:00: pure day
    return { from: "day", to: "day", alpha: 0 };
  }
  if (mins >= 960 && mins < 1035) {
    // 16:00 -> 17:15: day -> dawn (late afternoon)
    return { from: "day", to: "dawn", alpha: (mins - 960) / 75 };
  }
  if (mins >= 1035 && mins < 1110) {
    // 17:15 -> 18:30: dawn -> sunset (golden hour)
    return { from: "dawn", to: "sunset", alpha: (mins - 1035) / 75 };
  }
  if (mins >= 1110 && mins < 1200) {
    // 18:30 -> 20:00: sunset -> night
    return { from: "sunset", to: "night", alpha: (mins - 1110) / 90 };
  }
  // 20:00 -> 04:30: pure night
  return { from: "night", to: "night", alpha: 0 };
}

let lastAutoBlendKey = "";
let mountainBlendSettled = false;

function applyMountainAutoBlend() {
  const { from, to, alpha } = getMountainBlendState();
  const fromUrl = mountainUrl(from);
  const toUrl = mountainUrl(to);
  const clampedAlpha = clamp(alpha, 0, 1);
  const key = `${fromUrl}|${toUrl}|${clampedAlpha.toFixed(2)}`;
  if (key === lastAutoBlendKey) return;
  lastAutoBlendKey = key;
  currentArtworkUrl = key;

  // If transitioning from album art (not yet settled in mountain mode), crossfade smoothly first
  if (!mountainBlendSettled) {
    const isInitialPaint =
      !bgLayerA.classList.contains("is-visible") && !bgLayerB.classList.contains("is-visible");

    if (isInitialPaint) {
      // Paint immediately on tab open so there is no 4.5s fade-in delay from black
      bgLayerA.classList.add("is-mountain", "is-visible");
      bgLayerB.classList.add("is-mountain", "is-visible");
      bgLayerA.style.backgroundImage = `url("${fromUrl}")`;
      bgLayerB.style.backgroundImage = `url("${toUrl}")`;
      bgLayerA.style.opacity = "1";
      bgLayerB.style.opacity = clampedAlpha.toFixed(3);
      mountainBlendSettled = true;
      return;
    }

    const targetUrl = clampedAlpha > 0.5 ? toUrl : fromUrl;
    const incoming = activeBgLayer === "A" ? bgLayerB : bgLayerA;
    const outgoing = activeBgLayer === "A" ? bgLayerA : bgLayerB;

    const preloader = new Image();
    preloader.onload = () => {
      if (!shouldShowMountain() || settings.mountainTime !== "auto") return;
      incoming.style.opacity = "";
      outgoing.style.opacity = "";
      incoming.classList.add("is-mountain", "is-visible");
      incoming.style.backgroundImage = `url("${targetUrl}")`;
      outgoing.classList.remove("is-visible");
      activeBgLayer = activeBgLayer === "A" ? "B" : "A";
      mountainBlendSettled = true;
    };
    preloader.src = targetUrl;
    return;
  }

  bgLayerA.classList.add("is-mountain", "is-visible");
  bgLayerB.classList.add("is-mountain", "is-visible");

  if (bgLayerA.style.backgroundImage !== `url("${fromUrl}")`) {
    bgLayerA.style.backgroundImage = `url("${fromUrl}")`;
  }
  if (bgLayerB.style.backgroundImage !== `url("${toUrl}")`) {
    bgLayerB.style.backgroundImage = `url("${toUrl}")`;
  }

  bgLayerA.style.opacity = "1";
  bgLayerB.style.opacity = clampedAlpha.toFixed(3);
}

function getMountainAssetUrl() {
  const phase = settings.mountainTime && settings.mountainTime !== "auto"
    ? settings.mountainTime
    : getMountainBlendState().from;
  return mountainUrl(phase);
}

let lastDynamicColorSrc = "";

function boostLegibleColor(r, g, b) {
  // Lift dark colors so clock text stays crisp over dark backgrounds
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  const lift = lum < 0.55 ? 0.55 - lum : 0;
  const nr = Math.round(Math.min(255, r + lift * 210));
  const ng = Math.round(Math.min(255, g + lift * 210));
  const nb = Math.round(Math.min(255, b + lift * 210));
  return `rgb(${nr}, ${ng}, ${nb})`;
}

function updateDynamicClockColors(explicitUrl = "") {
  if (settings.clockStyle !== "dynamic") return;
  const src =
    explicitUrl ||
    latestMusicState?.artwork ||
    (shouldShowMountain() ? getMountainAssetUrl() : "") ||
    settings.customBg;

  if (!src) {
    document.documentElement.style.setProperty("--clock-grad-1", "#f8fafc");
    document.documentElement.style.setProperty("--clock-grad-2", "#cbd5e1");
    return;
  }
  if (src === lastDynamicColorSrc) return;
  lastDynamicColorSrc = src;

  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    if (settings.clockStyle !== "dynamic") return;
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 24;
      canvas.height = 24;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, 24, 24);
      const pixels = ctx.getImageData(0, 0, 24, 24).data;

      let best1 = { score: -1, r: 226, g: 232, b: 240 };
      let best2 = { score: -1, r: 148, g: 163, b: 184 };

      for (let i = 0; i < pixels.length; i += 4) {
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const sat = max === 0 ? 0 : (max - min) / max;
        const bright = max / 255;
        const score = sat * 0.75 + bright * 0.25;

        if (i < pixels.length / 2) {
          if (score > best1.score) best1 = { score, r, g, b };
        } else {
          if (score > best2.score) best2 = { score, r, g, b };
        }
      }

      document.documentElement.style.setProperty("--clock-grad-1", boostLegibleColor(best1.r, best1.g, best1.b));
      document.documentElement.style.setProperty("--clock-grad-2", boostLegibleColor(best2.r, best2.g, best2.b));
    } catch {
      document.documentElement.style.setProperty("--clock-grad-1", "#f8fafc");
      document.documentElement.style.setProperty("--clock-grad-2", "#cbd5e1");
    }
  };
  img.onerror = () => {
    document.documentElement.style.setProperty("--clock-grad-1", "#f8fafc");
    document.documentElement.style.setProperty("--clock-grad-2", "#cbd5e1");
  };
  img.src = src;
}

function setBackgroundArtwork(url) {
  const isMountain = shouldShowMountain();
  if (isMountain && settings.mountainTime === "auto") {
    applyMountainAutoBlend();
    updateDynamicClockColors();
    return;
  }

  lastAutoBlendKey = "";
  mountainBlendSettled = false;
  bgLayerA.style.opacity = "";
  bgLayerB.style.opacity = "";

  const effectiveUrl = isMountain ? getMountainAssetUrl() : (settings.syncAlbumBg ? url : "");
  updateDynamicClockColors(effectiveUrl || url);
  if (effectiveUrl === currentArtworkUrl) return;
  currentArtworkUrl = effectiveUrl;

  if (!effectiveUrl) {
    bgLayerA.classList.remove("is-visible");
    bgLayerB.classList.remove("is-visible");
    return;
  }

  const incoming = activeBgLayer === "A" ? bgLayerB : bgLayerA;
  const outgoing = activeBgLayer === "A" ? bgLayerA : bgLayerB;

  const preloader = new Image();
  preloader.onload = () => {
    if (currentArtworkUrl !== effectiveUrl) return;
    incoming.classList.toggle("is-mountain", isMountain);
    incoming.style.backgroundImage = `url("${effectiveUrl}")`;
    incoming.classList.add("is-visible");
    outgoing.classList.remove("is-visible");
    activeBgLayer = activeBgLayer === "A" ? "B" : "A";
  };
  preloader.onerror = () => {
    if (currentArtworkUrl !== effectiveUrl) return;
    bgLayerA.classList.remove("is-visible");
    bgLayerB.classList.remove("is-visible");
  };
  preloader.src = effectiveUrl;
}

/* ---------- Compact Dynamic Island Pill ---------- */
function renderMusicState(state) {
  latestMusicState = state;

  if (!state || !state.hasTrack) {
    musicPill.classList.add("is-idle");
    musicPill.classList.remove("is-playing");
    musicTitle.textContent = "Not Playing";
    musicArtist.textContent = "Music Player";
    musicArt.classList.remove("has-src");
    musicArt.removeAttribute("src");
    musicProgressBar.style.width = "0%";
    iconPlay.classList.remove("hidden");
    iconPause.classList.add("hidden");
    setBackgroundArtwork("");
    return;
  }

  musicPill.classList.remove("is-idle");
  musicPill.classList.toggle("is-playing", Boolean(state.isPlaying));
  musicTitle.textContent = state.title || "Unknown Track";
  musicArtist.textContent = state.artist || state.service || "Music";

  if (state.artwork) {
    musicArt.src = state.artwork;
    musicArt.classList.add("has-src");
    setBackgroundArtwork(state.artwork);
  } else {
    musicArt.classList.remove("has-src");
    setBackgroundArtwork("");
  }

  if (state.isPlaying) {
    iconPlay.classList.add("hidden");
    iconPause.classList.remove("hidden");
  } else {
    iconPlay.classList.remove("hidden");
    iconPause.classList.add("hidden");
  }

  const pct =
    state.duration > 0
      ? Math.min(100, Math.max(0, (state.currentTime / state.duration) * 100))
      : 0;
  musicProgressBar.style.width = `${pct.toFixed(1)}%`;
}

function sendYtmControl(action) {
  chrome.runtime.sendMessage({ type: "YTM_CONTROL", action });
}

document.getElementById("btn-play-pause").addEventListener("click", () => sendYtmControl("PLAY_PAUSE"));
document.getElementById("btn-next").addEventListener("click", () => sendYtmControl("NEXT"));
document.getElementById("btn-prev").addEventListener("click", () => sendYtmControl("PREV"));
document.getElementById("open-ytm-btn").addEventListener("click", () => sendYtmControl("FOCUS_OR_OPEN"));

/* ---------- Mood Orientator ---------- */
function loadMoods() {
  try {
    const raw = localStorage.getItem(LOCAL_MOODS_KEY);
    if (!raw) return structuredClone(DEFAULT_MOODS);
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return structuredClone(DEFAULT_MOODS);
    return parsed;
  } catch {
    return structuredClone(DEFAULT_MOODS);
  }
}

function saveMoods() {
  localStorage.setItem(LOCAL_MOODS_KEY, JSON.stringify(moods));
}

function getActiveMood() {
  return moods.find((m) => m.id === activeMoodId) || moods[0];
}

function applyMoodTheme(mood) {
  if (mood.tint) {
    bgMoodTint.style.background = `
      radial-gradient(circle at 25% 25%, ${mood.tint}44, transparent 55%),
      radial-gradient(circle at 75% 75%, ${mood.tint}33, transparent 58%)
    `;
    bgMoodTint.classList.add("is-active");
  } else {
    bgMoodTint.classList.remove("is-active");
    bgMoodTint.style.background = "";
  }
}

function selectMood(moodId) {
  const found = moods.find((m) => m.id === moodId);
  if (!found) return;
  activeMoodId = found.id;
  localStorage.setItem(LOCAL_ACTIVE_MOOD_KEY, activeMoodId);
  applyMoodTheme(found);
  renderMoodBar();
  renderApps();
}

function renderMoodBar() {
  moodBarEl.innerHTML = "";
  moods.forEach((mood, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `mood-chip${mood.id === activeMoodId ? " is-active" : ""}${mood.isCustom ? " is-custom" : ""}`;
    btn.title = mood.name;
    btn.setAttribute("aria-label", mood.name);
    btn.innerHTML = MOOD_ICONS[mood.icon] || MOOD_ICONS.sparkles;

    if (mood.isCustom) {
      const del = document.createElement("span");
      del.className = "mood-chip-remove";
      del.textContent = "×";
      del.title = `Remove ${mood.name}`;
      del.addEventListener("click", (e) => {
        e.stopPropagation();
        moods.splice(idx, 1);
        if (activeMoodId === mood.id) {
          activeMoodId = moods[0].id;
          localStorage.setItem(LOCAL_ACTIVE_MOOD_KEY, activeMoodId);
        }
        saveMoods();
        selectMood(activeMoodId);
      });
      btn.appendChild(del);
    }

    btn.addEventListener("click", () => selectMood(mood.id));
    moodBarEl.appendChild(btn);
  });
}

/* ---------- Freely Draggable Desktop App Icons ---------- */
function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

function getFaviconUrl(siteUrl) {
  try {
    const parsed = new URL(siteUrl);
    return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(parsed.hostname)}&sz=64`;
  } catch {
    return "";
  }
}

function attachAppDragBehavior(el, app) {
  let isPointerDown = false;
  let hasDragged = false;
  let suppressNextClick = false;
  let startX = 0;
  let startY = 0;
  let initialXPct = app.x;
  let initialYPct = app.y;

  el.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || e.target.closest(".app-remove-btn")) return;
    isPointerDown = true;
    hasDragged = false;
    startX = e.clientX;
    startY = e.clientY;
    initialXPct = app.x;
    initialYPct = app.y;
    el.setPointerCapture(e.pointerId);
  });

  el.addEventListener("pointermove", (e) => {
    if (!isPointerDown) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if (!hasDragged && Math.hypot(dx, dy) > 5) {
      hasDragged = true;
      el.classList.add("is-dragging");
    }

    if (hasDragged) {
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      app.x = clamp(initialXPct + (dx / vw) * 100, 3, 97);
      app.y = clamp(initialYPct + (dy / vh) * 100, 5, 88);
      el.style.left = `${app.x}%`;
      el.style.top = `${app.y}%`;
    }
  });

  const endDrag = (e) => {
    if (!isPointerDown) return;
    isPointerDown = false;
    if (el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
    el.classList.remove("is-dragging");

    if (hasDragged) {
      suppressNextClick = true;
      saveMoods();
      setTimeout(() => {
        suppressNextClick = false;
      }, 60);
    }
  };

  el.addEventListener("pointerup", endDrag);
  el.addEventListener("pointercancel", endDrag);

  el.addEventListener("click", (e) => {
    if (suppressNextClick) {
      e.preventDefault();
      e.stopPropagation();
    }
  });
}

function renderApps() {
  desktopAppsEl.innerHTML = "";
  const currentMood = getActiveMood();
  const apps = currentMood.apps || [];

  apps.forEach((app, index) => {
    const link = document.createElement("a");
    link.className = "desktop-app";
    link.href = app.url;
    link.title = app.name;
    link.draggable = false;
    link.style.left = `${app.x}%`;
    link.style.top = `${app.y}%`;

    const squircle = document.createElement("div");
    squircle.className = "app-squircle apple-glass";

    const faviconUrl = getFaviconUrl(app.url);
    if (faviconUrl) {
      const img = document.createElement("img");
      img.src = faviconUrl;
      img.alt = "";
      img.draggable = false;
      img.onerror = () => {
        img.remove();
        squircle.textContent = (app.name || "?").charAt(0).toUpperCase();
      };
      squircle.appendChild(img);
    } else {
      squircle.textContent = (app.name || "?").charAt(0).toUpperCase();
    }

    const removeBtn = document.createElement("button");
    removeBtn.className = "app-remove-btn";
    removeBtn.type = "button";
    removeBtn.title = `Remove ${app.name}`;
    removeBtn.textContent = "×";
    removeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      currentMood.apps.splice(index, 1);
      saveMoods();
      renderApps();
    });
    squircle.appendChild(removeBtn);

    const label = document.createElement("span");
    label.className = "app-label";
    label.textContent = app.name;

    link.appendChild(squircle);
    link.appendChild(label);
    attachAppDragBehavior(link, app);
    desktopAppsEl.appendChild(link);
  });
}

/* ---------- Customize Mode: Drag Clock & Music Pill ---------- */
function snapshotElementPos(el, posKey) {
  if (settings[posKey]) return;
  const vw = window.innerWidth || 1;
  const vh = window.innerHeight || 1;
  const rect = el.getBoundingClientRect();
  settings[posKey] = {
    x: ((rect.left + rect.width / 2) / vw) * 100,
    y: ((rect.top + rect.height / 2) / vh) * 100,
  };
  applyElementPosition(el, settings[posKey]);
}

function enableCustomizeDrag(el, posKey) {
  let isPointerDown = false;
  let hasDragged = false;
  let startX = 0;
  let startY = 0;
  let initXPct = 50;
  let initYPct = 50;

  el.addEventListener("pointerdown", (e) => {
    if (!isCustomizing || e.button !== 0) return;
    isPointerDown = true;
    hasDragged = false;
    startX = e.clientX;
    startY = e.clientY;
    el.setPointerCapture(e.pointerId);
  });

  el.addEventListener("pointermove", (e) => {
    if (!isPointerDown) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if (!hasDragged) {
      if (Math.hypot(dx, dy) <= 4) return;
      hasDragged = true;

      // Freeze sibling in place before this element leaves flex flow
      if (el === clockGroup && !settings.musicPos) {
        snapshotElementPos(musicPill, "musicPos");
      } else if (el === musicPill && !settings.clockPos) {
        snapshotElementPos(clockGroup, "clockPos");
      }

      snapshotElementPos(el, posKey);
      initXPct = settings[posKey].x;
      initYPct = settings[posKey].y;
      el.classList.add("is-custom-pos", "is-dragging");
    }

    const vw = window.innerWidth || 1;
    const vh = window.innerHeight || 1;
    const x = clamp(initXPct + (dx / vw) * 100, 6, 94);
    const y = clamp(initYPct + (dy / vh) * 100, 8, 90);
    settings[posKey] = { x, y };
    el.style.left = `${x}%`;
    el.style.top = `${y}%`;
  });

  const endDrag = (e) => {
    if (!isPointerDown) return;
    isPointerDown = false;
    if (el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
    el.classList.remove("is-dragging");
    if (hasDragged) {
      saveSettings();
    } else if (el === musicPill && isCustomizing) {
      musicPill.classList.toggle("is-selected");
      musicStyleSelect.focus();
    }
  };

  el.addEventListener("pointerup", endDrag);
  el.addEventListener("pointercancel", endDrag);
}

function attachCornerResizeHandles(el, getStartValue, onResize, onEnd, sensitivity = 1) {
  ["nw", "ne", "sw", "se"].forEach((corner) => {
    const handle = document.createElement("span");
    handle.className = `resize-handle ${corner}`;
    handle.title = "Drag corner to resize";
    let resizing = false;
    let startX = 0;
    let startY = 0;
    let startVal = 0;

    handle.addEventListener("pointerdown", (e) => {
      if (!isCustomizing || e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      resizing = true;
      startX = e.clientX;
      startY = e.clientY;
      startVal = getStartValue();
      handle.setPointerCapture(e.pointerId);
    });

    handle.addEventListener("pointermove", (e) => {
      if (!resizing) return;
      const sx = corner.includes("e") ? 1 : -1;
      const sy = corner.includes("s") ? 1 : -1;
      const delta = ((e.clientX - startX) * sx + (e.clientY - startY) * sy) * 0.5 * sensitivity;
      onResize(startVal + delta);
    });

    const stopResize = (e) => {
      if (!resizing) return;
      resizing = false;
      if (handle.hasPointerCapture(e.pointerId)) {
        handle.releasePointerCapture(e.pointerId);
      }
      onEnd();
    };

    handle.addEventListener("pointerup", stopResize);
    handle.addEventListener("pointercancel", stopResize);
    el.appendChild(handle);
  });
}

enableCustomizeDrag(musicPill, "musicPos");
enableCustomizeDrag(clockGroup, "clockPos");
if (weatherPill) enableCustomizeDrag(weatherPill, "weatherPos");

clockStyleSelect?.addEventListener("change", () => {
  settings.clockStyle = clockStyleSelect.value;
  saveSettings();
  applySettings();
});

clockColor1?.addEventListener("input", () => {
  if (settings.clockStyle === "solid") {
    settings.clockColor = clockColor1.value;
  } else {
    settings.clockGrad1 = clockColor1.value;
  }
  saveSettings();
  applySettings();
});

clockColor2?.addEventListener("input", () => {
  settings.clockGrad2 = clockColor2.value;
  saveSettings();
  applySettings();
});

attachCornerResizeHandles(
  clockGroup,
  () => settings.clockSizeVh,
  (val) => {
    settings.clockSizeVh = Math.round(clamp(val, 20, 65));
    document.documentElement.style.setProperty("--clock-size", `${settings.clockSizeVh}vh`);
    settingClockSize.value = settings.clockSizeVh;
    clockSizeVal.textContent = `${settings.clockSizeVh}vh`;
  },
  () => saveSettings(),
  0.15
);

attachCornerResizeHandles(
  musicPill,
  () => settings.musicScale ?? 1,
  (val) => {
    settings.musicScale = Number(clamp(val, 0.65, 1.6).toFixed(2));
    document.documentElement.style.setProperty("--music-scale", String(settings.musicScale));
  },
  () => saveSettings(),
  0.005
);

function setCustomizeMode(active) {
  isCustomizing = active;
  document.body.classList.toggle("is-customizing", active);
  customizeBar.classList.toggle("hidden", !active);
  if (!active) {
    musicPill.classList.remove("is-selected");
  }
}

customizeBtn.addEventListener("click", () => setCustomizeMode(!isCustomizing));
doneCustomizeBtn.addEventListener("click", () => setCustomizeMode(false));

// Make Customize Bar itself draggable anywhere on screen
(() => {
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let initX = 50;
  let initY = 8;

  customizeBar.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || e.target.closest("button, select, input, label")) return;
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    snapshotElementPos(customizeBar, "customizeBarPos");
    initX = settings.customizeBarPos.x;
    initY = settings.customizeBarPos.y;
    customizeBar.classList.add("is-dragging");
    customizeBar.setPointerCapture(e.pointerId);
  });

  customizeBar.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const vw = window.innerWidth || 1;
    const vh = window.innerHeight || 1;
    const x = clamp(initX + ((e.clientX - startX) / vw) * 100, 10, 90);
    const y = clamp(initY + ((e.clientY - startY) / vh) * 100, 5, 92);
    settings.customizeBarPos = { x, y };
    customizeBar.style.left = `${x}%`;
    customizeBar.style.top = `${y}%`;
  });

  const stopBarDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    if (customizeBar.hasPointerCapture(e.pointerId)) {
      customizeBar.releasePointerCapture(e.pointerId);
    }
    customizeBar.classList.remove("is-dragging");
    saveSettings();
  };

  customizeBar.addEventListener("pointerup", stopBarDrag);
  customizeBar.addEventListener("pointercancel", stopBarDrag);
})();

musicStyleSelect.addEventListener("change", () => {
  settings.musicStyle = musicStyleSelect.value;
  saveSettings();
  applySettings();
});

fontSelect.addEventListener("change", () => {
  settings.clockFont = fontSelect.value;
  saveSettings();
  applyClockFont();
});

importFontInput.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === "string") {
      settings.customFontData = reader.result;
      settings.customFontName = file.name.replace(/\.[^.]+$/, "");
      settings.clockFont = "custom";
      saveSettings();
      applyClockFont();
    }
  };
  reader.readAsDataURL(file);
  importFontInput.value = "";
});

resetLayoutBtn.addEventListener("click", () => {
  settings.musicPos = null;
  settings.clockPos = null;
  settings.weatherPos = null;
  saveSettings();
  applyElementPosition(musicPill, null);
  applyElementPosition(clockGroup, null);
  applyElementPosition(weatherPill, null);
});

/* ---------- Saved Layout Presets ---------- */
function loadLayouts() {
  try {
    const raw = localStorage.getItem(LOCAL_LAYOUTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLayouts() {
  try {
    localStorage.setItem(LOCAL_LAYOUTS_KEY, JSON.stringify(layouts));
  } catch (err) {
    console.warn("Could not save layouts to localStorage:", err);
  }
}

function renderLayoutSelect(selectedId = "") {
  if (!layoutSelect) return;
  layoutSelect.innerHTML = '<option value="">Layouts...</option>';
  layouts.forEach((l) => {
    const opt = document.createElement("option");
    opt.value = l.id;
    opt.textContent = l.name;
    layoutSelect.appendChild(opt);
  });
  layoutSelect.value = selectedId;
  deleteLayoutBtn?.classList.toggle("hidden", !layoutSelect.value);
}

function captureLayoutSnapshot() {
  const currentMood = getActiveMood();
  return {
    clockPos: settings.clockPos ? { ...settings.clockPos } : null,
    clockSizeVh: settings.clockSizeVh,
    clockFont: settings.clockFont,
    clockStyle: settings.clockStyle,
    clockColor: settings.clockColor,
    clockGrad1: settings.clockGrad1,
    clockGrad2: settings.clockGrad2,
    musicPos: settings.musicPos ? { ...settings.musicPos } : null,
    musicStyle: settings.musicStyle,
    musicScale: settings.musicScale,
    weatherPos: settings.weatherPos ? { ...settings.weatherPos } : null,
    apps: structuredClone(currentMood.apps || []),
    widgets: structuredClone(widgets),
  };
}

function applyLayoutSnapshot(snap) {
  if (!snap) return;
  settings.clockPos = snap.clockPos ? { ...snap.clockPos } : null;
  settings.clockSizeVh = snap.clockSizeVh ?? settings.clockSizeVh;
  settings.clockFont = snap.clockFont ?? settings.clockFont;
  settings.clockStyle = snap.clockStyle ?? settings.clockStyle;
  settings.clockColor = snap.clockColor ?? settings.clockColor;
  settings.clockGrad1 = snap.clockGrad1 ?? settings.clockGrad1;
  settings.clockGrad2 = snap.clockGrad2 ?? settings.clockGrad2;
  settings.musicPos = snap.musicPos ? { ...snap.musicPos } : null;
  settings.musicStyle = snap.musicStyle ?? settings.musicStyle;
  settings.musicScale = snap.musicScale ?? settings.musicScale;
  settings.weatherPos = snap.weatherPos ? { ...snap.weatherPos } : null;
  saveSettings();
  applySettings();

  if (Array.isArray(snap.apps)) {
    const currentMood = getActiveMood();
    currentMood.apps = structuredClone(snap.apps);
    saveMoods();
    renderApps();
  }
  if (Array.isArray(snap.widgets)) {
    widgets = structuredClone(snap.widgets);
    saveWidgets();
    renderWidgets();
  }
}

layoutSelect?.addEventListener("change", () => {
  const id = layoutSelect.value;
  deleteLayoutBtn?.classList.toggle("hidden", !id);
  const found = layouts.find((l) => l.id === id);
  if (found) applyLayoutSnapshot(found.snapshot);
});

saveLayoutBtn?.addEventListener("click", () => {
  const current = layouts.find((l) => l.id === layoutSelect?.value);
  layoutNameInput.value = current ? current.name : "";
  saveLayoutModal.classList.remove("hidden");
  layoutNameInput.focus();
});

cancelLayoutBtn?.addEventListener("click", () => saveLayoutModal.classList.add("hidden"));
saveLayoutModal?.addEventListener("click", (e) => {
  if (e.target === saveLayoutModal) saveLayoutModal.classList.add("hidden");
});

saveLayoutForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = layoutNameInput.value.trim();
  if (!name) return;

  const existing = layouts.find((l) => l.name.toLowerCase() === name.toLowerCase());
  const snapshot = captureLayoutSnapshot();
  let selectedId = "";

  if (existing) {
    existing.name = name;
    existing.snapshot = snapshot;
    selectedId = existing.id;
  } else {
    const created = { id: `layout-${Date.now()}`, name, snapshot };
    layouts.push(created);
    selectedId = created.id;
  }

  saveLayouts();
  renderLayoutSelect(selectedId);
  saveLayoutModal.classList.add("hidden");
});

deleteLayoutBtn?.addEventListener("click", () => {
  const id = layoutSelect?.value;
  if (!id) return;
  layouts = layouts.filter((l) => l.id !== id);
  saveLayouts();
  renderLayoutSelect("");
});

renderLayoutSelect("");

/* ---------- Add App Modal (inside Customize Mode) ---------- */
addAppBtn.addEventListener("click", () => {
  addAppForm.reset();
  addAppModal.classList.remove("hidden");
  appNameInput.focus();
});

cancelModalBtn.addEventListener("click", () => addAppModal.classList.add("hidden"));
addAppModal.addEventListener("click", (e) => {
  if (e.target === addAppModal) addAppModal.classList.add("hidden");
});

addAppForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = appNameInput.value.trim();
  let url = appUrlInput.value.trim();
  if (!name || !url) return;
  if (!/^https?:\/\//i.test(url)) url = `https://${url}`;

  const currentMood = getActiveMood();
  const offset = (currentMood.apps.length % 5) * 3;
  currentMood.apps.push({
    id: `app-${Date.now()}`,
    name,
    url,
    x: clamp(50 + offset - 6, 10, 90),
    y: 80,
  });
  saveMoods();
  renderApps();
  addAppModal.classList.add("hidden");
});

/* ---------- Add Custom Mood Modal ---------- */
addMoodBtn.addEventListener("click", () => {
  addMoodForm.reset();
  moodIconInput.value = "sparkles";
  moodColorInput.value = "#3b82f6";
  addMoodModal.classList.remove("hidden");
  moodNameInput.focus();
});

cancelMoodBtn.addEventListener("click", () => addMoodModal.classList.add("hidden"));
addMoodModal.addEventListener("click", (e) => {
  if (e.target === addMoodModal) addMoodModal.classList.add("hidden");
});

addMoodForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = moodNameInput.value.trim();
  const icon = moodIconInput.value || "sparkles";
  const tint = moodColorInput.value;
  if (!name) return;

  const newMood = {
    id: `mood-${Date.now()}`,
    name,
    icon,
    tint,
    isCustom: true,
    apps: structuredClone(DEFAULT_MOODS[0].apps),
  };
  moods.push(newMood);
  saveMoods();
  selectMood(newMood.id);
  addMoodModal.classList.add("hidden");
});

/* ---------- Settings Modal & Handlers ---------- */
settingsBtn.addEventListener("click", () => {
  applySettings();
  settingsModal.classList.remove("hidden");
});

closeSettingsBtn.addEventListener("click", () => settingsModal.classList.add("hidden"));
settingsModal.addEventListener("click", (e) => {
  if (e.target === settingsModal) settingsModal.classList.add("hidden");
});

setting24h.addEventListener("change", () => {
  settings.use24Hour = setting24h.checked;
  saveSettings();
  updateClock();
});

settingShowLogo.addEventListener("change", () => {
  settings.showLogo = settingShowLogo.checked;
  saveSettings();
  applySettings();
});

settingLogoFile.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === "string") {
      settings.customLogo = reader.result;
      settings.showLogo = true;
      saveSettings();
      applySettings();
    }
  };
  reader.readAsDataURL(file);
  settingLogoFile.value = "";
});

resetLogoBtn.addEventListener("click", () => {
  settings.customLogo = "";
  saveSettings();
  applySettings();
});

settingWallpaperMode?.addEventListener("change", () => {
  settings.wallpaperMode = settingWallpaperMode.value;
  saveSettings();
  applySettings();
});

settingMountainTime?.addEventListener("change", () => {
  settings.mountainTime = settingMountainTime.value;
  saveSettings();
  applySettings();
});

settingMusicPill.addEventListener("change", () => {
  settings.showMusicPill = settingMusicPill.checked;
  saveSettings();
  applySettings();
});

settingAlbumBg.addEventListener("change", () => {
  settings.syncAlbumBg = settingAlbumBg.checked;
  saveSettings();
  applySettings();
});

settingVisualizer.addEventListener("change", () => {
  settings.visualizerMode = settingVisualizer.value;
  saveSettings();
  applySettings();
});

settingClockSize.addEventListener("input", () => {
  settings.clockSizeVh = Number(settingClockSize.value);
  saveSettings();
  applySettings();
});

settingBgBlur.addEventListener("input", () => {
  settings.bgBlurPx = Number(settingBgBlur.value);
  saveSettings();
  applySettings();
});

settingBgTransition?.addEventListener("change", () => {
  settings.bgTransition = settingBgTransition.value;
  saveSettings();
  applySettings();
});

settingBgFill?.addEventListener("change", () => {
  settings.bgFill = settingBgFill.value;
  saveSettings();
  applySettings();
});

applyBgUrlBtn.addEventListener("click", () => {
  const url = settingBgUrl.value.trim();
  if (!url) return;
  settings.customBg = url;
  saveSettings();
  applySettings();
});

settingBgFile.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === "string") {
      settings.customBg = reader.result;
      saveSettings();
      applySettings();
    }
  };
  reader.readAsDataURL(file);
  settingBgFile.value = "";
});

resetBgBtn.addEventListener("click", () => {
  settings.customBg = "";
  saveSettings();
  applySettings();
});

/* ---------- Music Visualizer Engine ---------- */
const VIZ_BAR_COUNT = 8;
const vizBars = [];
for (let i = 0; i < VIZ_BAR_COUNT; i++) {
  const bar = document.createElement("span");
  bar.className = "viz-bar";
  pillVisualizerEl.appendChild(bar);
  vizBars.push(bar);
}

let liveStream = null;
let liveAudioCtx = null;
let liveAnalyser = null;
let liveFreqData = null;

function stopLiveBeatSync() {
  if (liveStream) {
    liveStream.getTracks().forEach((tr) => tr.stop());
    liveStream = null;
  }
  if (liveAudioCtx) {
    liveAudioCtx.close().catch(() => {});
    liveAudioCtx = null;
  }
  liveAnalyser = null;
  liveFreqData = null;
  if (liveBeatSyncBtn) liveBeatSyncBtn.textContent = "Start Sync";
  if (liveSyncStatus) liveSyncStatus.textContent = "Capture music tab audio for real FFT beat sync";
}

async function startLiveBeatSync() {
  if (liveAnalyser) {
    stopLiveBeatSync();
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getDisplayMedia({
      video: true,
      audio: true,
    });
    stream.getVideoTracks().forEach((tr) => tr.stop());

    const audioTrack = stream.getAudioTracks()[0];
    if (!audioTrack) {
      stream.getTracks().forEach((tr) => tr.stop());
      if (liveSyncStatus) liveSyncStatus.textContent = "No audio track shared — check 'Share tab audio'";
      return;
    }

    const Ctx = window.AudioContext || window.webkitAudioContext;
    liveAudioCtx = new Ctx();
    const source = liveAudioCtx.createMediaStreamSource(new MediaStream([audioTrack]));
    liveAnalyser = liveAudioCtx.createAnalyser();
    liveAnalyser.fftSize = 256;
    liveAnalyser.smoothingTimeConstant = 0.72;
    source.connect(liveAnalyser);
    liveFreqData = new Uint8Array(liveAnalyser.frequencyBinCount);
    liveStream = stream;

    audioTrack.addEventListener("ended", stopLiveBeatSync);

    if (liveBeatSyncBtn) liveBeatSyncBtn.textContent = "Stop Sync";
    if (liveSyncStatus) liveSyncStatus.textContent = "Live audio FFT active";

    // Auto-enable a visualizer if currently Off
    if (settings.visualizerMode === "off") {
      settings.visualizerMode = "beat";
      saveSettings();
      applySettings();
    }
  } catch {
    stopLiveBeatSync();
  }
}

liveBeatSyncBtn?.addEventListener("click", startLiveBeatSync);

function startVisualizerLoop() {
  let beatEnergy = 0;
  const smoothBands = new Array(VIZ_BAR_COUNT).fill(0);
  const bandRanges = [
    [0, 1], [2, 3], [4, 6], [7, 10],
    [11, 15], [16, 22], [23, 32], [33, 48],
  ];

  function frame(nowMs) {
    const isPlaying = Boolean(latestMusicState?.isPlaying && latestMusicState?.hasTrack);
    const mode = settings.visualizerMode || "off";
    const t = nowMs * 0.001;

    let realBass = null;
    let realBands = null;
    if (liveAnalyser && liveFreqData) {
      liveAnalyser.getByteFrequencyData(liveFreqData);
      let bSum = 0;
      for (let i = 0; i <= 4; i++) bSum += liveFreqData[i];
      realBass = bSum / (5 * 255);
      realBands = bandRanges.map(([s, e]) => {
        let sum = 0;
        for (let i = s; i <= e; i++) sum += liveFreqData[i];
        return sum / ((e - s + 1) * 255);
      });
    }

    if (mode === "beat") {
      const target = realBass !== null
        ? Math.min(1, realBass * 1.15)
        : isPlaying
          ? 0.2 + 0.55 * Math.pow(Math.max(0, Math.sin(t * 4.4)), 3) + 0.25 * (0.5 + 0.5 * Math.sin(t * 1.7))
          : 0;
      beatEnergy += (target - beatEnergy) * (target > beatEnergy ? 0.42 : 0.14);
      document.documentElement.style.setProperty("--beat-scale", (1.06 + beatEnergy * 0.04).toFixed(4));
      document.documentElement.style.setProperty("--beat-bright", (0.85 + beatEnergy * 0.16).toFixed(3));
      document.documentElement.style.setProperty("--beat-glow", `${(beatEnergy * 14).toFixed(1)}px`);
    } else {
      beatEnergy = 0;
      document.documentElement.style.setProperty("--beat-scale", "1.06");
      document.documentElement.style.setProperty("--beat-bright", "0.88");
      document.documentElement.style.setProperty("--beat-glow", "0px");
    }

    if (mode === "ring") {
      const pulse = realBass !== null
        ? Math.min(1, realBass * 1.2)
        : isPlaying
          ? 0.3 + 0.7 * Math.pow(Math.max(0, Math.sin(t * 4.2)), 2)
          : 0;
      musicPill.style.setProperty("--aura-blur", `${(pulse * 28).toFixed(1)}px`);
      musicPill.style.setProperty("--aura-spread", `${(pulse * 5).toFixed(1)}px`);
      musicPill.style.setProperty("--aura-alpha", (pulse * 0.3).toFixed(3));
    }

    if (mode === "drift") {
      const speed = realBass !== null ? 0.4 + realBass * 1.6 : isPlaying ? 1 : 0.35;
      const x1 = 50 + 34 * Math.sin(t * 0.42 * speed) + 10 * Math.cos(t * 0.71 * speed);
      const y1 = 50 + 32 * Math.cos(t * 0.37 * speed) + 10 * Math.sin(t * 0.63 * speed);
      const x2 = 50 + 36 * Math.cos(t * 0.31 * speed + 1.4) + 8 * Math.sin(t * 0.59 * speed);
      const y2 = 50 + 30 * Math.sin(t * 0.46 * speed + 2.1) + 8 * Math.cos(t * 0.53 * speed);

      bgBlurDrift.style.setProperty("--drift-x1", `${x1.toFixed(1)}%`);
      bgBlurDrift.style.setProperty("--drift-y1", `${y1.toFixed(1)}%`);
      bgBlurDrift.style.setProperty("--drift-x2", `${x2.toFixed(1)}%`);
      bgBlurDrift.style.setProperty("--drift-y2", `${y2.toFixed(1)}%`);
    } else if (mode === "bars") {
      for (let i = 0; i < vizBars.length; i++) {
        const targetBand = realBands !== null
          ? realBands[i]
          : isPlaying
            ? Math.max(0.1, Math.min(1, 0.45 + 0.35 * Math.sin(t * 6.8 + i * 0.95) + 0.2 * Math.cos(t * 10.4 - i * 1.3)))
            : 0;
        smoothBands[i] += (targetBand - smoothBands[i]) * (realBands !== null ? 0.45 : 0.25);

        const h = Math.max(4, Math.min(20, 4 + smoothBands[i] * 16));
        vizBars[i].style.height = `${h.toFixed(1)}px`;
        vizBars[i].style.opacity = (0.4 + smoothBands[i] * 0.6).toFixed(2);
      }
    }

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

/* ---------- Custom Text & Image Widgets ---------- */
function loadWidgets() {
  try {
    const raw = localStorage.getItem(LOCAL_WIDGETS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveWidgets() {
  try {
    localStorage.setItem(LOCAL_WIDGETS_KEY, JSON.stringify(widgets));
  } catch (err) {
    console.warn("Could not save widgets to localStorage:", err);
  }
}

function attachWidgetDrag(el, widget) {
  let isPointerDown = false;
  let hasDragged = false;
  let startX = 0;
  let startY = 0;
  let initX = widget.x;
  let initY = widget.y;

  el.addEventListener("pointerdown", (e) => {
    if (!isCustomizing || e.button !== 0 || e.target.closest(".widget-remove-btn")) return;
    isPointerDown = true;
    hasDragged = false;
    startX = e.clientX;
    startY = e.clientY;
    initX = widget.x;
    initY = widget.y;
    el.setPointerCapture(e.pointerId);
  });

  el.addEventListener("pointermove", (e) => {
    if (!isPointerDown) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (!hasDragged && Math.hypot(dx, dy) > 4) {
      hasDragged = true;
      el.classList.add("is-dragging");
    }
    if (hasDragged) {
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      widget.x = clamp(initX + (dx / vw) * 100, 4, 96);
      widget.y = clamp(initY + (dy / vh) * 100, 5, 95);
      el.style.left = `${widget.x}%`;
      el.style.top = `${widget.y}%`;
    }
  });

  const endDrag = (e) => {
    if (!isPointerDown) return;
    isPointerDown = false;
    if (el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
    el.classList.remove("is-dragging");
    if (hasDragged) saveWidgets();
  };

  el.addEventListener("pointerup", endDrag);
  el.addEventListener("pointercancel", endDrag);
}

function extractJsonPath(obj, path) {
  if (!path) return obj;
  return path.split(".").reduce((acc, part) => (acc != null ? acc[part] : undefined), obj);
}

async function loadApiWidgetData(widget, bodyEl, forceBust = false) {
  try {
    if (widget.responseType === "image" && !widget.jsonPath) {
      const img = document.createElement("img");
      img.className = "api-widget-img";
      img.alt = widget.title || "";
      img.draggable = false;
      const sep = widget.url.includes("?") ? "&" : "?";
      img.src = forceBust ? `${widget.url}${sep}_t=${Date.now()}` : widget.url;
      bodyEl.innerHTML = "";
      bodyEl.appendChild(img);
      return;
    }

    const res = await fetch(widget.url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rawText = await res.text();
    let value = rawText;

    try {
      const json = JSON.parse(rawText);
      const extracted = extractJsonPath(json, widget.jsonPath);
      value = extracted !== undefined ? extracted : json;
      if (typeof value === "object" && value !== null) {
        value = JSON.stringify(value);
      }
    } catch {
      // Non-JSON text response
    }

    if (widget.responseType === "image") {
      const img = document.createElement("img");
      img.className = "api-widget-img";
      img.src = String(value);
      img.alt = widget.title || "";
      img.draggable = false;
      bodyEl.innerHTML = "";
      bodyEl.appendChild(img);
    } else {
      const textDiv = document.createElement("div");
      textDiv.className = "api-widget-text";
      textDiv.textContent = String(value ?? "");
      bodyEl.innerHTML = "";
      bodyEl.appendChild(textDiv);
      widget.lastValue = String(value ?? "");
      saveWidgets();
    }
  } catch (err) {
    const errDiv = document.createElement("div");
    errDiv.className = "api-widget-text";
    errDiv.style.opacity = "0.6";
    errDiv.textContent = err?.message || "Fetch error";
    bodyEl.innerHTML = "";
    bodyEl.appendChild(errDiv);
  }
}

let apiIntervals = [];

function renderWidgets() {
  apiIntervals.forEach((id) => clearInterval(id));
  apiIntervals = [];
  customWidgetsEl.innerHTML = "";
  widgets.forEach((widget, idx) => {
    const wrap = document.createElement("div");
    wrap.className = "custom-widget";
    wrap.style.left = `${widget.x}%`;
    wrap.style.top = `${widget.y}%`;

    const fontMap = {
      esperano: '"Esperano", var(--font-system)',
      system: "var(--font-system)",
      serif: 'Georgia, "Times New Roman", serif',
      mono: '"SF Mono", "JetBrains Mono", Consolas, monospace',
      custom: '"ToadCustomFont", "Esperano", var(--font-system)',
    };

    let contentEl = null;
    if (widget.type === "text") {
      const textEl = document.createElement("div");
      textEl.className = "custom-text-widget";
      textEl.textContent = widget.text || "";
      textEl.style.fontFamily = fontMap[widget.font] || "var(--font-system)";
      textEl.style.fontSize = `${widget.fontSize || 28}px`;
      textEl.style.color = widget.color || "#ffffff";
      wrap.appendChild(textEl);
      contentEl = textEl;
    } else if (widget.type === "image") {
      const imgEl = document.createElement("img");
      imgEl.className = "custom-image-widget";
      imgEl.src = widget.src;
      imgEl.alt = "";
      imgEl.draggable = false;
      imgEl.style.width = `${widget.width || 160}px`;
      wrap.appendChild(imgEl);
      contentEl = imgEl;
    } else if (widget.type === "api") {
      const card = document.createElement("div");
      card.className = "custom-api-widget apple-glass";
      card.style.width = `${widget.width || 220}px`;

      const header = document.createElement("div");
      header.className = "api-widget-header";

      const titleSpan = document.createElement("span");
      titleSpan.className = "api-widget-title";
      titleSpan.textContent = widget.title || "API";

      const refreshBtn = document.createElement("button");
      refreshBtn.type = "button";
      refreshBtn.className = "api-widget-refresh";
      refreshBtn.title = "Refresh";
      refreshBtn.textContent = "↻";

      header.appendChild(titleSpan);
      header.appendChild(refreshBtn);

      const bodyEl = document.createElement("div");
      if (widget.responseType !== "image" && widget.lastValue) {
        const cachedText = document.createElement("div");
        cachedText.className = "api-widget-text";
        cachedText.textContent = widget.lastValue;
        bodyEl.appendChild(cachedText);
      } else {
        const loadingText = document.createElement("div");
        loadingText.className = "api-widget-text";
        loadingText.style.opacity = "0.55";
        loadingText.textContent = "Loading...";
        bodyEl.appendChild(loadingText);
      }

      refreshBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        loadApiWidgetData(widget, bodyEl, true);
      });

      card.appendChild(header);
      card.appendChild(bodyEl);
      wrap.appendChild(card);
      contentEl = card;

      loadApiWidgetData(widget, bodyEl, false);
      if (widget.refreshSec > 0) {
        apiIntervals.push(setInterval(() => loadApiWidgetData(widget, bodyEl, true), widget.refreshSec * 1000));
      }
    }

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "widget-remove-btn";
    delBtn.title = "Remove";
    delBtn.textContent = "×";
    delBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      widgets.splice(idx, 1);
      saveWidgets();
      renderWidgets();
    });
    wrap.appendChild(delBtn);

    attachWidgetDrag(wrap, widget);
    if (widget.type === "image" && contentEl) {
      attachCornerResizeHandles(
        wrap,
        () => widget.width || 160,
        (val) => {
          widget.width = Math.round(clamp(val, 40, 640));
          contentEl.style.width = `${widget.width}px`;
        },
        () => saveWidgets(),
        1.2
      );
    } else if (widget.type === "text" && contentEl) {
      attachCornerResizeHandles(
        wrap,
        () => widget.fontSize || 28,
        (val) => {
          widget.fontSize = Math.round(clamp(val, 12, 120));
          contentEl.style.fontSize = `${widget.fontSize}px`;
        },
        () => saveWidgets(),
        0.35
      );
    } else if (widget.type === "api" && contentEl) {
      attachCornerResizeHandles(
        wrap,
        () => widget.width || 220,
        (val) => {
          widget.width = Math.round(clamp(val, 150, 480));
          contentEl.style.width = `${widget.width}px`;
        },
        () => saveWidgets(),
        1.2
      );
    }
    customWidgetsEl.appendChild(wrap);
  });
  renderApiMenu();
}

function renderApiMenu() {
  if (!apiMenuList) return;
  apiMenuList.innerHTML = "";
  const apiItems = widgets
    .map((w, idx) => ({ w, idx }))
    .filter(({ w }) => w.type === "api");

  if (apiItems.length === 0) {
    const empty = document.createElement("div");
    empty.className = "api-menu-empty";
    empty.textContent = "No API widgets added yet";
    apiMenuList.appendChild(empty);
    return;
  }

  apiItems.forEach(({ w, idx }) => {
    const row = document.createElement("div");
    row.className = "api-menu-item";

    const meta = document.createElement("div");
    meta.className = "api-menu-meta";

    const name = document.createElement("span");
    name.className = "api-menu-name";
    name.textContent = w.title || "API";

    const url = document.createElement("span");
    url.className = "api-menu-url";
    url.textContent = w.url;

    meta.appendChild(name);
    meta.appendChild(url);

    const rm = document.createElement("button");
    rm.type = "button";
    rm.className = "api-menu-remove";
    rm.title = `Remove ${w.title || "API"}`;
    rm.textContent = "×";
    rm.addEventListener("click", (e) => {
      e.stopPropagation();
      widgets.splice(idx, 1);
      saveWidgets();
      renderWidgets();
    });

    row.appendChild(meta);
    row.appendChild(rm);
    apiMenuList.appendChild(row);
  });
}

apiMenuBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  renderApiMenu();
  apiMenuDropdown?.classList.toggle("hidden");
});

document.addEventListener("click", (e) => {
  if (!e.target.closest("#api-menu-wrap")) {
    apiMenuDropdown?.classList.add("hidden");
  }
});

addTextBtn.addEventListener("click", () => {
  addTextForm.reset();
  let customOpt = customTextFont.querySelector('option[value="custom"]');
  if (settings.customFontData) {
    if (!customOpt) {
      customOpt = document.createElement("option");
      customOpt.value = "custom";
      customTextFont.appendChild(customOpt);
    }
    customOpt.textContent = `Custom: ${settings.customFontName || "Imported"}`;
  } else if (customOpt) {
    customOpt.remove();
  }
  customTextFont.value = "system";
  customTextSize.value = 28;
  customTextSizeVal.textContent = "28px";
  customTextColor.value = "#ffffff";
  addTextModal.classList.remove("hidden");
  customTextInput.focus();
});

cancelTextBtn.addEventListener("click", () => addTextModal.classList.add("hidden"));
addTextModal.addEventListener("click", (e) => {
  if (e.target === addTextModal) addTextModal.classList.add("hidden");
});

customTextSize.addEventListener("input", () => {
  customTextSizeVal.textContent = `${customTextSize.value}px`;
});

addTextForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = customTextInput.value.trim();
  if (!text) return;
  widgets.push({
    id: `txt-${Date.now()}`,
    type: "text",
    text,
    font: customTextFont.value || "system",
    fontSize: Number(customTextSize.value) || 28,
    color: customTextColor.value || "#ffffff",
    x: 50,
    y: 22,
  });
  saveWidgets();
  renderWidgets();
  addTextModal.classList.add("hidden");
});

addImageBtn.addEventListener("click", () => {
  addImageForm.reset();
  pendingImageDataUrl = "";
  customImageFileLabel.textContent = "Choose Image File";
  customImageSize.value = 160;
  customImageSizeVal.textContent = "160px";
  addImageModal.classList.remove("hidden");
});

cancelImageBtn.addEventListener("click", () => addImageModal.classList.add("hidden"));
addImageModal.addEventListener("click", (e) => {
  if (e.target === addImageModal) addImageModal.classList.add("hidden");
});

customImageSize.addEventListener("input", () => {
  customImageSizeVal.textContent = `${customImageSize.value}px`;
});

customImageFile.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  customImageFileLabel.textContent = file.name;
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === "string") {
      pendingImageDataUrl = reader.result;
    }
  };
  reader.readAsDataURL(file);
});

addImageForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const src = pendingImageDataUrl || customImageUrl.value.trim();
  if (!src) return;
  widgets.push({
    id: `img-${Date.now()}`,
    type: "image",
    src,
    width: Number(customImageSize.value) || 160,
    x: 20,
    y: 50,
  });
  saveWidgets();
  renderWidgets();
  addImageModal.classList.add("hidden");
});

/* ---------- Add Custom API Widget (Beta) ---------- */
addApiBtn?.addEventListener("click", () => {
  addApiForm.reset();
  apiTypeInput.value = "text";
  apiRefreshInput.value = "300";
  addApiModal.classList.remove("hidden");
  apiTitleInput.focus();
});

cancelApiBtn?.addEventListener("click", () => addApiModal.classList.add("hidden"));
addApiModal?.addEventListener("click", (e) => {
  if (e.target === addApiModal) addApiModal.classList.add("hidden");
});

addApiForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const url = apiUrlInput.value.trim();
  if (!url) return;

  widgets.push({
    id: `api-${Date.now()}`,
    type: "api",
    title: apiTitleInput.value.trim() || "API",
    url,
    responseType: apiTypeInput.value || "text",
    jsonPath: apiPathInput.value.trim(),
    refreshSec: Number(apiRefreshInput.value) || 0,
    width: 220,
    x: 80,
    y: 35,
  });
  saveWidgets();
  renderWidgets();
  addApiModal.classList.add("hidden");
});

/* ---------- Weather & UV Index ---------- */
const WEATHER_SVG = {
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
  cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>',
  rain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/></svg>',
  snow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M8 15h.01"/><path d="M8 19h.01"/><path d="M12 17h.01"/><path d="M12 21h.01"/><path d="M16 15h.01"/><path d="M16 19h.01"/></svg>',
  storm: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"/><path d="m13 12-3 5h4l-3 5"/></svg>',
};

function getWeatherSvg(code, isDay) {
  if (code === 0 || code === 1) return isDay ? WEATHER_SVG.sun : WEATHER_SVG.moon;
  if (code === 2 || code === 3 || code === 45 || code === 48) return WEATHER_SVG.cloud;
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return WEATHER_SVG.rain;
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return WEATHER_SVG.snow;
  if (code >= 95) return WEATHER_SVG.storm;
  return isDay ? WEATHER_SVG.sun : WEATHER_SVG.moon;
}

function renderWeatherData(data) {
  if (!data) return;
  weatherIconEl.innerHTML = getWeatherSvg(data.code, data.isDay);
  weatherTempEl.textContent = `${Math.round(data.temp)}°C`;
  weatherLocEl.textContent = data.city || "Local";
  const uvText = typeof data.uv === "number" ? Math.round(data.uv) : "--";
  weatherUvEl.textContent = `UV ${uvText}`;
}

async function resolveCoords() {
  try {
    const pos = await new Promise((resolve, reject) => {
      if (!navigator.geolocation) return reject(new Error("no_geo"));
      navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 6000 });
    });
    return { lat: pos.coords.latitude, lon: pos.coords.longitude, city: "" };
  } catch {
    const res = await fetch("https://ipwho.is/");
    const ipData = await res.json();
    if (ipData && ipData.success && typeof ipData.latitude === "number") {
      return { lat: ipData.latitude, lon: ipData.longitude, city: ipData.city || "" };
    }
    throw new Error("location_unavailable");
  }
}

async function initWeather() {
  if (!settings.showWeather) return;

  try {
    const cachedRaw = localStorage.getItem(LOCAL_WEATHER_CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw);
      renderWeatherData(cached);
      if (Date.now() - cached.ts < 15 * 60 * 1000) return;
    }
  } catch {
    // Ignore cache read error
  }

  try {
    const { lat, lon, city: ipCity } = await resolveCoords();
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,is_day&hourly=uv_index&forecast_days=1&timezone=auto`;
    const weatherRes = await fetch(weatherUrl);
    const weatherJson = await weatherRes.json();

    let city = ipCity;
    if (!city) {
      try {
        const geoRes = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
        const geoJson = await geoRes.json();
        city = geoJson.city || geoJson.locality || geoJson.principalSubdivision || "";
      } catch {
        city = "";
      }
    }

    const currentHour = new Date().getHours();
    const hourlyUv = weatherJson?.hourly?.uv_index?.[currentHour];
    const data = {
      temp: weatherJson.current.temperature_2m,
      code: weatherJson.current.weather_code,
      isDay: Boolean(weatherJson.current.is_day),
      uv: typeof hourlyUv === "number" ? hourlyUv : null,
      city: city || "Local",
      ts: Date.now(),
    };

    localStorage.setItem(LOCAL_WEATHER_CACHE_KEY, JSON.stringify(data));
    renderWeatherData(data);
  } catch {
    weatherLocEl.textContent = "Unavailable";
  }
}

settingShowWeather?.addEventListener("change", () => {
  settings.showWeather = settingShowWeather.checked;
  saveSettings();
  applySettings();
  if (settings.showWeather) initWeather();
});

/* ---------- Chrome Session Timer ---------- */
const sessionElapsedEl = document.getElementById("session-elapsed");
const sessionQuipEl = document.getElementById("session-quip");
let sessionStartTime = Date.now();

function getSessionQuip(mins) {
  if (mins < 15) return "Just getting started";
  if (mins < 45) return "Locked in";
  if (mins < 90) return "Still cooking";
  if (mins < 150) return "Hydration check";
  if (mins < 240) return "Bro, go touch some grass";
  return "Are you living in Chrome?";
}

function updateSessionTimer() {
  if (!sessionElapsedEl || !sessionQuipEl) return;
  const totalMins = Math.max(0, Math.floor((Date.now() - sessionStartTime) / 60000));
  const hrs = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  sessionElapsedEl.textContent = hrs > 0 ? `${hrs}h ${String(mins).padStart(2, "0")}m` : `${mins}m`;
  sessionQuipEl.textContent = getSessionQuip(totalMins);
}

async function initSessionTimer() {
  try {
    if (chrome.storage?.session) {
      const data = await chrome.storage.session.get("sessionStart");
      if (typeof data.sessionStart === "number") {
        sessionStartTime = data.sessionStart;
      } else {
        sessionStartTime = Date.now();
        await chrome.storage.session.set({ sessionStart: sessionStartTime });
      }
    }
  } catch {
    // Fallback to current tab open time
  }
  updateSessionTimer();
  setInterval(updateSessionTimer, 15000);
}

/* ---------- Initialization & Live Sync ---------- */
async function init() {
  applySettings();
  selectMood(activeMoodId);
  renderWidgets();
  startVisualizerLoop();
  initWeather();
  initSessionTimer();

  updateClock();
  setInterval(updateClock, 1000);

  const stored = await chrome.storage.local.get([STORAGE_KEYS.YTM]);
  renderMusicState(stored[STORAGE_KEYS.YTM] || null);

  await Promise.race([
    document.fonts.ready,
    new Promise((resolve) => setTimeout(resolve, 150)),
  ]);

  // Flush layout before re-enabling transitions so nothing jumps on first paint
  void document.body.offsetHeight;
  requestAnimationFrame(() => {
    document.body.classList.remove("is-loading");
  });

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local") return;
    if (changes[STORAGE_KEYS.YTM]) {
      renderMusicState(changes[STORAGE_KEYS.YTM].newValue || null);
    }
  });
}

init();
