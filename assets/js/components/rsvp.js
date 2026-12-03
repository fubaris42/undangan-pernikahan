/* Chapter 09 — RSVP form + live localStorage guestbook + WhatsApp. */
import { $, $$, esc, cleanText, formatEntryTime, whatsAppDigits } from '../core/utils.js';
import { icon } from '../core/dom.js';
import { WEDDING } from '../config/wedding.js';
import { chapterShell } from './chapter.js';
import { createGuestbookStore } from '../core/store.js';

export function renderRsvp() {
  return chapterShell('rsvp', `
    <div class="rsvp__grid">
      <form id="rsvpForm" class="card form reveal" novalidate aria-label="Formulir RSVP">
        <div class="field" id="nameField">
          <label for="guestInput">Nama Anda</label>
          <input type="text" id="guestInput" name="name" placeholder="Nama lengkap" autocomplete="name"
                 maxlength="60" required aria-describedby="nameError">
          <p class="field__error" id="nameError" role="alert">Mohon isi nama Anda (minimal 2 karakter).</p>
        </div>

        <fieldset class="field" id="attendanceField" aria-describedby="attendanceError">
          <legend>Kehadiran</legend>
          <div class="segmented">
            <div class="segment"><input type="radio" id="att-hadir" name="attendance" value="Hadir" required><label for="att-hadir">Hadir</label></div>
            <div class="segment"><input type="radio" id="att-tidak" name="attendance" value="Tidak Hadir"><label for="att-tidak">Tidak Hadir</label></div>
            <div class="segment"><input type="radio" id="att-ragu" name="attendance" value="Masih Ragu"><label for="att-ragu">Masih Ragu</label></div>
          </div>
          <p class="field__error" id="attendanceError" role="alert">Mohon pilih salah satu status kehadiran.</p>
        </fieldset>

        <div class="field">
          <label for="guestsSelect">Jumlah Tamu</label>
          <select id="guestsSelect" name="guests">
            <option value="1">1 orang</option>
            <option value="2">2 orang</option>
            <option value="3">3 orang</option>
          </select>
          <p class="field__hint">Termasuk Anda. Maksimal 3 orang per undangan.</p>
        </div>

        <div class="field">
          <label for="messageInput">Ucapan &amp; Doa <span style="text-transform:none;letter-spacing:0">(opsional)</span></label>
          <textarea id="messageInput" name="message" rows="3" maxlength="500" placeholder="Tuliskan doa atau pesan untuk kedua mempelai…"></textarea>
        </div>

        <div class="form-status" id="formStatus" role="status" aria-live="polite">
          ${icon('check')}
          <span id="formStatusText">Ucapan Anda sudah tersimpan. Terima kasih!</span>
        </div>

        <div class="form-actions">
          <button type="submit" name="action" value="wa" class="btn btn--solid">${icon('whatsapp')}<span>Kirim via WhatsApp</span></button>
          <button type="submit" name="action" value="save" class="btn btn--ghost">Simpan Saja</button>
        </div>
        <p class="form-note">Ucapan tersimpan di perangkat ini dan akan tampil di buku tamu. Dengan mengirim, Anda juga membuka WhatsApp untuk meneruskan konfirmasi kepada mempelai.</p>
      </form>

      <aside class="guestbook reveal" style="--reveal-delay:120ms" aria-labelledby="guestbook-title">
        <div class="guestbook__head">
          <h3 class="h3" id="guestbook-title">Ucapan &amp; Doa</h3>
          <span class="guestbook__count"><span id="guestCount">0</span> ucapan</span>
        </div>
        <div class="empty" id="guestbookEmpty">
          ${icon('heart-hand')}
          <p>Belum ada ucapan di perangkat ini. Jadilah yang pertama menuliskan doa untuk ${esc(WEDDING.couple.groom.nick)} &amp; ${esc(WEDDING.couple.bride.nick)}.</p>
        </div>
        <ul class="guestbook__list" id="guestbookList" aria-label="Daftar ucapan tamu"></ul>
      </aside>
    </div>
  `);
}

