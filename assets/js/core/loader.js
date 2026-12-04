/* CDN script loader + motion library bootstrap (all optional). */
export function loadScript(src, globalName, timeoutMs = 12000) {
  return new Promise((resolve, reject) => {
    if (globalName && window[globalName]) {
      resolve(window[globalName]);
      return;
    }
    const script = document.createElement("script");
    const timer = window.setTimeout(() => {
      script.remove();
      reject(new Error(`Timeout loading ${src}`));
    }, timeoutMs);
    script.src = src;
    script.async = true;
    script.onload = () => {
      window.clearTimeout(timer);
      resolve(globalName ? window[globalName] : true);
    };
    script.onerror = () => {
      window.clearTimeout(timer);
      script.remove();
      reject(new Error(`Failed to load ${src}`));
    };
    document.head.appendChild(script);
  });
}

export async function loadMotionLibraries(cdn) {
  await Promise.all([
    loadScript(cdn.gsap, "gsap"),
    loadScript(cdn.lenis, "Lenis"),
  ]);
  await loadScript(cdn.scrollTrigger, "ScrollTrigger");
  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }
  return {
    gsap: window.gsap,
    ScrollTrigger: window.ScrollTrigger,
    Lenis: window.Lenis,
  };
}
