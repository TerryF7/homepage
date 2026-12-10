(() => {
  const legacyKey = "homepage-theme";
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const root = document.documentElement;
  const colorScheme = document.querySelector('meta[name="color-scheme"]');
  const darkThemeColor = document.querySelector('meta[name="theme-color"][media]');
  const themeSwitch = document.querySelector("[data-theme-switch]");
  let override = null;

  try {
    localStorage.removeItem(legacyKey);
  } catch {
    // Ignore when browser storage is unavailable.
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

  applyTheme();

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      root.dataset.themeReady = "true";
    });
  });

  system.addEventListener("change", () => {
    override = null;
    applyTheme();
  });

  window.addEventListener("pageshow", () => {
    if (override === null) applyTheme();
  });

  if (themeSwitch) {
    themeSwitch.addEventListener("click", () => {
      const next = root.dataset.theme === "light" ? "dark" : "light";
      override = next === systemTheme() ? null : next;
      applyTheme();
    });
  }
})();
