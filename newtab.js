const DEFAULT_APPS = [
  { name: "YT Music", url: "https://music.youtube.com" },
  { name: "YouTube", url: "https://www.youtube.com" },
  { name: "Gmail", url: "https://mail.google.com" },
  { name: "GitHub", url: "https://github.com" },
  { name: "Drive", url: "https://drive.google.com" },
  { name: "Gemini", url: "https://gemini.google.com" },
];

const STORAGE_KEYS = {
  YTM: "ytmState",
  APPS: "toaduiApps",
  CLOCK_24H: "toaduiClock24h",
};

// DOM Elements
const clockDisplay = document.getElementById("clock-display");
const dateDisplay = document.getElementById("date-display");
const clockFormatBtn = document.getElementById("clock-format-btn");

const bgLayerA = document.getElementById("bg-layer-a");
const bgLayerB = document.getElementById("bg-layer-b");

const musicCard = document.getElementById("music-card");
const musicStatusText = document.getElementById("music-status-text");
const musicArt = document.getElementById("music-art");
const musicTitle = document.getElementById("music-title");
const musicArtist = document.getElementById("music-artist");
const musicProgressBar = document.getElementById("music-progress-bar");
const iconPlay = document.getElementById("icon-play");
const iconPause = document.getElementById("icon-pause");

const appsListEl = document.getElementById("apps-list");
const addAppBtn = document.getElementById("add-app-btn");
const addAppModal = document.getElementById("add-app-modal");
const addAppForm = document.getElementById("add-app-form");
const cancelModalBtn = document.getElementById("cancel-modal-btn");
const appNameInput = document.getElementById("app-name-input");
const appUrlInput = document.getElementById("app-url-input");

let use24Hour = true;
let activeBgLayer = "A";
let currentArtworkUrl = "";
let apps = [...DEFAULT_APPS];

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

  const dateText = now.toLocaleDateString(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
  dateDisplay.textContent = dateText.toUpperCase();
}

clockFormatBtn.addEventListener("click", async () => {
  use24Hour = !use24Hour;
  clockFormatBtn.textContent = use24Hour ? "24H" : "12H";
  updateClock();
  await chrome.storage.local.set({ [STORAGE_KEYS.CLOCK_24H]: use24Hour });
});

/* ---------- Blurred Album Art Background Crossfade ---------- */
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

/* ---------- YouTube Music State & Controls ---------- */
function renderMusicState(state) {
  if (!state || !state.hasTrack) {
    musicCard.classList.remove("is-playing");
    musicCard.classList.add("is-idle");
    musicStatusText.textContent = "YOUTUBE MUSIC";
    musicTitle.textContent = "Nothing Playing";
    musicArtist.textContent = "Play a track on YouTube Music";
    musicArt.classList.remove("has-src");
    musicArt.removeAttribute("src");
    musicProgressBar.style.width = "0%";
    iconPlay.classList.remove("hidden");
    iconPause.classList.add("hidden");
    setBackgroundArtwork("");
    return;
  }

  musicCard.classList.remove("is-idle");
  musicCard.classList.toggle("is-playing", Boolean(state.isPlaying));
  musicStatusText.textContent = state.isPlaying ? "NOW PLAYING" : "PAUSED";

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

/* ---------- Apps Dock ---------- */
function getFaviconUrl(siteUrl) {
  try {
    const parsed = new URL(siteUrl);
    return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(parsed.hostname)}&sz=64`;
  } catch {
    return "";
  }
}

function renderApps() {
  appsListEl.innerHTML = "";
  apps.forEach((app, index) => {
    const link = document.createElement("a");
    link.className = "app-item";
    link.href = app.url;
    link.title = app.name;

    const iconBox = document.createElement("div");
    iconBox.className = "app-icon-box";

    const faviconUrl = getFaviconUrl(app.url);
    if (faviconUrl) {
      const img = document.createElement("img");
      img.src = faviconUrl;
      img.alt = "";
      img.onerror = () => {
        iconBox.textContent = (app.name || "?").charAt(0).toUpperCase();
      };
      iconBox.appendChild(img);
    } else {
      iconBox.textContent = (app.name || "?").charAt(0).toUpperCase();
    }

    const label = document.createElement("span");
    label.className = "app-label";
    label.textContent = app.name;

    const removeBtn = document.createElement("button");
    removeBtn.className = "app-remove-btn";
    removeBtn.type = "button";
    removeBtn.title = `Remove ${app.name}`;
    removeBtn.textContent = "×";
    removeBtn.addEventListener("click", async (e) => {
      e.preventDefault();
      e.stopPropagation();
      apps.splice(index, 1);
      renderApps();
      await chrome.storage.local.set({ [STORAGE_KEYS.APPS]: apps });
    });

    link.appendChild(iconBox);
    link.appendChild(label);
    link.appendChild(removeBtn);
    appsListEl.appendChild(link);
  });
}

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

addAppForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = appNameInput.value.trim();
  let url = appUrlInput.value.trim();
  if (!name || !url) return;

  if (!/^https?:\/\//i.test(url)) {
    url = `https://${url}`;
  }

  apps.push({ name, url });
  renderApps();
  await chrome.storage.local.set({ [STORAGE_KEYS.APPS]: apps });
  closeAddModal();
});

/* ---------- Initialization & Live Sync ---------- */
async function init() {
  const stored = await chrome.storage.local.get([
    STORAGE_KEYS.YTM,
    STORAGE_KEYS.APPS,
    STORAGE_KEYS.CLOCK_24H,
  ]);

  if (typeof stored[STORAGE_KEYS.CLOCK_24H] === "boolean") {
    use24Hour = stored[STORAGE_KEYS.CLOCK_24H];
  }
  clockFormatBtn.textContent = use24Hour ? "24H" : "12H";
  updateClock();
  setInterval(updateClock, 1000);

  if (Array.isArray(stored[STORAGE_KEYS.APPS])) {
    apps = stored[STORAGE_KEYS.APPS];
  }
  renderApps();

  renderMusicState(stored[STORAGE_KEYS.YTM] || null);

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local") return;
    if (changes[STORAGE_KEYS.YTM]) {
      renderMusicState(changes[STORAGE_KEYS.YTM].newValue || null);
    }
    if (changes[STORAGE_KEYS.APPS] && Array.isArray(changes[STORAGE_KEYS.APPS].newValue)) {
      apps = changes[STORAGE_KEYS.APPS].newValue;
      renderApps();
    }
  });
}

init();
