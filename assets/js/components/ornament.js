/* ============================================================
   ORNAMENTS — inline line-art SVG assets that "emerge" on scroll.
   Every drawable element carries pathLength="1" so the CSS stroke
   draw transition works without knowing real path lengths. Each
   ornament is themeable via currentColor and positioned per chapter
   in chapters.css (.ornament--* placement classes).
   ============================================================ */

const rays = Array.from({ length: 12 }, (_, i) => {
  const angle = ((i * 30 - 90) * Math.PI) / 180;
  const outer = i % 2 ? 44 : 54;
  const x1 = (60 + Math.cos(angle) * 24).toFixed(1);
  const y1 = (60 + Math.sin(angle) * 24).toFixed(1);
  const x2 = (60 + Math.cos(angle) * outer).toFixed(1);
  const y2 = (60 + Math.sin(angle) * outer).toFixed(1);
  return `M${x1} ${y1}L${x2} ${y2}`;
}).join("");

const flowerPetals = Array.from(
  { length: 8 },
  (_, i) =>
    `<ellipse pathLength="1" cx="60" cy="26" rx="10" ry="18" transform="rotate(${i * 45} 60 60)"/>`,
).join("");

const bloomPetals = Array.from(
  { length: 6 },
  (_, i) =>
    `<ellipse pathLength="1" cx="120" cy="21" rx="3.6" ry="8" transform="rotate(${i * 60} 120 32)"/>`,
).join("");

export const ORNAMENTS = {
  /* Rub el Hizb — two stacked squares, circle, seed dot. */
  star8: `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <path pathLength="1" d="M30 30H90V90H30Z"/>
    <path pathLength="1" d="M60 17.6 102.4 60 60 102.4 17.6 60Z"/>
    <circle pathLength="1" cx="60" cy="60" r="26"/>
    <circle pathLength="1" cx="60" cy="60" r="3.5"/>
  </svg>`,

  /* Eclipse pair with a four-point sparkle. */
  crescent: `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <circle pathLength="1" cx="50" cy="66" r="38"/>
    <circle pathLength="1" cx="70" cy="66" r="38"/>
    <path pathLength="1" d="M92 28c1.1 8 6.9 13.9 14.9 15-8 1.1-13.8 7-14.9 15-1.1-8-6.9-13.9-14.9-15 8-1.1 13.8-7 14.9-15Z"/>
  </svg>`,

  /* Mihrab arch with baseline and finial dot. */
  arch: `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <path pathLength="1" d="M26 106V54C26 30 38 16 60 8c22 8 34 22 34 46v52"/>
    <path pathLength="1" d="M40 106V58c0-16 8-26 20-32 12 6 20 16 20 32v48"/>
    <path pathLength="1" d="M18 106h84"/>
    <circle pathLength="1" cx="60" cy="30" r="2.5"/>
  </svg>`,

  /* Radial burst — 12 alternating rays around a core. */
  burst: `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <path pathLength="1" d="${rays}"/>
    <circle pathLength="1" cx="60" cy="60" r="15"/>
    <circle pathLength="1" cx="60" cy="60" r="3"/>
  </svg>`,

  /* Horizontal divider — diamond heart with mirrored curls. */
  flourish: `<svg viewBox="0 0 240 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <path pathLength="1" d="M14 24h86"/>
    <path pathLength="1" d="M140 24h86"/>
    <path pathLength="1" d="M120 15l9 9-9 9-9-9Z"/>
    <path pathLength="1" d="M100 24c-12 0-14-10-24-10-8 0-10 6-16 6"/>
    <path pathLength="1" d="M140 24c12 0 14-10 24-10 8 0 10 6 16 6"/>
    <circle pathLength="1" cx="10" cy="24" r="1.8"/>
    <circle pathLength="1" cx="230" cy="24" r="1.8"/>
  </svg>`,

  /* Corner mark — concentric L curves with a diamond elbow.
     Rotate/mirror via .ornament--flip (svg transform). */
  corner: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <path pathLength="1" d="M10 58V28Q10 10 28 10h30"/>
    <path pathLength="1" d="M22 58V34Q22 22 34 22h24"/>
    <path pathLength="1" d="M10 5l5 5-5 5-5-5Z"/>
  </svg>`,

  /* Diamond lattice band. */
  lattice: `<svg viewBox="0 0 240 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <path pathLength="1" d="M24 5l7 7-7 7-7-7Z"/>
    <path pathLength="1" d="M72 5l7 7-7 7-7-7Z"/>
    <path pathLength="1" d="M120 5l7 7-7 7-7-7Z"/>
    <path pathLength="1" d="M168 5l7 7-7 7-7-7Z"/>
    <path pathLength="1" d="M216 5l7 7-7 7-7-7Z"/>
    <path pathLength="1" d="M31 12h34M79 12h34M127 12h34M175 12h34"/>
  </svg>`,

  /* Eight-petal rosette. */
  flower: `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    ${flowerPetals}
    <circle pathLength="1" cx="60" cy="60" r="7"/>
  </svg>`,

  /* Botanical divider — bloom heart, curling stems, leaves. */
  vine: `<svg viewBox="0 0 240 64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    ${bloomPetals}
    <circle pathLength="1" cx="120" cy="32" r="2.5"/>
    <path pathLength="1" d="M104 32C88 32 80 24 68 24"/>
    <path pathLength="1" d="M104 32C88 32 80 40 68 40"/>
    <path pathLength="1" d="M136 32C152 32 160 24 172 24"/>
    <path pathLength="1" d="M136 32C152 32 160 40 172 40"/>
    <path pathLength="1" d="M68 24Q58 14 46 16Q52 26 68 24Z"/>
    <path pathLength="1" d="M68 40Q58 50 46 48Q52 38 68 40Z"/>
    <path pathLength="1" d="M172 24Q182 14 194 16Q188 26 172 24Z"/>
    <path pathLength="1" d="M172 40Q182 50 194 48Q188 38 172 40Z"/>
  </svg>`,
};

/**
 * Build an emerging ornament span. Piggybacks the `.reveal`
 * IntersectionObserver: add `.ornament--draw` for the stroke-draw
 * emerge, `.ornament--spin` / `.ornament--float` for idle motion.
 */
export function ornament(
  name,
  { className = "", delay = 0, opacity = 0.5 } = {},
) {
  const body = ORNAMENTS[name] || "";
  return `<span class="ornament reveal ${className}" style="--reveal-delay:${delay}ms;--orn-opacity:${opacity}" aria-hidden="true">${body}</span>`;
}
