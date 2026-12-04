/* Per-couple localStorage guestbook store (static hosting, no backend). */
import { cleanText, slugify, safeJsonParse } from "./utils.js";

const ATTENDANCE = ["Hadir", "Tidak Hadir", "Masih Ragu"];

function normalise(entry) {
  if (!entry || typeof entry !== "object") return null;
  const name = cleanText(entry.name, 60);
  const attendance = ATTENDANCE.includes(entry.attendance)
    ? entry.attendance
    : "";
  if (name.length < 2 || !attendance) return null;
  return {
    id:
      typeof entry.id === "string"
        ? entry.id
        : `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name,
    attendance,
    guests: Math.min(3, Math.max(1, Number(entry.guests) || 1)),
    message: cleanText(entry.message, 500),
    ts: Number(entry.ts) || Date.now(),
  };
}

export function createGuestbookStore(coupleLabel) {
  const key = `rsvp-${slugify(coupleLabel) || "undangan"}-v1`;

  function load() {
    try {
      const parsed = safeJsonParse(window.localStorage.getItem(key), []);
      if (!Array.isArray(parsed)) return [];
      return parsed.map(normalise).filter(Boolean).slice(0, 100);
    } catch (error) {
      return [];
    }
  }

  function save(entries) {
    try {
      window.localStorage.setItem(key, JSON.stringify(entries.slice(0, 100)));
      return true;
    } catch (error) {
      return false;
    }
  }

  return { key, load, save, normalise };
}
