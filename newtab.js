const DEFAULT_APPS = [
  { id: "ytmusic", name: "YT Music", url: "https://music.youtube.com", x: 30, y: 72 },
  { id: "youtube", name: "YouTube", url: "https://www.youtube.com", x: 38, y: 72 },
  { id: "gmail", name: "Gmail", url: "https://mail.google.com", x: 46, y: 72 },
  { id: "github", name: "GitHub", url: "https://github.com", x: 54, y: 72 },
  { id: "drive", name: "Drive", url: "https://drive.google.com", x: 62, y: 72 },
  { id: "gemini", name: "Gemini", url: "https://gemini.google.com", x: 70, y: 72 },
];

const LOCAL_APPS_KEY = "toadui_apps_v2";
const STORAGE_KEYS = {
  YTM: "ytmState",
  CLOCK_24H: "toaduiClock24h",
};

// DOM Elements
const clockDisplay = document.getElementById("clock-display");
const dateDisplay = document.getElementById("date-display");
const clockFormatBtn = document.getElementById("clock-format-btn");

const bgLayerA = document.getElementById("bg-layer-a");
const bgLayerB = document.getElementById("bg-layer-b");

const musicPill = document.getElementById("music-pill");
const musicArt = document.getElementById("music-art");
const musicTitle = document.getElementById("music-title");
const musicArtist = document.getElementById("music-artist");
const musicProgressBar = document.getElementById("music-progress-bar");
const iconPlay = document.getElementById("icon-play");
const iconPause = document.getElementById("icon-pause");

const desktopAppsEl = document.getElementById("desktop-apps");
const addAppBtn = document.getElementById("add-app-btn");
const addAppModal = document.getElementById("add-app-modal");
const addAppForm = document.getElementById("add-app-form");
const cancelModalBtn = document.getElementById("cancel-modal-btn");
const appNameInput = document.getElementById("app-name-input");
const appUrlInput = document.getElementById("app-url-input");

let use24Hour = true;
let activeBgLayer = "A";
let currentArtworkUrl = "";
let apps = loadAppsFromLocalStorage();

/* ---------- Clock & Date ---------- */
function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  if (!use24Hour) {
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
}

clockFormatBtn.addEventListener("click", async () => {
  use24Hour = !use24Hour;
  clockFormatBtn.textContent = use24Hour ? "24H" : "12H";
  updateClock();
  await chrome.storage.local.set({ [STORAGE_KEYS.CLOCK_24H]: use24Hour });
});

/* ---------- Wallpaper Crossfade ---------- */
function setBackgroundArtwork(url) {
  if (url === currentArtworkUrl) return;
  currentArtworkUrl = url;

  if (!url) {
    bgLayerA.classList.remove("is-visible");
    bgLayerB.classList.remove("is-visible");
    return;
  }

  const incoming = activeBgLayer === "A" ? bgLayerB : bgLayerA;
  const outgoing = activeBgLayer === "A" ? bgLayerA : bgLayerB;

  const preloader = new Image();
  preloader.onload = () => {
    if (currentArtworkUrl !== url) return;
    incoming.style.backgroundImage = `url("${url}")`;
    incoming.classList.add("is-visible");
    outgoing.classList.remove("is-visible");
    activeBgLayer = activeBgLayer === "A" ? "B" : "A";
  };
  preloader.onerror = () => {
    if (currentArtworkUrl !== url) return;
    bgLayerA.classList.remove("is-visible");
    bgLayerB.classList.remove("is-visible");
  };
  preloader.src = url;
}

/* ---------- Compact Dynamic Island Pill ---------- */
function renderMusicState(state) {
  if (!state || !state.hasTrack) {
    musicPill.classList.add("is-idle");
    musicTitle.textContent = "Not Playing";
    musicArtist.textContent = "YouTube Music";
    musicArt.classList.remove("has-src");
    musicArt.removeAttribute("src");
    musicProgressBar.style.width = "0%";
    iconPlay.classList.remove("hidden");
    iconPause.classList.add("hidden");
    setBackgroundArtwork("");
    return;
  }

  musicPill.classList.remove("is-idle");
  musicTitle.textContent = state.title || "Unknown Track";
  musicArtist.textContent = state.artist || "YouTube Music";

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

/* ---------- Freely Draggable Desktop App Icons ---------- */
function loadAppsFromLocalStorage() {
  try {
    const raw = localStorage.getItem(LOCAL_APPS_KEY);
    if (!raw) return DEFAULT_APPS.map((app) => ({ ...app }));
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return DEFAULT_APPS.map((app) => ({ ...app }));
    return parsed.map((app, i) => ({
      id: app.id || `app-${i}-${Date.now()}`,
      name: app.name || "App",
      url: app.url || "https://google.com",
      x: typeof app.x === "number" ? app.x : 50,
      y: typeof app.y === "number" ? app.y : 72,
    }));
  } catch {
    return DEFAULT_APPS.map((app) => ({ ...app }));
  }
}

function saveAppsToLocalStorage() {
  localStorage.setItem(LOCAL_APPS_KEY, JSON.stringify(apps));
}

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

function attachDragBehavior(el, app) {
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
      app.y = clamp(initialYPct + (dy / vh) * 100, 5, 93);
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
      saveAppsToLocalStorage();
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
      apps.splice(index, 1);
      saveAppsToLocalStorage();
      renderApps();
    });
    squircle.appendChild(removeBtn);

    const label = document.createElement("span");
    label.className = "app-label";
    label.textContent = app.name;

    link.appendChild(squircle);
    link.appendChild(label);
    attachDragBehavior(link, app);
    desktopAppsEl.appendChild(link);
  });
}

/* ---------- Add App Modal ---------- */
function openAddModal() {
  addAppForm.reset();
  addAppModal.classList.remove("hidden");
  appNameInput.focus();
}

function closeAddModal() {
  addAppModal.classList.add("hidden");
}

addAppBtn.addEventListener("click", openAddModal);
cancelModalBtn.addEventListener("click", closeAddModal);
addAppModal.addEventListener("click", (e) => {
  if (e.target === addAppModal) closeAddModal();
});

addAppForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = appNameInput.value.trim();
  let url = appUrlInput.value.trim();
  if (!name || !url) return;

  if (!/^https?:\/\//i.test(url)) {
    url = `https://${url}`;
  }

  const offset = (apps.length % 5) * 3;
  apps.push({
    id: `app-${Date.now()}`,
    name,
    url,
    x: clamp(50 + offset - 6, 10, 90),
    y: 82,
  });
  saveAppsToLocalStorage();
  renderApps();
  closeAddModal();
});

/* ---------- Initialization & Live Sync ---------- */
async function init() {
  const stored = await chrome.storage.local.get([
    STORAGE_KEYS.YTM,
    STORAGE_KEYS.CLOCK_24H,
  ]);

  if (typeof stored[STORAGE_KEYS.CLOCK_24H] === "boolean") {
    use24Hour = stored[STORAGE_KEYS.CLOCK_24H];
  }
  clockFormatBtn.textContent = use24Hour ? "24H" : "12H";
  updateClock();
  setInterval(updateClock, 1000);

  renderApps();
  renderMusicState(stored[STORAGE_KEYS.YTM] || null);

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local") return;
    if (changes[STORAGE_KEYS.YTM]) {
      renderMusicState(changes[STORAGE_KEYS.YTM].newValue || null);
    }
  });
}

init();
