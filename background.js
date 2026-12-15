const STORAGE_KEY = "ytmState";
const MUSIC_URLS = [
  "https://music.youtube.com/*",
  "https://open.spotify.com/*",
  "https://music.apple.com/*",
  "https://music.amazon.com/*",
  "https://music.amazon.in/*",
  "https://music.amazon.co.uk/*",
  "https://music.amazon.de/*",
  "https://music.amazon.co.jp/*",
  "https://music.amazon.ca/*",
  "https://music.amazon.fr/*",
  "https://music.amazon.com.au/*",
  "https://soundcloud.com/*",
];

async function ensureSessionStart() {
  try {
    const data = await chrome.storage.session.get("sessionStart");
    if (!data.sessionStart) {
      await chrome.storage.session.set({ sessionStart: Date.now() });
    }
  } catch {
    // Ignore if session storage unavailable
  }
}

chrome.runtime.onStartup.addListener(ensureSessionStart);
chrome.runtime.onInstalled.addListener(ensureSessionStart);
ensureSessionStart();

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message || !message.type) return;

  if (message.type === "MUSIC_STATE_UPDATE" || message.type === "YTM_STATE_UPDATE") {
    handleStateUpdate(message.payload, sender.tab ? sender.tab.id : null);
    return;
  }

  if (message.type === "MUSIC_CONTROL" || message.type === "YTM_CONTROL") {
    handleControlCommand(message.action).then(sendResponse);
    return true;
  }
});

async function handleStateUpdate(payload, tabId) {
  const data = await chrome.storage.local.get(STORAGE_KEY);
  const current = data[STORAGE_KEY];

  // If another music tab is actively playing, don't let an idle/paused tab overwrite it
  if (
    current &&
    current.tabId !== tabId &&
    current.isPlaying &&
    !payload.isPlaying &&
    Date.now() - (current.updatedAt || 0) < 5000
  ) {
    return;
  }

  const state = {
    ...payload,
    tabId,
    updatedAt: Date.now(),
  };
  await chrome.storage.local.set({ [STORAGE_KEY]: state });
}

chrome.tabs.onRemoved.addListener(async (closedTabId) => {
  const data = await chrome.storage.local.get(STORAGE_KEY);
  const current = data[STORAGE_KEY];
  if (current && current.tabId === closedTabId) {
    const tabs = await chrome.tabs.query({ url: MUSIC_URLS });
    if (tabs.length === 0) {
      await chrome.storage.local.remove(STORAGE_KEY);
    }
  }
});

async function handleControlCommand(action) {
  const data = await chrome.storage.local.get(STORAGE_KEY);
  let tabId = data[STORAGE_KEY]?.tabId;

  if (tabId) {
    try {
      await chrome.tabs.get(tabId);
    } catch {
      tabId = null;
    }
  }

  if (!tabId) {
    const tabs = await chrome.tabs.query({ url: MUSIC_URLS });
    tabId = tabs[0]?.id ?? null;
  }

  if (!tabId) {
    if (action === "FOCUS_OR_OPEN") {
      await chrome.tabs.create({ url: "https://music.youtube.com" });
      return { ok: true, opened: true };
    }
    return { ok: false, reason: "no_music_tab" };
  }

  if (action === "FOCUS_OR_OPEN") {
    const tab = await chrome.tabs.update(tabId, { active: true });
    if (tab?.windowId) {
      await chrome.windows.update(tab.windowId, { focused: true });
    }
    return { ok: true, focused: true };
  }

  try {
    await chrome.tabs.sendMessage(tabId, { type: "MUSIC_CONTROL", action });
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: err?.message || "send_failed" };
  }
}
