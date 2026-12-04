/* Hyperreactive vinyl-groove canvas.
   Reacts to pointer position, pointer velocity, and scroll momentum.
   No dependencies; DPR-capped, pauses when hidden, reduced-motion safe. */
export function createGrooves(canvas, config, { reducedMotion = false } = {}) {
  if (!canvas) return { start() {}, destroy() {}, setScrollVelocity() {} };

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return { start() {}, destroy() {}, setScrollVelocity() {} };

  const state = {
    width: 0,
    height: 0,
    dpr: 1,
    pointerX: 0,
    pointerY: 0,
    targetX: 0,
    targetY: 0,
    pointerBoost: 0,
    targetBoost: 0,
    scrollBoost: 0,
    targetScrollBoost: 0,
    rotation: 0,
    scale: 1,
    lastX: null,
    lastY: null,
    lastScrollY: window.scrollY,
    lastScrollTime: performance.now(),
    raf: null,
    running: false,
  };

  function resize() {
    state.dpr = Math.min(window.devicePixelRatio || 1, config.maxDpr);
    state.width = canvas.clientWidth;
    state.height = canvas.clientHeight;
    canvas.width = Math.round(state.width * state.dpr);
    canvas.height = Math.round(state.height * state.dpr);
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    if (reducedMotion) draw();
  }

  function onPointerMove(event) {
    const x = event.clientX / Math.max(1, window.innerWidth);
    const y = event.clientY / Math.max(1, window.innerHeight);
    state.targetX = (x - 0.5) * 2;
    state.targetY = (y - 0.5) * 2;

    if (state.lastX !== null) {
      const speed = Math.min(
        1,
        Math.hypot(event.clientX - state.lastX, event.clientY - state.lastY) /
          90,
      );
      state.targetBoost = Math.max(state.targetBoost, speed);
    }
    state.lastX = event.clientX;
    state.lastY = event.clientY;
  }

  function onNativeScroll() {
    const now = performance.now();
    const deltaTime = Math.max(16, now - state.lastScrollTime);
    const velocity =
      (Math.abs(window.scrollY - state.lastScrollY) / deltaTime) * 1000;
    state.targetScrollBoost = Math.min(1, velocity / 1600);
    state.lastScrollY = window.scrollY;
    state.lastScrollTime = now;
  }

  function draw() {
    const { width, height } = state;
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);

    const spread = config.pointerSpread;
    const centerX = width / 2 + state.pointerX * width * spread;
    const centerY = height / 2 + state.pointerY * height * spread;
    const maxRadius = Math.hypot(width, height) * 0.75;
    const energy = Math.max(state.pointerBoost, state.scrollBoost);

    ctx.lineWidth = 1;
    for (let i = 0; i < config.ringCount; i += 1) {
      const progress = (i + 1) / config.ringCount;
      const radius =
        (config.spacing * (i + 1) + energy * 26 * progress) * state.scale;
      if (radius > maxRadius) break;

      const alpha = (1 - progress * 0.72) * (0.75 + energy * 0.5);
      ctx.globalAlpha = Math.min(1, alpha);
      ctx.strokeStyle = energy > 0.45 ? config.strokeActive : config.stroke;
      ctx.setLineDash(i % 3 === 1 ? [5, 7] : []);
      ctx.lineDashOffset = state.rotation * (i % 2 === 0 ? 40 : -40);

      ctx.beginPath();
      ctx.arc(
        centerX,
        centerY,
        radius,
        state.rotation * (i % 2 === 0 ? 1 : -1),
        state.rotation * (i % 2 === 0 ? 1 : -1) + Math.PI * 2,
      );
      ctx.stroke();
    }

    // A travelling arc makes the motion legible even at low velocity.
    const sweepRadius = Math.min(
      maxRadius * 0.55,
      config.spacing * config.ringCount * state.scale,
    );
    ctx.globalAlpha = 0.55 + energy * 0.4;
    ctx.strokeStyle = config.strokeActive;
    ctx.setLineDash([]);
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.arc(
      centerX,
      centerY,
      sweepRadius,
      state.rotation * 2.4,
      state.rotation * 2.4 + Math.PI * (0.22 + energy * 0.35),
    );
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  function frame() {
    state.pointerX += (state.targetX - state.pointerX) * config.pointerEase;
    state.pointerY += (state.targetY - state.pointerY) * config.pointerEase;
    state.pointerBoost +=
      (state.targetBoost - state.pointerBoost) * config.velocityEase;
    state.scrollBoost +=
      (state.targetScrollBoost - state.scrollBoost) * config.velocityEase;
    state.targetBoost *= 0.94;
    state.targetScrollBoost *= 0.9;

    const energy = Math.max(state.pointerBoost, state.scrollBoost);
    state.rotation += config.baseSpeed * (1 + energy * 3.5);
    const targetScale = 1 + energy * config.scrollBoost * 0.25;
    state.scale += (targetScale - state.scale) * 0.06;

    draw();
    if (state.running) state.raf = window.requestAnimationFrame(frame);
  }

  function start() {
    resize();
    if (reducedMotion) {
      draw();
      return;
    }
    if (state.running) return;
    state.running = true;
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onNativeScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    state.raf = window.requestAnimationFrame(frame);
  }

  function onVisibility() {
    if (document.hidden) {
      if (state.raf) window.cancelAnimationFrame(state.raf);
      state.raf = null;
    } else if (state.running && !state.raf) {
      state.raf = window.requestAnimationFrame(frame);
    }
  }

  function destroy() {
    state.running = false;
    if (state.raf) window.cancelAnimationFrame(state.raf);
    state.raf = null;
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("scroll", onNativeScroll);
    document.removeEventListener("visibilitychange", onVisibility);
  }

  const resizeObserver =
    typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
  resizeObserver?.observe(canvas);
  window.addEventListener("resize", resize);

  return {
    start,
    destroy() {
      destroy();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resize);
    },
    setScrollVelocity(velocity) {
      state.targetScrollBoost = Math.min(1, Math.abs(velocity || 0) / 45);
    },
  };
}
