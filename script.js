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

configureDownloads();
setupReveals();
