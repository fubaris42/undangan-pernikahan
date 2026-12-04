/* Clipboard helper with legacy fallback + icon feedback. */
import { ICONS } from "./dom.js";

export async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch (error) {
      /* Fall through to execCommand when permission is denied. */
    }
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.cssText = "position:fixed;top:0;left:-9999px;opacity:0;";
  document.body.appendChild(area);
  area.select();
  area.setSelectionRange(0, text.length);
  const ok = document.execCommand("copy");
  area.remove();
  if (!ok) throw new Error("Copy failed");
}

export function flashCopy(button) {
  const svg = button.querySelector("svg");
  if (!svg) return;
  const original = svg.innerHTML;
  svg.innerHTML = ICONS.check;
  window.setTimeout(() => {
    svg.innerHTML = original;
  }, 1600);
}
