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
    root.dataset.theme = override || systemTheme();
    colorScheme.content = override || "light dark";
    // The first matching theme-color controls the browser toolbar.
    darkThemeColor.media = root.dataset.theme === "dark" ? "all" : "not all";
  }

  applyTheme();

  system.addEventListener("change", () => {
    override = null;
    applyTheme();
  });

  window.addEventListener("pageshow", () => {
    if (override === null) applyTheme();
  });

  themeSwitch.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    override = next === systemTheme() ? null : next;
    applyTheme();
  });
})();
