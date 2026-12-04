/* Library-free reveals + timeline activation (works with or without GSAP). */
import { $$ } from "../core/utils.js";
import { WEDDING } from "../config/wedding.js";

export function initReveals({ reducedMotion = false } = {}) {
  const items = $$(".reveal");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    items.forEach((item) => observer.observe(item));
  }

  const milestones = $$(".timeline__item");
  if (!milestones.length) return;
  const year = document.getElementById("storyYear");

  function activate(item) {
    milestones.forEach((milestone) =>
      milestone.classList.toggle("is-active", milestone === item),
    );
    const index = Number(item.dataset.storyIndex);
    const data = WEDDING.story[index];
    if (year && data) year.textContent = data.year;
  }

  activate(milestones[0]);
  if (reducedMotion || !("IntersectionObserver" in window)) {
    milestones.forEach((item) => item.classList.add("is-active"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) activate(entry.target);
      });
    },
    { rootMargin: "-42% 0px -48% 0px", threshold: 0 },
  );
  milestones.forEach((item) => observer.observe(item));
}
