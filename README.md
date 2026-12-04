# Undangan Pernikahan Digital — Koplak & Wanita (CSR)

Undangan satu halaman bergaya **album cover / architectural target**: tipografi raksasa,
blok warna kontras, bingkai konsentris, ornamen mandala Islami, dan latar vinyl yang
reaktif terhadap pointer serta momentum scroll.

**100% client-side rendered (CSR), tanpa build step, tanpa backend, siap GitHub Pages.**

> **Data di halaman ini masih contoh.** Nama, orang tua, tanggal, venue, nomor rekening,
> dan nomor WhatsApp wajib diganti sebelum dibagikan. Nomor rekening contoh **jangan**
> digunakan untuk transfer.

---

## 1. Arsitektur

- **ES modules** (`<script type="module">`) — setiap bagian UI, view chapter, dan logika
  animasi dipisah ke modul kecil. Tidak ada framework atau proses build.
- **Hash routing** (`#/hero`, `#/galeri`, …) — deep link dan refresh tidak pernah 404
  karena bagian hash tidak dikirim ke server.
- **Relative base paths** — semua aset dipakai relatif terhadap dokumen, sehingga aman
  di root maupun subpath GitHub Pages (`/undangan-pernikahan/`).
- **Motion opsional** — Lenis + GSAP ScrollTrigger dimuat dari jsDelivr dan punya
  fallback native scroll. Canvas tetap berjalan walau CDN gagal.
- **Lifecycle bersih** — `gsap.context()` dan `matchMedia` di-`revert()` saat `pagehide`,
  Lenis ticker dihentikan, dan diinisialisasi ulang saat `pageshow` (bfcache).
- **Reduced motion** — smooth scroll, scrub, dan animasi canvas dimatikan; konten tetap
  terbaca penuh.

### Struktur file

```
index.html
assets/
  css/
    tokens.css          ← semua design token (warna, font, border, chapter themes)
    base.css            ← reset, canvas, viewport frame, cover
    components.css      ← tombol, kartu, dock, toast, lightbox, form, mandala
    chapters.css        ← layout tiap chapter
  js/
    config/
      wedding.js        ← SATU SUMBER DATA: nama, acara, rekening, cerita, galeri,
                          tema chapter, CDN, dan parameter motion
    core/
      utils.js          ← helper umum (esc, slugify, WhatsApp, URL tamu)
      dom.js            ← factory DOM + registry ikon SVG
      router.js         ← hash router + scrollTo
      store.js          ← penyimpanan buku tamu localStorage
      audio.js          ← kontrol musik latar
      clipboard.js      ← salin rekening/alamat + fallback
      loader.js         ← pemuat script CDN
    components/
      chapter.js        ← shell chapter (frame, indeks, judul, ornamen sudut)
      ornament.js       ← pabrik ornamen SVG garis yang "emerge" saat discroll
      hero.js verse.js couple.js countdown.js events.js
      story.js gallery.js gift.js rsvp.js closing.js
      dock.js toast.js calendar.js
    motion/
      index.js          ← orkestrasi + disposal
      background.js     ← canvas vinyl reaktif (pointer + scroll momentum)
      scroll.js         ← sinkronisasi Lenis <-> ScrollTrigger
      borders.js        ← scrub ring, ekspansi bingkai, pin cerita
      reveal.js         ← reveal IntersectionObserver + aktivasi timeline
      pointer.js        ← kursor trailing, tombol magnetik, spotlight kartu
  img/                  ← foto WebP + og.jpg
  ornaments/            ← mask mandala WebP (dari assets/svgs)
  svgs/                 ← sumber SVG ornamen Islami
  music.mp3             ← musik latar
.nojekyll
.gitignore
README.md
```

Folder `.opencode/`, `TODO.md`, `public/`, dan file MP3 sumber duplikat sengaja tidak
ikut dalam repo (lihat `.gitignore`).

---

## 2. Mengedit konten (tanpa coding)

Buka **`assets/js/config/wedding.js`**. Semua data pernikahan ada di objek `WEDDING`.

