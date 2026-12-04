/* Save-the-date: generate a standards-compliant .ics client-side. */
import { $$, slugify } from "../core/utils.js";
import { WEDDING } from "../config/wedding.js";

function icsEscape(value) {
  return String(value)
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

function toICSDate(input) {
  const date = input instanceof Date ? input : new Date(input);
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
}

function downloadCalendar() {
  const { event, couple } = WEDDING;
  const start = toICSDate(event.dateISO);
  const end = toICSDate(
    event.endISO ||
      new Date(new Date(event.dateISO).getTime() + 4 * 3600 * 1000),
  );
  const coupleLabel = `${couple.groom.nick} & ${couple.bride.nick}`;
  const slug = slugify(`${couple.groom.nick}-${couple.bride.nick}`);
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Undangan Digital//ID",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${start}-${slug}@undangan`,
    `DTSTAMP:${toICSDate(new Date())}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${icsEscape(`Pernikahan ${coupleLabel}`)}`,
    `LOCATION:${icsEscape(`${event.venue.name}, ${event.venue.address}`)}`,
    `DESCRIPTION:${icsEscape(`Akad ${event.akad.time} ${event.timezone} · Resepsi ${event.resepsi.time} ${event.timezone}. ${event.venue.maps}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  const blob = new Blob([lines.join("\r\n")], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `pernikahan-${slug || "kami"}.ics`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function initSaveDate({ toast }) {
  $$("[data-save-date]").forEach((button) => {
    button.addEventListener("click", () => {
      try {
        downloadCalendar();
        toast("Undangan kalender berhasil diunduh.");
      } catch (error) {
        toast(
          "Kalender tidak dapat dibuat. Silakan simpan tanggal secara manual.",
          "error",
        );
      }
    });
  });
}
