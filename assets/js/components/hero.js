/* Chapter 01 — oversized album-cover hero. */
import { esc } from "../core/utils.js";
import { icon } from "../core/dom.js";
import { WEDDING } from "../config/wedding.js";
import { chapterShell } from "./chapter.js";
import { ornament } from "./ornament.js";

export function renderHero() {
  const { couple, event } = WEDDING;
  const rings = Array.from({ length: 6 }, () => "<i></i>").join("");

  return chapterShell(
    "hero",
    `
    ${ornament("star8", { className: "hero__ornament ornament--spin ornament--float", delay: 550, opacity: 0.38 })}
    <div class="hero__rings" aria-hidden="true">${rings}</div>
    <div class="hero__grid">
      <div class="hero__copy reveal reveal--grand">
        <p class="eyebrow">${esc(WEDDING.chapters.hero.eyebrow)}</p>
        <h1 class="display hero__title" id="hero-title">
          <span class="line">${esc(couple.groom.nick)}</span>
          <span class="line"><span class="hero__amp">&amp;</span> ${esc(couple.bride.nick)}</span>
        </h1>
        <div class="hero__meta">
          <i aria-hidden="true"></i>
          <span>${esc(couple.groom.full)} &amp; ${esc(couple.bride.full)}</span>
        </div>
        <p class="hero__date">${esc(event.shortDate)}</p>
        <div class="hero__meta">
          <span>${esc(event.dayName)}, ${esc(event.fullDate)}</span>
          <span>${esc(event.city)}, Indonesia</span>
        </div>
        <div class="hero__actions">
          <a class="btn btn--solid" href="#/acara">${icon("arrow-down")}<span>Lihat Acara</span></a>
          <button type="button" class="btn btn--ghost" data-save-date>${icon("calendar")}<span>Simpan Tanggal</span></button>
        </div>
        <p class="hero__scroll" aria-hidden="true">Gulir untuk menjelajah</p>
      </div>
      <div class="hero__media reveal" style="--reveal-delay:120ms">
        <img src="assets/img/hero.webp" alt="Buket bunga dan bayangan ${esc(couple.groom.nick)} dan ${esc(couple.bride.nick)} dalam cahaya senja"
             width="1600" height="1067" fetchpriority="high" decoding="async">
        <div class="hero__seal" aria-hidden="true">
          <span class="d">12</span>
          <span class="m">Des 2026</span>
        </div>
      </div>
    </div>
  `,
  );
}