| Bagian                           | Fungsi                                                                 |
| -------------------------------- | ---------------------------------------------------------------------- |
| `couple.groom` / `couple.bride`  | Nama panggilan, nama lengkap, orang tua, Instagram, foto               |
| `event.dateISO` / `event.endISO` | Tanggal & jam akad/resepsi (format ISO 8601, `+07:00` = WIB)           |
| `event.venue`                    | Nama gedung, alamat, link Google Maps, URL pratinjau peta (`mapEmbed`) |
| `gift.accounts`                  | Rekening (`bank`, `number`, `holder`)                                  |
| `whatsapp`                       | Nomor WhatsApp mempelai (`628…` atau `08…`)                            |
| `verse`                          | Ayat, terjemahan, dan sumber                                           |
| `story`                          | Linimasa hubungan (`year`, `title`, `text`)                            |
| `gallery`                        | Foto (`src`, `alt`, `w`, `h`, `caption`)                               |
| `chapters`                       | Tema warna (`theme`), judul, dan teks pengantar tiap chapter           |
| `nav`                            | Item dock bawah                                                        |
| `motion`                         | URL CDN, parameter Lenis, canvas, dan scrub                            |

### Mengganti foto & ornamen

- Timpa file di `assets/img/` dengan nama yang sama, atau ubah `photo`/`gallery[].src`.
- Ornamen mandala dipakai dari `assets/ornaments/` (ganti path di `assets.ornaments`).
  File sumber SVG berada di `assets/svgs/`.
- Ornamen garis (bintang-8, arch, burst, bunga, vine, sudut, lattice) dirender inline
  oleh `assets/js/components/ornament.js` dan muncul ("emerge") saat discroll —
  ukuran/posisi per chapter ada di `assets/css/chapters.css` (`.ornament--*`).
- Pratinjau peta lokasi resepsi memakai iframe `output=embed` tanpa API key; ganti
  URL-nya di `event.venue.mapEmbed`.

### Mengganti tema

Warna, skala tipografi, dan spesifikasi bingkai konsentris ada di **`assets/css/tokens.css`**.
Setiap chapter mendapat token sendiri lewat kelas `.theme-ink`, `.theme-ivory`,
`.theme-linen`, `.theme-gold`, `.theme-paper`, `.theme-hero`, `.theme-closing`.

---

## 3. Routing & personalisasi

| Route        | Chapter               |
| ------------ | --------------------- |
| `#/hero`     | Album cover / hero    |
| `#/verse`    | Ayat & doa            |
| `#/mempelai` | Profil mempelai       |
| `#/hitung`   | Hitung mundur         |
| `#/acara`    | Akad & resepsi        |
| `#/cerita`   | Linimasa hubungan     |
| `#/galeri`   | Galeri foto           |
| `#/hadiah`   | Amplop digital        |
| `#/rsvp`     | Form RSVP & buku tamu |
| `#/penutup`  | Penutup               |

### Link tamu

Tambahkan `?to=` pada URL (query **sebelum** hash). Nama tamu muncul di cover dan
otomatis mengisi kolom nama RSVP.

```
https://undangan-triwidi.fubar3-14is42.workers.dev/?to=Bapak%20Andi%20Wijaya
https://undangan-triwidi.fubar3-14is42.workers.dev/?to=Ibu+Sari#/galeri
```

- Spasi boleh `%20` atau `+`; karakter `&` ditulis `%26`.
- Nama dibatasi 60 karakter dan dibersihkan dari karakter berbahaya.
- Tanpa parameter, cover menampilkan **“Tamu Undangan”**.

---

## 4. Menjalankan lokal

ES modules butuh HTTP (tidak bisa lewat `file://`):

```bash
cd "undangan koplak"
python3 -m http.server 4173
```

Buka `http://127.0.0.1:4173/?to=Bapak+Andi`.

---

## 5. Deploy (Cloudflare Workers)

Situs ini statis (tanpa backend, tanpa build step), jadi cukup diunggah sebagai
static assets:

```bash
npx wrangler deploy
```

