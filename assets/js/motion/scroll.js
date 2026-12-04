/* Lenis <-> GSAP ScrollTrigger synchronisation. */
export function initSmoothScroll({
  Lenis,
  gsap,
  ScrollTrigger,
  config,
  onScroll,
}) {
  const lenis = new Lenis(config.lenis);
  document.documentElement.classList.add("lenis");

  const handleScroll = (event) => {
    ScrollTrigger.update();
    onScroll?.(event);
  };
  lenis.on("scroll", handleScroll);

  const raf = (time) => lenis.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);

  return {
    lenis,
    destroy() {
      if (typeof lenis.off === "function") lenis.off("scroll", handleScroll);
      gsap.ticker.remove(raf);
      if (typeof lenis.destroy === "function") lenis.destroy();
      document.documentElement.classList.remove("lenis");
    },
  };
}
