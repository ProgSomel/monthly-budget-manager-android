// Injected into every page of the app bundle by build-web.mjs (Android only;
// the website never loads this). Tells the native AppTheme plugin whenever
// the web UI switches between light and dark, so the status and navigation
// bars match.
(function () {
  var cap = window.Capacitor;
  if (!cap) return;
  var last = null;
  function report() {
    var dark = document.documentElement.classList.contains("dark");
    if (dark === last) return;
    last = dark;
    try {
      if (cap.nativePromise) cap.nativePromise("AppTheme", "set", { dark: dark }).catch(function () {});
      else if (cap.Plugins && cap.Plugins.AppTheme) cap.Plugins.AppTheme.set({ dark: dark });
    } catch (e) { /* native side missing: harmless */ }
  }
  report();
  new MutationObserver(report).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
})();
