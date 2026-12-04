/* Chapter 08 — digital envelope with one-tap copy. */
import { esc, whatsAppDigits } from "../core/utils.js";
import { icon } from "../core/dom.js";
import { WEDDING } from "../config/wedding.js";
import { chapterShell } from "./chapter.js";

export function renderGift() {
  const cards = WEDDING.gift.accounts
    .map(
      (account, index) => `
    <article class="card gift-card reveal" style="--reveal-delay:${index * 120}ms">
      <h3 class="gift-card__bank">${esc(account.bank)}</h3>
      <p class="gift-card__label">Nomor Rekening</p>
      <div class="gift-card__row">
        <p class="gift-card__number tabular">${esc(account.number)}</p>
        <button type="button" class="gift-card__copy" data-copy-account="${index}" aria-label="Salin nomor rekening ${esc(account.bank)}">
          ${icon("copy")}
        </button>
      </div>
      <p class="gift-card__holder">a.n. ${esc(account.holder)}</p>
    </article>`,
    )
    .join("");

  const digits = whatsAppDigits(WEDDING.whatsapp);
  const confirmMessage = `Halo, saya ingin mengonfirmasi transfer untuk pernikahan ${WEDDING.couple.groom.nick} & ${WEDDING.couple.bride.nick}.`;

  return chapterShell(
    "hadiah",
    `
    <div class="grid-2">${cards}</div>
    <p class="gift__note">Terima kasih atas kasih dan perhatian Anda. Setiap doa dan dukungan berarti bagi kami.</p>
    ${
      digits
        ? `
      <div class="gift__confirm">
        <a class="text-link" href="https://wa.me/${digits}?text=${encodeURIComponent(confirmMessage)}" target="_blank" rel="noopener noreferrer">
          ${icon("whatsapp")} Konfirmasi transfer via WhatsApp
        </a>
      </div>`
        : ""
    }
  `,
  );
}
