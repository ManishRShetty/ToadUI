(() => {
  let lastSignature = "";

  function detectService() {
    const host = location.hostname;
    if (host.includes("music.youtube.com")) return "ytm";
    if (host.includes("open.spotify.com")) return "spotify";
    if (host.includes("music.apple.com")) return "apple";
    if (host.includes("music.amazon.")) return "amazon";
    if (host.includes("soundcloud.com")) return "soundcloud";
    return "unknown";
  }

  const SERVICE_NAMES = {
    ytm: "YouTube Music",
    spotify: "Spotify",
    apple: "Apple Music",
    amazon: "Amazon Music",
    soundcloud: "SoundCloud",
  };

  function upgradeArtworkUrl(url, service) {
    if (!url) return "";
    if (service === "ytm" && (url.includes("googleusercontent.com") || url.includes("ggpht.com"))) {
      return url
        .replace(/=w\d+-h\d+[^&?]*/g, "=w800-h800-l90-rj")
        .replace(/=s\d+[^&?]*/g, "=s800");
    }
    if (service === "apple") {
      return url.replace(/\d+x\d+bb\./g, "800x800bb.");
    }
    if (service === "soundcloud") {
      return url.replace(/-t\d+x\d+\./g, "-t500x500.");
    }
    return url;
  }

  function queryDeep(selectors, root = document) {
    for (const sel of selectors) {
      const el = root.querySelector(sel);
      if (el) return el;
    }
    const all = root.querySelectorAll("*");
    for (const node of all) {
      if (node.shadowRoot) {
        const found = queryDeep(selectors, node.shadowRoot);
        if (found) return found;
      }
    }
    return null;
  }

  function queryFirst(selectors) {
    return queryDeep(selectors, document);
  }

  function extractDomFallback(service) {
    if (service === "ytm") {
      const bar = document.querySelector("ytmusic-player-bar");
      const title = bar?.querySelector(".title")?.textContent?.trim() || "";
      const rawByline = bar?.querySelector(".byline")?.textContent?.replace(/\s+/g, " ").trim() || "";
      const artist = rawByline.split("•")[0]?.trim() || rawByline;
      const img =
        bar?.querySelector(".thumbnail-image-wrapper img#img")?.src ||
        bar?.querySelector("img#img.yt-img-shadow")?.src ||
        "";
      return { title, artist, artwork: img };
    }

    if (service === "spotify") {
      const title = queryFirst([
        '[data-testid="context-item-info-title"] a',
        '[data-testid="context-item-link"]',
      ])?.textContent?.trim() || "";
      const artist = queryFirst([
        '[data-testid="context-item-info-subtitles"]',
        '[data-testid="context-item-info-artist"]',
      ])?.textContent?.trim() || "";
      const artwork = queryFirst(['[data-testid="cover-art-image"]'])?.src || "";
      return { title, artist, artwork };
    }

    if (service === "apple") {
      const title = queryFirst([
        ".web-chrome-playback-lcd__song-name-scroll-inner",
        ".web-chrome-playback-lcd__song-name",
      ])?.textContent?.trim() || "";
      const rawSub = queryFirst([
        ".web-chrome-playback-lcd__sub-copy-scroll-inner",
        ".web-chrome-playback-lcd__sub-copy",
      ])?.textContent?.trim() || "";
      const artist = rawSub.split("—")[0]?.trim() || rawSub;
      const artwork = queryFirst([".web-chrome-playback-lcd__artwork img", "amp-chrome-player img"])?.src || "";
      return { title, artist, artwork };
    }

    if (service === "amazon") {
      const title = queryFirst(["#transport music-horizontal-item"])?.getAttribute("primary-text") || "";
      const artist = queryFirst(["#transport music-horizontal-item"])?.getAttribute("secondary-text") || "";
      const artwork = queryFirst(["#transport music-horizontal-item"])?.getAttribute("image-src") || "";
      return { title, artist, artwork };
    }

    if (service === "soundcloud") {
      const title = document.querySelector(".playbackSoundBadge__titleLink")?.textContent?.trim() || "";
      const artist = document.querySelector(".playbackSoundBadge__lightLink")?.textContent?.trim() || "";
      const bg = document.querySelector(".playbackSoundBadge__avatar .sc-artwork")?.style?.backgroundImage || "";
      const match = bg.match(/url\(["']?([^"')]+)["']?\)/);
      return { title, artist, artwork: match ? match[1] : "" };
    }

    return { title: "", artist: "", artwork: "" };
  }

  function detectPlayingState(service) {
    const media = document.querySelector("video, audio");
    if (media && !Number.isNaN(media.duration) && media.duration > 0) {
      return !media.paused && !media.ended;
    }

    if (navigator.mediaSession?.playbackState === "playing") return true;
    if (navigator.mediaSession?.playbackState === "paused") return false;

    if (service === "spotify") {
      const btn = document.querySelector('[data-testid="control-button-playpause"]');
      const label = btn?.getAttribute("aria-label") || "";
      return /pause/i.test(label);
    }
    if (service === "soundcloud") {
      return Boolean(document.querySelector(".playControl.playing"));
    }
    return false;
  }

  function extractTrackState() {
    const service = detectService();
    const mediaMeta = navigator.mediaSession?.metadata;
    const dom = extractDomFallback(service);

    const title = (mediaMeta?.title || dom.title || "").trim();
    const artist = (mediaMeta?.artist || dom.artist || "").trim();

    let artwork = "";
    if (mediaMeta?.artwork?.length) {
      const sorted = [...mediaMeta.artwork].sort((a, b) => {
        const aw = parseInt((a.sizes || "0").split("x")[0], 10) || 0;
        const bw = parseInt((b.sizes || "0").split("x")[0], 10) || 0;
        return bw - aw;
      });
      artwork = sorted[0]?.src || "";
    }
    if (!artwork) artwork = dom.artwork;
    artwork = upgradeArtworkUrl(artwork, service);

    const media = document.querySelector("video, audio");
    const isPlaying = detectPlayingState(service);
    const currentTime = media && Number.isFinite(media.currentTime) ? media.currentTime : 0;
    const duration = media && Number.isFinite(media.duration) ? media.duration : 0;

    return {
      hasTrack: Boolean(title),
      service: SERVICE_NAMES[service] || "Music",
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
      service: state.service,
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
        type: "MUSIC_STATE_UPDATE",
        payload: state,
      });
    } catch {
      // Extension context may be invalidated after reload
    }
  }

  function clickControl(service, action) {
    const controlMap = {
      ytm: {
        PLAY_PAUSE: [
          "ytmusic-player-bar #play-pause-button button",
          "ytmusic-player-bar #play-pause-button",
          "ytmusic-player-bar .play-pause-button button",
          "ytmusic-player-bar .play-pause-button",
        ],
        NEXT: [
          "ytmusic-player-bar .next-button button",
          "ytmusic-player-bar .next-button",
        ],
        PREV: [
          "ytmusic-player-bar .previous-button button",
          "ytmusic-player-bar .previous-button",
        ],
      },
      spotify: {
        PLAY_PAUSE: ['[data-testid="control-button-playpause"]'],
        NEXT: ['[data-testid="control-button-skip-forward"]'],
        PREV: ['[data-testid="control-button-skip-back"]'],
      },
      apple: {
        PLAY_PAUSE: [".web-chrome-playback-controls__playback-btn", ".playback-play__play", ".playback-play__pause"],
        NEXT: [".web-chrome-playback-controls__next-btn", ".playback-controls__next"],
        PREV: [".web-chrome-playback-controls__previous-btn", ".playback-controls__previous"],
      },
      amazon: {
        PLAY_PAUSE: ['#transport [aria-label*="Pause"]', '#transport [aria-label*="Play"]', '[data-testid="playButton"]'],
        NEXT: ['#transport [aria-label*="Next"]', '[data-testid="nextButton"]'],
        PREV: ['#transport [aria-label*="Previous"]', '[data-testid="previousButton"]'],
      },
      soundcloud: {
        PLAY_PAUSE: [".playControl"],
        NEXT: [".skipControl__next"],
        PREV: [".skipControl__previous"],
      },
    };

    const selectors = controlMap[service]?.[action] || [];
    const btn = queryFirst(selectors);
    const media = document.querySelector("video, audio");
    const wasPaused = media ? media.paused : null;

    if (btn) {
      btn.click();
    }

    if (action === "PLAY_PAUSE" && media && wasPaused !== null) {
      setTimeout(() => {
        if (media.paused === wasPaused) {
          if (media.paused) media.play().catch(() => {});
          else media.pause();
        }
      }, 80);
    }
  }

  chrome.runtime.onMessage.addListener((message) => {
    if (!message || (message.type !== "MUSIC_CONTROL" && message.type !== "YTM_CONTROL")) return;
    const service = detectService();
    clickControl(service, message.action);
    setTimeout(() => publishState(true), 250);
  });

  const observer = new MutationObserver(() => publishState(false));
  if (document.body) {
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["src", "title", "aria-label", "class"],
    });
  }

  setInterval(() => publishState(false), 1500);
  publishState(true);
})();
