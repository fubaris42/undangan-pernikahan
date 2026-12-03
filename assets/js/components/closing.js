/* Chapter 10 — closing statement + footer. */
import { esc } from '../core/utils.js';
import { WEDDING } from '../config/wedding.js';
import { chapterShell } from './chapter.js';
import { ornament } from './ornament.js';
import { el } from '../core/dom.js';

export function renderClosing() {
  const { couple } = WEDDING;
  const rings = Array.from({ length: 6 }, () => '<i></i>').join('');
  return chapterShell('penutup', `
    <span class="mandala closing__mandala reveal reveal--bloom" data-ornament="closing" aria-hidden="true"></span>
    ${ornament('burst', { className: 'closing__ornament ornament--spin ornament--draw', delay: 350, opacity: .4 })}
    <div class="closing__rings" aria-hidden="true">${rings}</div>
    <div class="closing__inner reveal reveal--grand">
      ${ornament('flower', { className: 'ornament--inline closing__flower ornament--draw', delay: 260, opacity: .65 })}
      <p class="closing__text">apabila Bapak/Ibu/Saudara berkenan hadir dan memberikan doa restu. Sampai berjumpa di hari bahagia kami.</p>
      <p class="closing__names">
        ${esc(couple.groom.nick)} <span class="amp">&amp;</span> ${esc(couple.bride.nick)}
      </p>
      <p class="closing__families">
        Keluarga ${esc(couple.groom.parents)}<br>
        Keluarga ${esc(couple.bride.parents)}
      </p>
    </div>
  `);
}

export function renderFooter() {
  const { couple, meta } = WEDDING;
  const footer = el('footer', 'footer');
  footer.innerHTML = `
    ${ornament('lattice', { className: 'footer__ornament', delay: 200, opacity: .35 })}
    <div class="wrap">
      <p class="footer__monogram">${esc(couple.groom.initial)}<span class="amp">&amp;</span>${esc(couple.bride.initial)}</p>
      <p class="footer__text">Terima kasih telah menjadi bagian dari cerita kami. Doa dan kehadiran Anda adalah hadiah yang paling berarti.</p>
      <a href="#/hero" class="text-link footer__top">Kembali ke atas</a>
      <p class="footer__copy">${esc(meta.credit)}</p>
    </div>`;
  return footer;
}
