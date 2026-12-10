// SpeakUp case page: chapter jumps (site-design-system.md §16.5, §16.9).
// A click scrolls smoothly to the chapter; the heading stops clear of the fixed nav through
// scroll-padding-top (site.css) and scroll-margin-top (ai-case.css). Reduced motion jumps at once.
// Focus moves to the heading so keyboard and screen reader users continue from there.
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

document.querySelectorAll(".ai-jump").forEach(link => {
  link.addEventListener("click", e => {
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: reduceMotion.matches ? "instant" : "smooth", block: "start" });
    target.focus({ preventScroll: true });
    history.replaceState(history.state, "", link.hash);
  });
});
