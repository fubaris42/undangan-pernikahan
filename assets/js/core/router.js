/* Hash router: #/chapter-id. Static hosting safe — no server routes. */
export function createRouter(ids) {
  const valid = new Set(ids);
  let lenis = null;

  const read = () => window.location.hash.replace(/^#\/?/, "");
  const current = () => (valid.has(read()) ? read() : ids[0]);

  function go(id, { instant = false } = {}) {
    if (!valid.has(id)) return;
    const target = document.getElementById(id);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, {
        immediate: instant,
        duration: instant ? 0 : 1.2,
      });
    } else {
      target.scrollIntoView({
        behavior: instant ? "instant" : "smooth",
        block: "start",
      });
    }
  }

  window.addEventListener("hashchange", () => {
    const raw = read();
    if (valid.has(raw)) go(raw);
  });

  return {
    current,
    go,
    setLenis(instance) {
      lenis = instance;
    },
    replace(id) {
      if (valid.has(id) && read() !== id) {
        window.history.replaceState(null, "", `#/${id}`);
      }
    },
  };
}
