// AI work (/ai/, site-design-system.md §16.2): the same cards as Home, from /content/ai.json,
// placed in two groups (Product, Internal tools); cards open /ai/<id>/ with the circle (§4.2).
import { initCards } from "./cards.js";

const works = document.querySelector("[data-ai-works]");
if (works) {
  const groups = {};
  works.querySelectorAll("[data-ai-group]").forEach(ul => { groups[ul.dataset.aiGroup] = ul; });
  initCards(works, {
    src: "/content/ai.json",
    prefix: "/ai/",
    mount: (p, li) => groups[p.group].appendChild(li),
  });
}
