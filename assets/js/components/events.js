/* Chapter 05 — akad, resepsi, embedded venue map, and venue actions. */
import { esc } from "../core/utils.js";
import { icon } from "../core/dom.js";
import { WEDDING } from "../config/wedding.js";
import { chapterShell } from "./chapter.js";
import { ornament } from "./ornament.js";

function eventCard({ kind, time, iconName, delay = 0 }) {
  const { event } = WEDDING;
  return `
    <article class="card reveal" style="--reveal-delay:${delay}ms">
      <div class="event__head">
        <span class="event__icon" aria-hidden="true">${icon(iconName)}</span>
        <h3 class="event__kind">${esc(kind)}</h3>
      </div>
      <p class="event__time">${esc(time)}<small>${esc(event.timezone)}</small></p>
      <p class="event__date">${esc(event.dayName)}, ${esc(event.fullDate)}</p>
      <div class="event__venue">
        <p class="event__venue-name">${esc(event.venue.name)}</p>
        <p class="event__address">${esc(event.venue.address)}</p>
      </div>
      <div class="event__link">
        <a class="text-link" href="${esc(event.venue.maps)}" target="_blank" rel="noopener noreferrer">
          Buka Google Maps ${icon("arrow-right")}
        </a>
      </div>
    </article>`;
}

function venueMapEmbed() {
  const { venue } = WEDDING.event;
  const src =
    venue.mapEmbed ||
    `https://maps.google.com/maps?q=${encodeURIComponent(venue.name)}&z=16&output=embed`;
  return `
    <div class="events__map reveal" style="--reveal-delay:180ms">
      <div class="map-embed">
        <span class="map-embed__tag">Lokasi Resepsi</span>
        <iframe
          src="${esc(src)}"
          title="Peta lokasi ${esc(venue.name)}"
          loading="lazy"
          allowfullscreen
          referrerpolicy="no-referrer-when-downgrade"></iframe>
        <a class="map-embed__open btn btn--sm btn--solid" href="${esc(venue.maps)}" target="_blank" rel="noopener noreferrer">
          ${icon("map-pin")}<span>Buka Google Maps</span>
        </a>
      </div>
    </div>`;
}

export function renderEvents() {
  const { event } = WEDDING;
  return chapterShell(
    "acara",
    `
    ${ornament("arch", { className: "events__ornament", delay: 300, opacity: 0.3 })}
    <div class="grid-2">
      ${eventCard({ kind: "Akad Nikah", time: event.akad.time, iconName: "diamond" })}
      ${eventCard({ kind: "Resepsi", time: event.resepsi.time, iconName: "heart", delay: 120 })}
    </div>
    <div class="events__venue reveal">
      <div>
        <p class="eyebrow">Lokasi Acara</p>
        <h3 class="h3" style="margin-top:.6rem">${esc(event.venue.name)}</h3>
        <p class="lede" style="margin-top:.5rem">${esc(event.venue.address)}</p>
      </div>
      <div class="events__venue-actions">
        <a class="btn btn--solid" href="${esc(event.venue.maps)}" target="_blank" rel="noopener noreferrer">
          ${icon("map-pin")}<span>Petunjuk Arah</span>
        </a>
        <button type="button" class="btn btn--ghost" data-copy-address>${icon("copy")}<span>Salin Alamat</span></button>
      </div>
    </div>
    ${venueMapEmbed()}
  `,
  );
}