export function initRsvp({ guestName = '', toast }) {
  const form = $('#rsvpForm');
  const list = $('#guestbookList');
  if (!form || !list) return;

  const coupleLabel = `${WEDDING.couple.groom.nick} & ${WEDDING.couple.bride.nick}`;
  const store = createGuestbookStore(coupleLabel);
  const empty = $('#guestbookEmpty');
  const count = $('#guestCount');
  const input = $('#guestInput');
  const status = $('#formStatus');
  const statusText = $('#formStatusText');
  const radios = $$('input[name="attendance"]', form);
  let statusTimer = null;
  let entries = store.load();

  if (input && guestName) input.value = guestName;

  function render() {
    if (count) count.textContent = String(entries.length);
    if (empty) empty.style.display = entries.length ? 'none' : 'flex';
    const fragment = document.createDocumentFragment();

    entries.forEach((entry) => {
      const li = document.createElement('li');
      li.className = 'entry';

      const top = document.createElement('div');
      top.className = 'entry__top';
      const name = document.createElement('span');
      name.className = 'entry__name';
      name.textContent = entry.name;
      const badge = document.createElement('span');
      badge.className = `badge ${entry.attendance === 'Hadir' ? '' : 'badge--muted'}`;
      badge.textContent = entry.attendance;
      top.append(name, badge);
      li.append(top);

      if (entry.message) {
        const message = document.createElement('p');
        message.className = 'entry__msg';
        message.textContent = entry.message;
        li.append(message);
      }

      const meta = document.createElement('p');
      meta.className = 'entry__meta';
      const guests = entry.attendance === 'Hadir' ? ` · ${entry.guests} orang` : '';
      meta.textContent = `${formatEntryTime(entry.ts)}${guests}`;
      li.append(meta);
      fragment.append(li);
    });

    list.replaceChildren(fragment);
  }

  function showStatus(message) {
    if (!status || !statusText) return;
    statusText.textContent = message;
    status.classList.add('is-visible');
    window.clearTimeout(statusTimer);
    statusTimer = window.setTimeout(() => status.classList.remove('is-visible'), 9000);
  }

  function setFieldError(fieldId, hasError) {
    const field = document.getElementById(fieldId);
    if (!field) return;
    field.classList.toggle('has-error', hasError);
    field.querySelectorAll('input, select, textarea').forEach((control) => {
      control.setAttribute('aria-invalid', hasError ? 'true' : 'false');
    });
  }

  function validate() {
    const name = input ? input.value.trim() : '';
    const attendance = form.querySelector('input[name="attendance"]:checked');
    const nameInvalid = name.length < 2;
    const attendanceInvalid = !attendance;
    setFieldError('nameField', nameInvalid);
    setFieldError('attendanceField', attendanceInvalid);
    if (nameInvalid) { input?.focus(); return false; }
    if (attendanceInvalid) { radios[0]?.focus(); return false; }
    return true;
  }

  input?.addEventListener('input', () => {
    if (input.value.trim().length >= 2) setFieldError('nameField', false);
  });
  radios.forEach((radio) => radio.addEventListener('change', () => setFieldError('attendanceField', false)));

  function whatsAppUrl(entry) {
    const digits = whatsAppDigits(WEDDING.whatsapp);
    if (!digits) return '';
    const lines = [
      `*RSVP Undangan Pernikahan ${coupleLabel}*`,
      '',
      `Nama: ${entry.name}`,
      `Kehadiran: ${entry.attendance}`
    ];
    if (entry.attendance === 'Hadir') lines.push(`Jumlah: ${entry.guests} orang`);
    if (entry.message) lines.push('', `Ucapan: ${entry.message}`);
    return `https://wa.me/${digits}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  render();

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validate()) return;

    const submitter = event.submitter || document.activeElement;
    const action = submitter && submitter.value === 'wa' ? 'wa' : 'save';
    const entry = store.normalise({
      name: cleanText(input.value, 60),
      attendance: form.querySelector('input[name="attendance"]:checked')?.value || '',
      guests: Math.min(3, Math.max(1, Number($('#guestsSelect')?.value) || 1)),
      message: cleanText($('#messageInput')?.value, 500),
      ts: Date.now()
    });
    if (!entry) return;

    entries.unshift(entry);
    entries = entries.slice(0, 100);
    const saved = store.save(entries);
    render();
    if (!saved) toast('Penyimpanan perangkat penuh. Ucapan tetap dapat dikirim via WhatsApp.', 'error');

    showStatus(action === 'wa'
      ? 'Ucapan tersimpan. Membuka WhatsApp untuk mengirim konfirmasi…'
      : 'Ucapan tersimpan di perangkat ini. Kirim juga via WhatsApp agar sampai kepada mempelai.');
    toast('Ucapan tersimpan.');

    const messageInput = $('#messageInput');
    if (messageInput) messageInput.value = '';

    if (action !== 'wa') return;
    const url = whatsAppUrl(entry);
    if (!url) {
      toast('Nomor WhatsApp belum diatur pada WEDDING_CONFIG.', 'error');
      return;
    }
    const popup = window.open(url, '_blank');
    if (popup) popup.opener = null;
    else toast('Izinkan pop-up untuk membuka WhatsApp, lalu coba lagi.', 'error');
  });
}
