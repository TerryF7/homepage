(() => {
  const legacyKey = "homepage-theme";
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const root = document.documentElement;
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
  }

  applyTheme();

  system.addEventListener("change", () => {
    override = null;
    applyTheme();
  });

  window.addEventListener("pageshow", () => {
    if (override === null) applyTheme();
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest("[data-theme-switch]")) return;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    override = next === systemTheme() ? null : next;
    applyTheme();
  });
})();
