/* GSAP ScrollTrigger scenes: concentric expansions + story pin. */
import { WEDDING } from "../config/wedding.js";

export function initScrollScenes({ gsap, ScrollTrigger, config }) {
  const { scroll } = config;
  let media;

  const context = gsap.context(() => {
    gsap.fromTo(
      ".hero__rings",
      { scale: scroll.heroScaleFrom, rotate: 0, opacity: 0.95 },
      {
        scale: scroll.heroScaleTo,
        rotate: scroll.heroRotate,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      },
    );

    gsap.fromTo(
      ".closing__rings",
      { scale: scroll.closingScaleFrom, rotate: 0 },
      {
        scale: scroll.closingScaleTo,
        rotate: -scroll.heroRotate,
        ease: "none",
        scrollTrigger: {
          trigger: "#penutup",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );

    gsap.to(".frame", {
      scale: 1.015,
      ease: "none",
      scrollTrigger: {
        trigger: "#app",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });

    gsap.utils.toArray(".chapter__index").forEach((indexEl) => {
      gsap.fromTo(
        indexEl,
        { y: 0 },
        {
          y: -32,
          ease: "none",
          scrollTrigger: {
            trigger: indexEl.closest(".chapter"),
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    });

    const mediaInstance = gsap.matchMedia();
    mediaInstance.add("(min-width: 900px)", () => {
      const visual = document.querySelector(".story__visual");
      if (!visual || !WEDDING.story.length) return;
      gsap
        .timeline({
          scrollTrigger: {
            trigger: "#cerita",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.4,
            pin: visual,
            pinSpacing: false,
          },
        })
        .to(
          ".story__visual-ring",
          {
            rotate: scroll.storyRingRotation,
            scale: scroll.storyRingScale,
            ease: "none",
          },
          0,
        );
    });
    media = mediaInstance;
  });

  return { context, media };
}
