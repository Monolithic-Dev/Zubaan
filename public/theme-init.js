try {
  const saved = localStorage.getItem("zubaan-theme");
  const theme =
    saved === "light" || saved === "dark"
      ? saved
      : window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  const fontScale = localStorage.getItem("zubaan-font-scale-v1");
  document.documentElement.dataset.fontScale =
    fontScale === "large" || fontScale === "largest" ? fontScale : "standard";
  const motion = localStorage.getItem("zubaan-motion-v1");
  document.documentElement.dataset.motion =
    motion === "reduce" ||
    (motion !== "full" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      ? "reduce"
      : "full";
} catch {
  document.documentElement.dataset.theme = "light";
}
