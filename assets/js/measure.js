// Google Analytics 4 (site-design-system.md §14a). Loaded by site.js with a dynamic import,
// so if anything blocks this file or Google's script, the rest of the site is unaffected.
//
// - Never touches the page while the browser prerenders it (card hover, §4.2): nothing runs
//   until the visitor actually opens the page.
// - Loads only after the page entrance has landed and the browser is idle, so it never
//   competes with the entrance or the page transitions.

const ID = "G-GPLGDX28MP";
const KEY = "ga";
const SETTLE_MS = 1000;            // the entrance lands within about 0.8s (§3, §5.1)

function enabled() {
  const q = new URLSearchParams(location.search).get(KEY);
  try {
    if (q === "off") localStorage.setItem(KEY, "off");
    else if (q === "on") localStorage.removeItem(KEY);
    return localStorage.getItem(KEY) !== "off";
  } catch (e) {
    return q !== "off";
  }
}

// The address as reported, without our own query parameter.
function pageLocation() {
  const u = new URL(location.href);
  u.searchParams.delete(KEY);
  return u.href;
}

function boot() {
  const w = window;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () { w.dataLayer.push(arguments); };
  w.gtag("js", new Date());
  w.gtag("config", ID, { page_location: pageLocation() });
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
  document.head.appendChild(s);
  // A page restored by the Back button (kept in memory by the browser) is a new view too.
  addEventListener("pageshow", e => {
    if (e.persisted) w.gtag("event", "page_view", { page_location: pageLocation(), page_title: document.title });
  });
}

const idle = fn => ("requestIdleCallback" in window)
  ? requestIdleCallback(fn, { timeout: 3000 })
  : setTimeout(fn, 200);

// Content a page builds late (the Lab's first row of cards) may still be entering: wait for every
// running animation that has an end, at most 3s.
function animationsDone() {
  const running = document.getAnimations ? document.getAnimations().filter(a =>
    a.playState === "running" && a.effect && isFinite(a.effect.getComputedTiming().endTime)) : [];
  return Promise.race([
    Promise.all(running.map(a => a.finished.catch(() => {}))),
    new Promise(r => setTimeout(r, 3000)),
  ]);
}

function schedule() {
  if (location.hostname !== "finnhuang0803.github.io") return;   // live site only
  if (!enabled()) return;
  const go = () => setTimeout(() => animationsDone().then(() => idle(boot)), SETTLE_MS);
  if (document.readyState === "complete") go();
  else addEventListener("load", go, { once: true });
}

if (document.prerendering) document.addEventListener("prerenderingchange", schedule, { once: true });
else schedule();
