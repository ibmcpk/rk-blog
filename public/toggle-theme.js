// Runs before the page paints, so the right theme is in place from the start.
(function () {
  var root = document.documentElement;
  var stored = null;

  try {
    stored = localStorage.getItem("theme");
  } catch (e) {
    // Storage can be unavailable (private mode, sandboxed frame).
  }

  var theme =
    stored === "dark" || stored === "light"
      ? stored
      : window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";

  root.setAttribute("data-theme", theme);
})();
