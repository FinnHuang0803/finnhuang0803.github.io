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
  // Scroll hint: mark each table box that is wider than the screen allows, and whether it has
  // been scrolled to its end (ai-howto.css draws the fade). This file loads in <head>, so it
  // waits until the tables are parsed.
  function initHints() { document.querySelectorAll(".howto-scroll").forEach(function (outer) {
    var box = outer.querySelector(".ai-table-wrap");
    if (!box) return;
    function update() {
      var over = box.scrollWidth > box.clientWidth + 1;
      outer.classList.toggle("is-scrollable", over);
      outer.classList.toggle("is-end", !over || box.scrollLeft + box.clientWidth >= box.scrollWidth - 1);
      var hint = outer.previousElementSibling;
      if (hint && hint.classList.contains("howto-scroll__hint")) hint.classList.toggle("is-on", over);
    }
    box.addEventListener("scroll", update, { passive: true });
    if (window.ResizeObserver) new ResizeObserver(update).observe(box); else window.addEventListener("resize", update);
    update();
  }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initHints); else initHints();
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a.back-link");
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (previousIsAi()) { e.preventDefault(); history.back(); }
  });
})();
