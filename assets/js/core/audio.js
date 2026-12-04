/* Background music controller with graceful autoplay/error handling. */
export function createAudio({ audio, button, src, onError }) {
  let available = true;

  function setState(isPlaying) {
    document.body.classList.toggle("audio-on", isPlaying);
    if (!button) return;
    button.setAttribute("aria-pressed", String(isPlaying));
    button.setAttribute(
      "aria-label",
      isPlaying ? "Matikan musik" : "Nyalakan musik",
    );
  }

  if (audio && src) audio.src = src;

  audio?.addEventListener("error", () => {
    available = false;
    if (button) button.hidden = true;
    setState(false);
  });

  function start() {
    if (!audio || !available) return;
    audio.volume = 0.45;
    const promise = audio.play();
    if (promise && typeof promise.then === "function") {
      promise.then(() => setState(true)).catch(() => setState(false));
    } else {
      setState(true);
    }
  }

  button?.addEventListener("click", () => {
    if (!audio || !available) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => setState(true))
        .catch(() => onError?.());
    } else {
      audio.pause();
      setState(false);
    }
  });

  return { start, setState, isAvailable: () => available };
}
