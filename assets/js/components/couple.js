/* Chapter 03 — couple profile cards with concentric frames. */
import { esc } from "../core/utils.js";
import { icon } from "../core/dom.js";
import { WEDDING } from "../config/wedding.js";
import { chapterShell } from "./chapter.js";
import { ornament } from "./ornament.js";

function person(key) {
  const p = WEDDING.couple[key];
  const role = key === "groom" ? "Putra dari" : "Putri dari";
  return `
    <article class="person reveal">
      <div class="person__media">
        <img src="${esc(p.photo)}" alt="${esc(p.photoAlt)}" width="900" height="1200" loading="lazy" decoding="async">
      </div>
      <h3 class="display person__name">${esc(p.full)}</h3>
      <span class="person__role">${role}</span>
      <p class="person__parents">${esc(p.parents)}</p>
      <a class="text-link person__link" href="${esc(p.instagram)}" target="_blank" rel="noopener noreferrer">
        ${icon("instagram")}
        <span class="sr-only">Instagram </span>
        <span>${esc(p.instagramHandle)}</span>
      </a>
    </article>`;
}

export function renderCouple() {
  return chapterShell(
    "mempelai",
    `
    ${ornament("flower", { className: "mempelai__ornament ornament--spin", delay: 420, opacity: 0.3 })}
    <div class="couple__grid">
      ${person("groom")}
      <div class="couple__amp" aria-hidden="true">&amp;</div>
      ${person("bride")}
    </div>
  `,
  );
}
