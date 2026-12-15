(() => {
  let lastSignature = "";

  function upgradeArtworkUrl(url) {
    if (!url) return "";
    // Upgrade Google/YouTube Music thumbnail dimensions for crisp blurred backgrounds
    if (url.includes("googleusercontent.com") || url.includes("ggpht.com")) {
      return url
        .replace(/=w\d+-h\d+[^&?]*/g, "=w800-h800-l90-rj")
        .replace(/=s\d+[^&?]*/g, "=s800");
    }
    return url;
  }

  function extractTrackState() {
    const playerBar = document.querySelector("ytmusic-player-bar");
    const mediaMeta = navigator.mediaSession?.metadata;

    const titleEl = playerBar?.querySelector(".title");
    const bylineEl = playerBar?.querySelector(".byline");
    const imgEl =
      playerBar?.querySelector(".thumbnail-image-wrapper img#img") ||
      playerBar?.querySelector("img#img.yt-img-shadow") ||
      playerBar?.querySelector("img.image");

    const title = (mediaMeta?.title || titleEl?.textContent || "").trim();

    let artist = (mediaMeta?.artist || "").trim();
    if (!artist && bylineEl) {
      // Byline often looks like "Artist • Album • Year"
      const rawByline = bylineEl.textContent.replace(/\s+/g, " ").trim();
      artist = rawByline.split("•")[0]?.trim() || rawByline;
    }

    let artwork = "";
    if (mediaMeta?.artwork?.length) {
      const sorted = [...mediaMeta.artwork].sort((a, b) => {
        const aw = parseInt((a.sizes || "0").split("x")[0], 10) || 0;
        const bw = parseInt((b.sizes || "0").split("x")[0], 10) || 0;
        return bw - aw;
      });
      artwork = sorted[0]?.src || "";
    }
    if (!artwork && imgEl?.src) {
      artwork = imgEl.src;
    }
    artwork = upgradeArtworkUrl(artwork);

    const video = document.querySelector("video");
    const isPlaying = video
      ? !video.paused && !video.ended
      : navigator.mediaSession?.playbackState === "playing";

    const currentTime = video && Number.isFinite(video.currentTime) ? video.currentTime : 0;
    const duration = video && Number.isFinite(video.duration) ? video.duration : 0;

    return {
      hasTrack: Boolean(title),
      title,
      artist,
      artwork,
      isPlaying,
      currentTime,
      duration,
    };
  }

  function publishState(force = false) {
    const state = extractTrackState();
    const signature = JSON.stringify({
      hasTrack: state.hasTrack,
      title: state.title,
      artist: state.artist,
      artwork: state.artwork,
      isPlaying: state.isPlaying,
      sec: Math.floor(state.currentTime / 2),
      dur: Math.floor(state.duration),
    });

    if (!force && signature === lastSignature) return;
    lastSignature = signature;

    try {
      chrome.runtime.sendMessage({
        type: "YTM_STATE_UPDATE",
        payload: state,
      });
    } catch {
      // Extension context may be invalidated after reload
    }
  }

  chrome.runtime.onMessage.addListener((message) => {
    if (!message || message.type !== "YTM_CONTROL") return;

    const playerBar = document.querySelector("ytmusic-player-bar");
    if (!playerBar) return;

    if (message.action === "PLAY_PAUSE") {
      const btn = playerBar.querySelector("#play-pause-button, .play-pause-button");
      btn?.click();
    } else if (message.action === "NEXT") {
      const btn = playerBar.querySelector(".next-button");
      btn?.click();
    } else if (message.action === "PREV") {
      const btn = playerBar.querySelector(".previous-button");
      btn?.click();
    }

    setTimeout(() => publishState(true), 250);
  });

  const observer = new MutationObserver(() => publishState(false));
  const target = document.querySelector("ytmusic-player-bar") || document.body;
  if (target) {
    observer.observe(target, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["src", "title", "aria-label"],
    });
  }

  setInterval(() => publishState(false), 1500);
  publishState(true);
})();
