const STORAGE_KEY = "ytmState";

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message || !message.type) return;

  if (message.type === "YTM_STATE_UPDATE") {
    const tabId = sender.tab ? sender.tab.id : null;
    const state = {
      ...message.payload,
      tabId,
      updatedAt: Date.now(),
    };
    chrome.storage.local.set({ [STORAGE_KEY]: state });
    return;
  }

  if (message.type === "YTM_CONTROL") {
    handleControlCommand(message.action).then(sendResponse);
    return true;
  }
});

chrome.tabs.onRemoved.addListener(async (closedTabId) => {
  const data = await chrome.storage.local.get(STORAGE_KEY);
  const current = data[STORAGE_KEY];
  if (current && current.tabId === closedTabId) {
    // Check if another YouTube Music tab is still open
    const tabs = await chrome.tabs.query({ url: "https://music.youtube.com/*" });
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
    const tabs = await chrome.tabs.query({ url: "https://music.youtube.com/*" });
    tabId = tabs[0]?.id ?? null;
  }

  if (!tabId) {
    if (action === "FOCUS_OR_OPEN") {
      await chrome.tabs.create({ url: "https://music.youtube.com" });
      return { ok: true, opened: true };
    }
    return { ok: false, reason: "no_ytm_tab" };
  }

  if (action === "FOCUS_OR_OPEN") {
    const tab = await chrome.tabs.update(tabId, { active: true });
    if (tab?.windowId) {
      await chrome.windows.update(tab.windowId, { focused: true });
    }
    return { ok: true, focused: true };
  }

  try {
    await chrome.tabs.sendMessage(tabId, { type: "YTM_CONTROL", action });
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: err?.message || "send_failed" };
  }
}
