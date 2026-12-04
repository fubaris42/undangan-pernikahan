/* Pointer theatre — desktop-only flourishes that make the page feel alive:
   trailing cursor dot + ring, magnetic buttons, and card spotlights.
   Skipped for touch devices and prefers-reduced-motion. Transform-only. */

const INTERACTIVE =
  'a, button, [role="button"], input, select, textarea, label';
const SPOTLIGHT = ".card, .map-embed";
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function initPointerEffects() {
  if (typeof window.matchMedia !== "function") return null;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (reduced || !fine) return null;

  const dot = document.createElement("span");
  const ring = document.createElement("span");
  dot.className = "cursor-dot";
  ring.className = "cursor-ring";
  dot.setAttribute("aria-hidden", "true");
  ring.setAttribute("aria-hidden", "true");
  document.body.append(ring, dot);

  const pointer = {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
    live: false,
  };
  const dotPos = { ...pointer };
  const ringPos = { ...pointer };
  const magnets = new Map();
  let lastSpot = null;
  let raf = 0;

  function onMove(event) {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    if (!pointer.live) {
      pointer.live = true;
      dotPos.x = ringPos.x = pointer.x;
      dotPos.y = ringPos.y = pointer.y;
      document.body.classList.add("cursor-live");
    }
    const target = event.target;
    document.body.classList.toggle(
      "cursor-hover",
      !!target.closest?.(INTERACTIVE),
    );

    const spot = target.closest?.(SPOTLIGHT) || null;
    if (spot !== lastSpot) {
      lastSpot?.style.removeProperty("--mx");
      lastSpot?.style.removeProperty("--my");
      lastSpot = spot;
    }
    if (spot) {
      const rect = spot.getBoundingClientRect();
      spot.style.setProperty("--mx", `${(pointer.x - rect.left).toFixed(1)}px`);
      spot.style.setProperty("--my", `${(pointer.y - rect.top).toFixed(1)}px`);
    }
  }

  function onOver(event) {
    const magnet = event.target.closest?.(".btn");
    if (magnet && !magnets.has(magnet))
      magnets.set(magnet, { x: 0, y: 0, hovered: true });
    magnets.forEach((state, el) => {
      if (el === magnet) state.hovered = true;
    });
  }

  function onOut(event) {
    const magnet = event.target.closest?.(".btn");
    if (magnet && !magnet.contains(event.relatedTarget)) {
      const state = magnets.get(magnet);
      if (state) state.hovered = false;
    }
  }

  function frame() {
    dotPos.x += (pointer.x - dotPos.x) * 0.4;
    dotPos.y += (pointer.y - dotPos.y) * 0.4;
    ringPos.x += (pointer.x - ringPos.x) * 0.16;
    ringPos.y += (pointer.y - ringPos.y) * 0.16;
    dot.style.transform = `translate(${dotPos.x.toFixed(1)}px, ${dotPos.y.toFixed(1)}px)`;
    ring.style.transform = `translate(${ringPos.x.toFixed(1)}px, ${ringPos.y.toFixed(1)}px)`;

    magnets.forEach((state, el) => {
      let tx = 0;
      let ty = 0;
      if (state.hovered) {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2 - state.x;
        const cy = rect.top + rect.height / 2 - state.y;
        tx = clamp((pointer.x - cx) * 0.26, -14, 14);
        ty = clamp((pointer.y - cy) * 0.26, -10, 10);
      }
      state.x += (tx - state.x) * 0.18;
      state.y += (ty - state.y) * 0.18;
      el.style.transform = `translate(${state.x.toFixed(2)}px, ${state.y.toFixed(2)}px)`;
      if (
        !state.hovered &&
        Math.abs(state.x) < 0.4 &&
        Math.abs(state.y) < 0.4
      ) {
        el.style.transform = "";
        magnets.delete(el);
      }
    });

    raf = window.requestAnimationFrame(frame);
  }

  document.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerover", onOver, { passive: true });
  document.addEventListener("pointerout", onOut, { passive: true });
  raf = window.requestAnimationFrame(frame);

  return {
    dispose() {
      window.cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      magnets.forEach((_state, el) => {
        el.style.transform = "";
      });
      magnets.clear();
      dot.remove();
      ring.remove();
      document.body.classList.remove("cursor-live", "cursor-hover");
    },
  };
}
