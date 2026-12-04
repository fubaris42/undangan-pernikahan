/* Chapter 02 — sacred verse with oversized outlined mark. */
import { esc } from "../core/utils.js";
import { WEDDING } from "../config/wedding.js";
import { chapterShell } from "./chapter.js";
import { ornament } from "./ornament.js";

export function renderVerse() {
  const { verse } = WEDDING;
  return chapterShell(
    "verse",
    `
    <span class="mandala verse__mandala reveal reveal--bloom" data-ornament="verse" aria-hidden="true"></span>
    <span class="verse__mark" aria-hidden="true">&amp;</span>
    <div class="verse__inner reveal">
      <h2 class="sr-only" id="verse-title">Ayat dan doa pernikahan</h2>
      <p class="eyebrow eyebrow--center">${esc(WEDDING.chapters.verse.eyebrow)}</p>
      <p class="verse__arabic" lang="ar" dir="rtl">${esc(verse.arabic)}</p>
      <p class="verse__source">${esc(verse.source)}</p>
      ${ornament("vine", { className: "ornament--inline verse__flourish ornament--draw", delay: 420, opacity: 0.8 })}
      <p class="verse__translation">${esc(verse.translation)}</p>
    </div>
  `,
    { center: true },
  );
}
