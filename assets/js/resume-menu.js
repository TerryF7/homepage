(() => {
  const menu = document.querySelector(".resume-menu");
  const summary = menu.querySelector("summary");
  let openedByHover = false;
  let closeTimer;

  menu.addEventListener("pointerenter", (event) => {
    clearTimeout(closeTimer);
    if (event.pointerType !== "mouse") {
      openedByHover = false;
      return;
    }
    if (!menu.open) {
      menu.open = true;
      openedByHover = true;
    }
  });
  menu.addEventListener("pointerleave", (event) => {
    if (event.pointerType !== "mouse" || !menu.open) return;
    closeTimer = setTimeout(() => {
      if (!menu.querySelector(":focus-visible")) menu.open = false;
    }, 80);
  });
  summary.addEventListener("click", (event) => {
    clearTimeout(closeTimer);
    // A mouse click immediately following hover confirms the open menu.
    if (menu.open && openedByHover && event.detail > 0) event.preventDefault();
    openedByHover = false;
  });
  menu.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
  });
  document.addEventListener("click", (event) => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !menu.open) return;
    if (menu.contains(document.activeElement)) summary.focus();
    menu.open = false;
  });
})();
