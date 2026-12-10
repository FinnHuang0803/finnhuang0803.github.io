// How I build: "← All AI work" acts as Back when the previous page is /ai/, so the visitor
// returns to the same place, without the circle (site-design-system.md §16.9). Otherwise the
// link opens /ai/ normally, at the top. How I build is not a card page, so transition.js
// gives it no circle in either direction.
(function () {
  "use strict";
  function previousIsAi() {
    try {
      if (window.navigation && navigation.entries && navigation.currentEntry) {
        var prev = navigation.entries()[navigation.currentEntry.index - 1];
        if (!prev || !prev.url) return false;
        var u = new URL(prev.url);
        return u.origin === location.origin && (u.pathname === "/ai/" || u.pathname === "/ai/index.html");
      }
      var ref = document.referrer ? new URL(document.referrer) : null;
      return !!(ref && ref.origin === location.origin && ref.pathname === "/ai/" && history.length > 1);
    } catch (e) { return false; }
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a.back-link");
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (previousIsAi()) { e.preventDefault(); history.back(); }
  });
})();
