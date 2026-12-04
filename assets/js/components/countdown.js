/* Chapter 04 — live countdown on a solid color block. */
import { esc, pad } from "../core/utils.js";
import { icon } from "../core/dom.js";
import { WEDDING } from "../config/wedding.js";
import { chapterShell } from "./chapter.js";
import { ornament } from "./ornament.js";

export function renderCountdown() {
  const { event } = WEDDING;
  const cells = [
    ["cd-days", "Hari"],
    ["cd-hours", "Jam"],
    ["cd-minutes", "Menit"],
    ["cd-seconds", "Detik"],
  ]
    .map(
      ([id, label]) => `
    <div class="countdown__cell">
      <span class="countdown__num tabular" id="${id}">00</span>
      <span class="countdown__label">${label}</span>
    </div>`,
    )
    .join("");

  return chapterShell(
    "hitung",
    `
    ${ornament("crescent", { className: "countdown__ornament ornament--float", delay: 450, opacity: 0.32 })}
    <div class="countdown__grid reveal" role="timer" aria-live="off" aria-label="Hitung mundur menuju hari pernikahan">
      ${cells}
    </div>
    <div class="countdown__actions reveal">
      <button type="button" class="btn btn--solid" data-save-date>${icon("calendar")}<span>Simpan ke Kalender</span></button>
      <a class="btn btn--ghost" href="${esc(event.venue.maps)}" target="_blank" rel="noopener noreferrer">
        ${icon("map-pin")}<span>Petunjuk Arah</span>
      </a>
    </div>
  `,
  );
}

export function startCountdown() {
  const target = new Date(WEDDING.event.dateISO).getTime();
  const parts = {
    days: document.getElementById("cd-days"),
    hours: document.getElementById("cd-hours"),
    minutes: document.getElementById("cd-minutes"),
    seconds: document.getElementById("cd-seconds"),
  };
  if (!Number.isFinite(target)) return;
  let finished = false;

  function tick() {
    const remaining = target - Date.now();
    if (remaining <= 0) {
      Object.values(parts).forEach((part) => {
        if (part) part.textContent = "00";
      });
      if (!finished) {
        finished = true;
        const title = document.getElementById("hitung-title");
        if (title) title.textContent = "Hari bahagia telah tiba";
      }
      return;
    }
    const totalSeconds = Math.floor(remaining / 1000);
    const values = {
      days: Math.floor(totalSeconds / 86400),
      hours: Math.floor((totalSeconds % 86400) / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60,
    };
    Object.entries(values).forEach(([key, value]) => {
      if (parts[key]) parts[key].textContent = pad(value);
    });
  }

  tick();
  return window.setInterval(tick, 1000);
}
