/* ============================================================
   CSR bootstrap: render chapters, wire router, behaviours, motion.
   ============================================================ */
import { WEDDING } from "./config/wedding.js";
import { $, $$, getPath, readGuestFromUrl } from "./core/utils.js";
import { createRouter } from "./core/router.js";
import { createAudio } from "./core/audio.js";
import { copyText, flashCopy } from "./core/clipboard.js";
import { toast } from "./components/toast.js";
import { renderHero } from "./components/hero.js";
import { renderVerse } from "./components/verse.js";
import { renderCouple } from "./components/couple.js";
import { renderCountdown, startCountdown } from "./components/countdown.js";
import { renderEvents } from "./components/events.js";
import { renderStory } from "./components/story.js";
import { renderGallery, initGallery } from "./components/gallery.js";
import { renderGift } from "./components/gift.js";
import { renderRsvp, initRsvp } from "./components/rsvp.js";
import { renderClosing, renderFooter } from "./components/closing.js";
import { renderDock, setActiveDock } from "./components/dock.js";
import { initSaveDate } from "./components/calendar.js";
import { initMotion, disposeMotion } from "./motion/index.js";

document.documentElement.classList.add("js");

const app = $("#app");
const cover = $("#cover");
const openButton = $("#openInvitation");
const router = createRouter(Object.keys(WEDDING.chapters));
const guestName = readGuestFromUrl();
const reduced = window.matchMedia(WEDDING.motion.reducedQuery).matches;
let opened = false;
let motionState = null;

const audio = createAudio({
  audio: $("#bgm"),
  button: $("#audioToggle"),
  src: WEDDING.music,
  onError: () => toast("Musik tidak dapat diputar di perangkat ini.", "error"),
});

/* --- Static cover fields + metadata --- */
function bindStaticContent() {
  $$("[data-field]").forEach((element) => {
    const value = getPath(WEDDING, element.dataset.field);
    if (value !== undefined && value !== null) element.textContent = value;
  });
  const guestLabel = $("#guestName");
  if (guestLabel) guestLabel.textContent = guestName || "Tamu Undangan";

  const coupleLabel = `${WEDDING.couple.groom.nick} & ${WEDDING.couple.bride.nick}`;
  document.title = guestName
    ? `Undangan untuk ${guestName} — ${coupleLabel}`
    : WEDDING.meta.title;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = WEDDING.meta.description;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.content = WEDDING.meta.themeColor;

  $$("[data-ornament]").forEach((element) => {
    const url = getPath(WEDDING.assets?.ornaments, element.dataset.ornament);
    if (url) {
      const href = new URL(url, document.baseURI).href;
      element.style.setProperty("--mandala-url", `url("${href}")`);
    }
  });

  /* Reveal the cover mandala up front: it belongs to the closed cover, and
     being visible lets it dissolve softly on open instead of blooming in
     mid-transition and popping when the cover is hidden. */
  cover
    ?.querySelectorAll(".reveal")
    .forEach((element) => element.classList.add("is-visible"));
}

/* --- CSR view rendering --- */
function renderApplication() {
  [
    renderHero,
    renderVerse,
    renderCouple,
    renderCountdown,
    renderEvents,
    renderStory,
    renderGallery,
    renderGift,
    renderRsvp,
    renderClosing,
  ].forEach((render) => app.appendChild(render()));
  app.appendChild(renderFooter());
  renderDock();
}

/* --- Behaviour wiring --- */
function initActions() {
  initSaveDate({ toast });
  initGallery();
  initRsvp({ guestName, toast });

  $$("[data-copy-account]").forEach((button) => {
    button.addEventListener("click", async () => {
      const account = WEDDING.gift.accounts[Number(button.dataset.copyAccount)];
      if (!account) return;
      try {
        await copyText(String(account.number));
        toast("Nomor rekening tersalin.");
        flashCopy(button);
      } catch (error) {
        toast(
          `Tidak dapat menyalin. Nomor rekening: ${account.number}`,
          "error",
        );
      }
    });
  });

  $("[data-copy-address]")?.addEventListener("click", async (event) => {
    try {
      await copyText(WEDDING.event.venue.address);
      toast("Alamat acara tersalin.");
      flashCopy(event.currentTarget);
    } catch (error) {
      toast("Tidak dapat menyalin alamat. Silakan salin manual.", "error");
    }
  });

  document.addEventListener(
    "error",
    (event) => {
      if (event.target instanceof HTMLImageElement)
        event.target.classList.add("is-broken");
    },
    true,
  );
}

function initScrollSpy() {
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        setActiveDock(entry.target.id);
        router.replace(entry.target.id);
      });
    },
    { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
  );

  Object.keys(WEDDING.chapters).forEach((id) => {
    const chapter = document.getElementById(id);
    if (chapter) observer.observe(chapter);
  });
  setActiveDock(router.current());
}

/* --- Cover / application start --- */
async function startApplication() {
  if (opened) return;
  opened = true;
  const destination = router.current();

  cover?.classList.add("is-open");
  document.body.classList.remove("is-locked");
  document.body.classList.add("site-open");
  window.scrollTo(0, 0);

  const audioButton = $("#audioToggle");
  if (audioButton) audioButton.hidden = false;
  audio.start();

  router.replace(destination);
  initScrollSpy();
  startCountdown();

  initMotion({ config: WEDDING.motion, router }).then((state) => {
    motionState = state;
  });

  window.setTimeout(
    () => {
      if (cover) {
        cover.hidden = true;
        cover.setAttribute("aria-hidden", "true");
      }
      app.focus({ preventScroll: true });
      if (destination !== "hero") router.go(destination, { instant: true });
    },
    reduced ? 0 : 1150,
  );
}

openButton?.addEventListener("click", startApplication);
cover?.addEventListener("keydown", (event) => {
  if ((event.key === "Enter" || event.key === " ") && event.target === cover) {
    event.preventDefault();
    startApplication();
  }
});

window.setTimeout(() => {
  if (!opened && cover && document.activeElement === document.body) {
    cover.focus({ preventScroll: true });
  }
}, 350);

$(".skip-link")?.addEventListener("click", (event) => {
  event.preventDefault();
  app.focus({ preventScroll: false });
});

window.addEventListener("pagehide", () => disposeMotion(motionState, router));
window.addEventListener("pageshow", async (event) => {
  if (event.persisted && opened) {
    motionState = await initMotion({ config: WEDDING.motion, router });
  }
});

renderApplication();
bindStaticContent();
initActions();
