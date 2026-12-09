/**
 * Shared Service Worker registration and one-click live update manager
 * for Empty Bowl pages.
 */
(function initEmptyBowlUpdater() {
  "use strict";

  const chip = document.getElementById("versionChip");
  const banner = document.getElementById("updateBanner");
  const btnReload = document.getElementById("btnReloadUpdate");
  const btnDismiss = document.getElementById("btnDismissUpdate");
  if (!chip) return;

  const currentVersion =
    (typeof APP !== "undefined" && APP && APP.version) ||
    chip.dataset.version ||
    chip.textContent.replace(/[^a-z0-9-]/gi, " ").trim().split(/\s+/)[0] ||
    "f00000-092";

  const FLAG_UPDATED = "emptybowl_updated_notice";
  const allowSw =
    "serviceWorker" in navigator &&
    (location.protocol === "https:" ||
      (location.protocol === "http:" &&
        (!["localhost", "127.0.0.1"].includes(location.hostname) ||
          location.search.includes("sw=1"))));

  let currentReg = null;
  let isUpdating = false;
  let resetTimer = null;

  function setChipTemp(label, ms) {
    if (resetTimer) clearTimeout(resetTimer);
    chip.textContent = label;
    if (ms > 0) {
      resetTimer = setTimeout(() => {
        chip.textContent = currentVersion + " ↻";
      }, ms);
    }
  }

  function hideBanner() {
    if (banner) banner.hidden = true;
  }

  function showBanner() {
    if (banner && !isUpdating) banner.hidden = false;
  }

  function clearSiteCaches() {
    if (!("caches" in window)) return Promise.resolve();
    return caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(k => k.startsWith("emptybowl-"))
          .map(k => caches.delete(k))
      )
    );
  }

  function applyUpdateAndReload(reg) {
    if (isUpdating) return;
    isUpdating = true;
    hideBanner();
    chip.disabled = true;
    setChipTemp("Updating…", 0);

    try {
      sessionStorage.setItem(FLAG_UPDATED, "1");
    } catch (_) {}

    const waitingWorker = reg && reg.waiting;
    if (waitingWorker) {
      let reloaded = false;
      const doReload = () => {
        if (reloaded) return;
        reloaded = true;
        window.location.reload();
      };
      navigator.serviceWorker.addEventListener("controllerchange", doReload, { once: true });
      waitingWorker.postMessage({ type: "SKIP_WAITING" });
      setTimeout(doReload, 1500);
      return;
    }

    clearSiteCaches().finally(() => {
      window.location.reload();
    });
  }

  function waitForInstall(worker, timeoutMs) {
    return new Promise(resolve => {
      if (!worker || worker.state === "installed" || worker.state === "activated") {
        resolve(worker && worker.state === "installed");
        return;
      }
      const timer = setTimeout(() => resolve(false), timeoutMs);
      worker.addEventListener("statechange", () => {
        if (worker.state === "installed") {
          clearTimeout(timer);
          resolve(true);
        } else if (worker.state === "redundant") {
          clearTimeout(timer);
          resolve(false);
        }
      });
    });
  }

  async function serverHasNewerBuild() {
    if (location.protocol === "file:") return false;
    try {
      const targetUrl = location.href.split("#")[0];
      const res = await fetch(targetUrl, { cache: "reload" });
      if (!res.ok) return false;
      const html = await res.text();
      const match = html.match(/f00000-\d{3,}/);
      return Boolean(match && match[0] !== currentVersion);
    } catch (_) {
      return false;
    }
  }

  // Show post-reload confirmation once and ensure banner stays dismissed.
  hideBanner();
  chip.title = "Click to check for and install the latest version";
  let justUpdated = false;
  try {
    justUpdated = sessionStorage.getItem(FLAG_UPDATED) === "1";
    if (justUpdated) sessionStorage.removeItem(FLAG_UPDATED);
  } catch (_) {}

  if (justUpdated) {
    setChipTemp(currentVersion + " ✓ Updated", 3000);
  } else {
    chip.textContent = currentVersion + " ↻";
  }

  if (btnReload) {
    btnReload.onclick = () => applyUpdateAndReload(currentReg);
  }

  if (btnDismiss) {
    btnDismiss.onclick = () => hideBanner();
  }

  if (allowSw) {
    navigator.serviceWorker
      .register("sw.js", { updateViaCache: "none" })
      .then(reg => {
        currentReg = reg;
        if (reg.waiting && navigator.serviceWorker.controller) {
          showBanner();
        }
        reg.addEventListener("updatefound", () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener("statechange", () => {
            if (nw.state === "installed" && navigator.serviceWorker.controller) {
              showBanner();
            }
          });
        });
      })
      .catch(() => {});
  }

  chip.onclick = async () => {
    if (isUpdating) return;
    chip.disabled = true;
    setChipTemp("Checking…", 0);

    try {
      if (!allowSw) {
        if (await serverHasNewerBuild()) {
          applyUpdateAndReload(null);
          return;
        }
        hideBanner();
        setChipTemp(
          currentVersion + (location.protocol === "file:" ? " (local)" : " ✓ Latest"),
          2200
        );
        return;
      }

      const reg = currentReg || (await navigator.serviceWorker.getRegistration());
      currentReg = reg || null;

      if (reg) {
        await reg.update();
        if (reg.installing) {
          await waitForInstall(reg.installing, 4500);
        }
        if (reg.waiting) {
          applyUpdateAndReload(reg);
          return;
        }
      }

      if (await serverHasNewerBuild()) {
        applyUpdateAndReload(reg);
        return;
      }

      hideBanner();
      setChipTemp(currentVersion + " ✓ Latest", 2500);
    } catch (_) {
      setChipTemp(currentVersion + " (offline)", 2200);
    } finally {
      if (!isUpdating) chip.disabled = false;
    }
  };
})();
