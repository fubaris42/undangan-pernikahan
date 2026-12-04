/* ARIA-live toast notifications. */
import { $ } from "../core/utils.js";
import { ICONS } from "../core/dom.js";

let timer = null;

export function toast(message, type = "success") {
  const element = $("#toast");
  const label = $("#toastText");
  if (!element || !label) return;
  const isError = type === "error";
  label.textContent = message;
  element.dataset.type = isError ? "error" : "success";
  const svg = element.querySelector("svg");
  if (svg) svg.innerHTML = isError ? ICONS.alert : ICONS.check;
  element.classList.add("is-visible");
  window.clearTimeout(timer);
  timer = window.setTimeout(() => element.classList.remove("is-visible"), 3800);
}
