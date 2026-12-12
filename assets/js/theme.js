(() => {
  const storageKey = "homepage-theme";
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const root = document.documentElement;
  const colorScheme = document.querySelector('meta[name="color-scheme"]');
  const darkThemeColor = document.querySelector('meta[name="theme-color"][media]');
  let themeSwitch;
  let override = null;

  function restoreTheme() {
    try {
      const saved = sessionStorage.getItem(storageKey);
      override = saved === "light" || saved === "dark" ? saved : null;
    } catch {
      // Keep the in-memory choice when storage is blocked.
    }
    applyTheme();
  }

  function setTheme(theme) {
    override = theme === systemTheme() ? null : theme;
    try {
      if (override) sessionStorage.setItem(storageKey, override);
      else sessionStorage.removeItem(storageKey);
    } catch {
      // The switch still works without storage.
    }
    applyTheme();
  }

  function systemTheme() {
    return system.matches ? "dark" : "light";
  }

  function applyTheme() {
    const theme = override || systemTheme();
    root.dataset.theme = theme;
    if (colorScheme) colorScheme.content = override || "light dark";
    // The first matching theme-color controls the browser toolbar.
    if (darkThemeColor) darkThemeColor.media = theme === "dark" ? "all" : "not all";
    if (themeSwitch) {
      const label = theme === "dark"
        ? themeSwitch.dataset.labelLight
        : themeSwitch.dataset.labelDark;
      if (label) {
        themeSwitch.setAttribute("aria-label", label);
        themeSwitch.setAttribute("title", label);
      }
    }
  }

  // Apply the tab's choice before the stylesheet loads to avoid a flash.
  restoreTheme();
  system.addEventListener("change", () => setTheme(null));
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) restoreTheme();
  });

  // Bind as soon as the parser reaches the button, even if later scripts stall.
  const headerObserver = new MutationObserver(() => {
    themeSwitch = document.querySelector("[data-theme-switch]");
    if (!themeSwitch) return;
    headerObserver.disconnect();

    applyTheme();
    themeSwitch.addEventListener("click", () => {
      setTheme(root.dataset.theme === "light" ? "dark" : "light");
    });
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        root.dataset.themeReady = "true";
      });
    });
  });
  headerObserver.observe(root, { childList: true, subtree: true });
})();
