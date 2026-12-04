/* Motion orchestration: optional Lenis + GSAP, always-on canvas,
   IntersectionObserver reveals, and explicit lifecycle cleanup. */
import { loadMotionLibraries } from "../core/loader.js";
import { createGrooves } from "./background.js";
import { initSmoothScroll } from "./scroll.js";
import { initScrollScenes } from "./borders.js";
import { initReveals } from "./reveal.js";
import { initPointerEffects } from "./pointer.js";

function updateProgress() {
  const bar = document.getElementById("scrollProgress");
  if (!bar) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  bar.style.width = `${(ratio * 100).toFixed(2)}%`;
}

export async function initMotion({ config, router }) {
  const state = {
    smooth: null,
    grooves: null,
    context: null,
    pointer: null,
    disposed: false,
  };
  const reduced = window.matchMedia(config.reducedQuery).matches;

  initReveals({ reducedMotion: reduced });

  state.grooves = createGrooves(
    document.getElementById("grooves"),
    config.grooves,
    {
      reducedMotion: reduced,
    },
  );
  state.grooves.start();

  state.pointer = initPointerEffects();

  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  if (reduced) return state;

  try {
    const { gsap, ScrollTrigger, Lenis } = await loadMotionLibraries(
      config.cdn,
    );
    if (state.disposed) return state;
    if (!gsap || !ScrollTrigger || !Lenis)
      throw new Error("Motion library unavailable");

    state.smooth = initSmoothScroll({
      Lenis,
      gsap,
      ScrollTrigger,
      config,
      onScroll: (event) => {
        state.grooves.setScrollVelocity(event.velocity || 0);
        updateProgress();
      },
    });

    router.setLenis(state.smooth.lenis);
    const scenes = initScrollScenes({ gsap, ScrollTrigger, config });
    state.context = scenes.context;
    state.media = scenes.media;
    window.setTimeout(() => ScrollTrigger.refresh(), 400);
  } catch (error) {
    // Native scroll + canvas + IO reveals remain fully functional.
    console.warn(
      "[motion] Native fallback (Lenis/GSAP unavailable):",
      error.message,
    );
  }

  return state;
}

export function disposeMotion(state, router) {
  if (!state) return;
  state.disposed = true;
  state.smooth?.destroy?.();
  state.grooves?.destroy?.();
  state.pointer?.dispose?.();
  state.media?.revert?.();
  state.context?.revert?.();
  router?.setLenis(null);
  window.removeEventListener("scroll", updateProgress);
  window.removeEventListener("resize", updateProgress);
}