- Konfigurasi ada di **`wrangler.jsonc`** (`name: undangan-triwidi`,
  `assets.directory: "."`). Ganti `name` untuk mengganti label subdomain.
- File yang tidak ikut diunggah diatur di **`.assetsignore`** (`.git`, `.wrangler`,
  `assets/svgs`, duplikat mp3, dan file tooling lain).
- URL produksi:
  <https://undangan-triwidi.fubar3-14is42.workers.dev>
- Domain sendiri: **Workers & Pages → Settings → Domains & Routes → Add custom
  domain** (DNS domain harus di Cloudflare).

Catatan: Workers static assets membalas permintaan `Range` dengan `200` + file penuh
(bukan `206`). Audio latar sudah dipangkas ke paruh pertama (2:58 dari 6:06) dan
dikompres mono 64 kbps (~1,4 MB), jadi loop-nya cepat dan hemat data. Bila masih ada
masalah pemutaran di Safari, pindah ke Cloudflare Pages.

### Alternatif: GitHub Pages

Repo: <https://github.com/fubaris42/undangan-pernikahan>

1. Buka **Settings → Pages**.
2. **Source:** pilih **Deploy from a branch**.
3. **Branch:** `main`, **Folder:** `/ (root)`, lalu **Save**.
4. Tunggu 1–3 menit dan buka
   `https://fubaris42.github.io/undangan-pernikahan/`.

Tidak perlu workflow CI, Node, atau Cloudflare Worker.

---

## 6. Catatan penting

### Buku tamu bersifat lokal

Ucapan RSVP disimpan di **localStorage browser tamu** dan hanya tampil di perangkat itu.
Tamu lain tidak melihatnya, dan mempelai tidak menerimanya otomatis. Konfirmasi yang
benar-benar sampai adalah tombol **Kirim via WhatsApp**. Buku tamu bersama membutuhkan
backend (di luar cakupan situs statis ini).

### Preview WhatsApp / media sosial

`<title>`, `og:title`, `og:description`, dan `og:image` di `index.html` masih contoh.
Untuk preview yang benar:

1. Ganti `<title>` dan `og:title`.
2. Ganti `og:description`.
3. Ganti `og:image` menjadi URL **absolut**, misalnya
   `https://fubaris42.github.io/undangan-pernikahan/assets/img/og.jpg`.

### Mode gelap browser / Dark Reader

Palet asli situs adalah ink + ivory + emas + acid. Ekstensi seperti **Dark Reader**
dapat membalik warna dan membuat preview terlihat berbeda. Nonaktifkan ekstensi tersebut
untuk domain undangan agar tampilan sesuai desain.

### Foto & musik

- Foto di `assets/img/` adalah **placeholder** dari Unsplash; ganti dengan foto Anda.
- Komposisi Mozart public domain, tetapi **rekaman** bisa memiliki hak sendiri.
  Pastikan Anda memakai rekaman berlisensi sebelum publikasi.

### Privasi

Jangan menaruh rekening asli di repo publik jika tidak ingin terlihat. Nomor rekening
di versi ini adalah contoh dan tidak valid.

---

## 7. Verifikasi yang sudah dilakukan

- axe-core WCAG 2.1 A/AA: **0 violation** (cover + seluruh chapter).
- Tidak ada error console, tidak ada request 404 pada pemuatan normal.
- Lenis + GSAP termuat, 13 ScrollTrigger aktif; disposal menghapus semuanya dan
  inisialisasi ulang berjalan bersih saat `pagehide`/`pageshow`.
- Hash deep link `#/rsvp` dan `#/galeri` membuka chapter yang benar tanpa 404.
- Clipboard rekening/alamat (termasuk fallback `execCommand`), unduhan `.ics`,
  lightbox (Escape/panah/swipe/klik luar), RSVP + persistensi localStorage.
- `prefers-reduced-motion`: cover terbuka instan, semua konten terlihat, tanpa Lenis/GSAP.
- Tidak ada overflow horizontal pada lebar 320, 375, 390, 768, 1024, dan 1440 px.
