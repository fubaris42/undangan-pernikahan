/* Chapter 07 — photo grid + accessible native-dialog lightbox. */
import { esc, pad } from "../core/utils.js";
import { $ } from "../core/utils.js";
import { WEDDING } from "../config/wedding.js";
import { chapterShell } from "./chapter.js";

export function renderGallery() {
  const items = WEDDING.gallery
    .map(
      (item, index) => `
    <button type="button" class="gallery__item" data-index="${index}" aria-label="Perbesar foto: ${esc(item.alt)}">
      <img src="${esc(item.src)}" alt="${esc(item.alt)}" width="${item.w}" height="${item.h}" loading="lazy" decoding="async">
    </button>`,
    )
    .join("");

  return chapterShell(
    "galeri",
    `
    <div class="gallery__grid reveal" id="galleryGrid">${items}</div>
    <p class="gallery__hint" aria-hidden="true">Ketuk foto untuk memperbesar</p>
  `,
  );
}

export function initGallery() {
  const dialog = $("#lightbox");
  const image = $("#lightboxImage");
  const caption = $("#lightboxCaption");
  const counter = $("#lightboxCounter");
  const grid = $("#galleryGrid");
  if (!dialog || !image || !grid) return;

  const title = $("#lightboxTitle");
  if (title)
    title.textContent = `Galeri foto ${WEDDING.couple.groom.nick} & ${WEDDING.couple.bride.nick}`;

  let index = 0;

  function update() {
    const item = WEDDING.gallery[index];
    if (!item) return;
    image.src = item.src;
    image.alt = item.alt || "";
    if (caption) caption.textContent = item.caption || item.alt || "";
    if (counter)
      counter.textContent = `${pad(index + 1)} / ${pad(WEDDING.gallery.length)}`;
  }

  function open(nextIndex) {
    index = nextIndex;
    update();
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    document.body.style.overflow = "hidden";
  }

  function close() {
    if (typeof dialog.close === "function" && dialog.open) dialog.close();
    else dialog.removeAttribute("open");
    document.body.style.overflow = "";
  }

  function step(direction) {
    const total = WEDDING.gallery.length;
    index = (index + direction + total) % total;
    update();
  }

  grid.addEventListener("click", (event) => {
    const button = event.target.closest(".gallery__item");
    if (button) open(Number(button.dataset.index));
  });

  $("#lightboxClose")?.addEventListener("click", close);
  $("#lightboxPrev")?.addEventListener("click", () => step(-1));
  $("#lightboxNext")?.addEventListener("click", () => step(1));

  dialog.addEventListener("click", (event) => {
    if (
      event.target === dialog ||
      event.target.classList.contains("lightbox__stage")
    )
      close();
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  });

  dialog.addEventListener("close", () => {
    document.body.style.overflow = "";
    image.removeAttribute("src");
  });

  let swipeStart = null;
  dialog.addEventListener(
    "touchstart",
    (event) => {
      if (event.touches.length === 1) swipeStart = event.touches[0].clientX;
    },
    { passive: true },
  );
  dialog.addEventListener(
    "touchend",
    (event) => {
      if (swipeStart === null) return;
      const delta = event.changedTouches[0].clientX - swipeStart;
      swipeStart = null;
      if (Math.abs(delta) > 55) step(delta < 0 ? 1 : -1);
    },
    { passive: true },
  );
}
