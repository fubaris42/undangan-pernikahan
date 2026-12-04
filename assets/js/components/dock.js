/* Bottom dock navigation rendered from config. */
import { $, $$, esc } from "../core/utils.js";
import { icon } from "../core/dom.js";
import { WEDDING } from "../config/wedding.js";

export function renderDock() {
  const dock = $("#dock");
  if (!dock) return;
  dock.innerHTML = WEDDING.nav
    .map(
      (item) => `
    <a class="dock__link" href="#/${esc(item.id)}" data-section="${esc(item.id)}">
      ${icon(item.icon)}
      <span>${esc(item.label)}</span>
    </a>`,
    )
    .join("");
}

export function setActiveDock(id) {
  $$(".dock__link").forEach((link) => {
    const active = link.dataset.section === id;
    link.classList.toggle("is-active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
