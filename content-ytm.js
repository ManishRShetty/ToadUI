(() => {
  let lastSignature = "";
  let audioCtx = null;
  let analyser = null;
  let freqData = null;
  const hookedVideos = new WeakSet();
  let audioPort = null;

  function getAudioPort() {
    if (audioPort) return audioPort;
    try {
      audioPort = chrome.runtime.connect({ name: "ytm-audio" });
      audioPort.onDisconnect.addListener(() => {
        audioPort = null;
      });
    } catch {
      audioPort = null;
    }
    return audioPort;
  }

  function ensureAudioAnalyser() {
    const video = document.querySelector("video");
    if (!video) return false;

    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return false;
      audioCtx = new Ctx();
    }

    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }

    if (!hookedVideos.has(video)) {
      try {
        const source = audioCtx.createMediaElementSource(video);
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.72;
        source.connect(analyser);
        analyser.connect(audioCtx.destination);
        freqData = new Uint8Array(analyser.frequencyBinCount);
        hookedVideos.add(video);
      } catch (err) {
        // Fallback if video element cannot be hooked
        return false;
      }
    }

    return Boolean(analyser && freqData);
  }

  function sampleAudioFrame() {
    const video = document.querySelector("video");
    if (!video || video.paused || video.ended) return;
    if (!ensureAudioAnalyser()) return;

    analyser.getByteFrequencyData(freqData);

    // Compute bass (0-4), mid (5-20), treble (21-48)
    let bassSum = 0;
    for (let i = 0; i <= 4; i++) bassSum += freqData[i];
    const bass = bassSum / (5 * 255);

    let midSum = 0;
    for (let i = 5; i <= 20; i++) midSum += freqData[i];
    const mid = midSum / (16 * 255);

    let trebleSum = 0;
    for (let i = 21; i <= 48; i++) trebleSum += freqData[i];
    const treble = trebleSum / (28 * 255);

    // 8 logarithmic-ish spectrum bands for bar visualizer
    const bandRanges = [
      [0, 1],
      [2, 3],
      [4, 6],
      [7, 10],
      [11, 15],
      [16, 22],
      [23, 32],
      [33, 48],
    ];
    const bands = bandRanges.map(([start, end]) => {
      let sum = 0;
      for (let i = start; i <= end; i++) sum += freqData[i];
      return Number((sum / ((end - start + 1) * 255)).toFixed(3));
    });

    const energy = bass * 0.6 + mid * 0.3 + treble * 0.1;
    if (energy <= 0.001) return;

    const port = getAudioPort();
    if (port) {
      try {
        port.postMessage({
          type: "AUDIO_FRAME",
          payload: {
            bass: Number(bass.toFixed(3)),
            mid: Number(mid.toFixed(3)),
            treble: Number(treble.toFixed(3)),
            energy: Number(energy.toFixed(3)),
            bands,
          },
        });
      } catch {
        audioPort = null;
      }
    }
  }

  function upgradeArtworkUrl(url) {
    if (!url) return "";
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
  setInterval(sampleAudioFrame, 33);
  publishState(true);
})();
