"use strict";

const WINDOWS_DOWNLOAD_URL =
  "https://github.com/XIMMYzwsss/VexoraSpotifyPC/releases/latest/download/public.zip";

const downloadLinks = document.querySelectorAll("[data-download-link]");
const downloadStatuses = document.querySelectorAll("[data-download-status]");

function configureDownloads() {
  const url = WINDOWS_DOWNLOAD_URL.trim();
  const isValidUrl = /^https?:\/\//i.test(url);

  downloadLinks.forEach((link) => {
    if (isValidUrl) {
      link.href = url;
      link.classList.remove("is-disabled");
      link.removeAttribute("aria-disabled");
      link.removeAttribute("tabindex");
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.href = "#download";
      link.classList.add("is-disabled");
      link.setAttribute("aria-disabled", "true");
      link.tabIndex = -1;
      link.addEventListener("click", (event) => event.preventDefault());
    }
  });

  if (isValidUrl) {
    downloadStatuses.forEach((status) => {
      status.textContent = "Downloads the latest Vexora Windows ZIP release.";
    });
  }
}

function setupReveals() {
  const revealItems = document.querySelectorAll("[data-reveal]");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  document.documentElement.classList.add("motion-ready");
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
}

function setupScreenshotGallery() {
  const mainImage = document.querySelector("#app-screenshot");
  const caption = document.querySelector("#app-screenshot-caption");
  const frame = mainImage?.closest(".app-frame__window");
  const buttons = document.querySelectorAll("[data-screenshot]");
  if (!mainImage || !caption || !frame || buttons.length === 0) return;

  const fitScreenshot = () => {
    if (!mainImage.naturalWidth || !mainImage.naturalHeight) return;
    frame.style.aspectRatio = `${mainImage.naturalWidth} / ${mainImage.naturalHeight}`;
    frame.classList.toggle("is-compact", mainImage.naturalWidth < mainImage.naturalHeight);
  };
  mainImage.addEventListener("load", fitScreenshot);
  fitScreenshot();

  buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
      mainImage.src = button.dataset.screenshot;
      mainImage.alt = button.dataset.alt || "Vexora for Windows screenshot.";
      fitScreenshot();
      buttons.forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
      });
      caption.textContent = `Screenshot ${index + 1} of ${buttons.length} — Vexora for Windows.`;
    });
  });
}

function setupBackgroundMusic() {
  const toggle = document.querySelector("#audio-toggle");
  const label = document.querySelector("#audio-toggle-label");
  const status = document.querySelector("#audio-status");
  if (!toggle || !label || !status) return;

  const preferenceKey = "vexora-site-music-muted";
  let isMuted = false;
  let preferenceWarning = "";
  try {
    isMuted = window.localStorage.getItem(preferenceKey) === "true";
  } catch (error) {
    preferenceWarning = `Mute preference could not be loaded: ${error.message || error}`;
  }

  const setStatus = (message) => {
    status.textContent = preferenceWarning ? `${message} ${preferenceWarning}` : message;
  };

  let isPlaying = false;
  const music = new Audio("audio/vexora-ambient.mp3");
  music.loop = true;
  music.preload = "none";
  music.volume = 0.3;

  const updateToggle = () => {
    const labelText = isPlaying ? "MUTE MUSIC" : "PLAY MUSIC";
    const accessibleLabel = isPlaying ? "Mute background music" : "Play background music";
    toggle.dataset.playing = String(isPlaying);
    toggle.setAttribute("aria-pressed", String(isPlaying));
    toggle.setAttribute("aria-label", accessibleLabel);
    toggle.title = accessibleLabel;
    label.textContent = labelText;
  };

  const saveMutePreference = () => {
    try {
      window.localStorage.setItem(preferenceKey, String(isMuted));
    } catch (error) {
      preferenceWarning = `Mute preference could not be saved: ${error.message || error}`;
    }
  };

  const startMusic = async (autoplayAttempt = false) => {
    if (isPlaying || isMuted) return;
    try {
      await music.play();
    } catch (error) {
      const autoplayBlocked = autoplayAttempt && error.name === "NotAllowedError";
      setStatus(autoplayBlocked
        ? "Autoplay is blocked. Music can start after your first interaction."
        : `Background music could not start: ${error.message || error}`);
      return;
    }

    setStatus("Background music is playing at 30 percent volume.");
  };

  const muteMusic = () => {
    isMuted = true;
    saveMutePreference();
    music.pause();
    setStatus("Background music muted.");
  };

  toggle.addEventListener("click", () => {
    if (isPlaying) muteMusic();
    else {
      isMuted = false;
      saveMutePreference();
      void startMusic();
    }
  });

  music.addEventListener("play", () => {
    isPlaying = true;
    updateToggle();
  });
  music.addEventListener("pause", () => {
    isPlaying = false;
    updateToggle();
  });
  music.addEventListener("error", () => {
    const errorCode = music.error ? music.error.code : 0;
    const errorMessage = errorCode === 2
      ? "network error"
      : errorCode === 3
        ? "audio could not be decoded"
        : errorCode === 4
          ? "audio format is unsupported"
          : "audio could not be loaded";
    isPlaying = false;
    setStatus(`Background music failed to load: ${errorMessage}.`);
    updateToggle();
  });

  const startAfterFirstInteraction = (event) => {
    if (isMuted || isPlaying || toggle.contains(event.target)) return;
    void startMusic();
  };
  document.addEventListener("pointerdown", startAfterFirstInteraction, { once: true });
  document.addEventListener("keydown", startAfterFirstInteraction, { once: true });
  updateToggle();
  if (isMuted) setStatus("Background music muted based on your saved preference.");
  else void startMusic(true);
}

configureDownloads();
setupReveals();
setupScreenshotGallery();
setupBackgroundMusic();
