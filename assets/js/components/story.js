/* Chapter 06 — relationship timeline with a scrubbed year visual. */
import { esc } from "../core/utils.js";
import { WEDDING } from "../config/wedding.js";
import { chapterShell } from "./chapter.js";
import { ornament } from "./ornament.js";

export function renderStory() {
  const items = WEDDING.story
    .map(
      (item, index) => `
    <li class="timeline__item" data-story-index="${index}">
      <span class="timeline__year">${esc(item.year)}</span>
      <h3 class="timeline__title">${esc(item.title)}</h3>
      <p class="timeline__text">${esc(item.text)}</p>
    </li>`,
    )
    .join("");

  return chapterShell(
    "cerita",
    `
    <div class="story__layout">
      <div class="story__visual" aria-hidden="true">
        ${ornament("flower", { className: "story__ornament ornament--spin", delay: 350, opacity: 0.5 })}
        <div class="story__visual-ring"></div>
        <span class="story__year" id="storyYear">${esc(WEDDING.story[0]?.year || "")}</span>
      </div>
      <ol class="timeline">${items}</ol>
    </div>
  `,
  );
}
