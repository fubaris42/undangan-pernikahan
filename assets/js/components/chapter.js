/* Shared chapter shell: concentric frame, index, side label, head. */
import { el } from '../core/dom.js';
import { esc } from '../core/utils.js';
import { WEDDING } from '../config/wedding.js';

export function chapterShell(id, contentHtml, { center = false, extraClass = '' } = {}) {
  const meta = WEDDING.chapters[id];
  const total = String(Object.keys(WEDDING.chapters).length).padStart(2, '0');
  const section = el('section', `chapter chapter--${id} theme-${meta.theme} ${extraClass}`);
  section.id = id;
  section.dataset.route = id;
  section.setAttribute('aria-labelledby', `${id}-title`);

  section.innerHTML = `
    <div class="concentric concentric--page" aria-hidden="true"></div>
    <span class="chapter__index" aria-hidden="true">${esc(meta.index)} / ${esc(total)}</span>
    <span class="chapter__side" aria-hidden="true">${esc(meta.side || meta.eyebrow)}</span>
    <div class="wrap ${center ? 'wrap--narrow' : ''}">
      ${meta.title ? `
        <header class="chapter-head ${center ? 'chapter-head--center' : ''} reveal">
          <p class="eyebrow ${center ? 'eyebrow--center' : ''}">${esc(meta.eyebrow)}</p>
          <h2 class="display h-chapter" id="${id}-title">${esc(meta.title)}</h2>
          ${meta.lede ? `<p class="lede">${esc(meta.lede)}</p>` : ''}
        </header>` : ''}
      ${contentHtml}
    </div>`;

  return section;
}
