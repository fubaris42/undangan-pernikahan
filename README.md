# Undangan Pernikahan Digital — Arya & Sekar

Undangan satu halaman, tanpa backend, siap dipasang di **GitHub Pages**.
Seluruh data pernikahan diatur dari satu objek `WEDDING_CONFIG` di dalam `index.html`.

> **Data di halaman ini masih contoh.** Nama, orang tua, tanggal, venue, nomor rekening,
> dan nomor WhatsApp wajib diganti sebelum dibagikan. Nomor rekening contoh **jangan**
> digunakan untuk transfer.

---

## 1. Struktur file

```
index.html                 ← seluruh halaman, CSS, dan JavaScript
assets/
  img/                     ← foto WebP (hero, mempelai, galeri, penutup) + og.jpg
  ornaments/               ← ornamen mandala WebP (mask dekoratif)
  music.mp3                ← musik latar (ganti dengan lagu pilihan Anda)
  svgs/                    ← sumber SVG ornamen (tidak dipakai langsung)
README.md
.nojekyll                  ← agar GitHub Pages tidak memproses situs lewat Jekyll
```

File `assets/svgs/` dan file MP3 asli bernama panjang hanya sumber; tidak wajib diunggah.
Yang dipakai halaman: `index.html`, folder `assets/img`, `assets/ornaments`, dan `assets/music.mp3`.

---

## 2. Cara mengedit data (tanpa coding)

Buka `index.html` dengan editor teks apa pun (Notepad, VS Code, TextEdit), lalu cari:

```js
const WEDDING_CONFIG = {
```

Semua yang perlu diubah ada di dalam kurung kurawal tersebut. Jangan mengubah nama
properti (misalnya `event.dateISO`); cukup ubah nilainya di antara tanda kutip.

### Data penting

| Bagian | Arti | Contoh |
|---|---|---|
| `couple.groom.nick` | Nama panggilan pria | `'Arya'` |
| `couple.groom.full` | Nama lengkap pria | `'Arya Daniswara'` |
| `couple.groom.parents` | Orang tua pria | `'Bapak ... & Ibu ...'` |
| `couple.bride.*` | Data wanita | sama seperti di atas |
| `event.dateISO` | Tanggal & jam akad (zona WIB) | `'2026-12-12T08:00:00+07:00'` |
| `event.endISO` | Jam selesai resepsi | `'2026-12-12T15:00:00+07:00'` |
| `event.dayName` | Nama hari | `'Sabtu'` |
| `event.fullDate` | Tanggal tampil | `'12 Desember 2026'` |
| `event.coverDate` | Tanggal di cover | `'12 . 12 . 2026'` |
| `event.akad.time` / `event.resepsi.time` | Jam acara | `'08.00'` / `'11.00 – 15.00'` |
| `event.venue.name` | Nama gedung | `'Pendopo Agung Royal Ambarrukmo'` |
| `event.venue.address` | Alamat lengkap | `'Jl. ...'` |
| `event.venue.maps` | Link Google Maps | `'https://maps.google.com/?q=...'` |
| `whatsapp` | Nomor WA mempelai | `'6281234567890'` (tanpa +, spasi, atau tanda hubung) |
| `gift.accounts` | Rekening | `bank`, `number`, `holder` |
| `verse` | Ayat & terjemahan | teks Arab, terjemahan, sumber |
| `story` | Linimasa | `year`, `title`, `text` (boleh ditambah/dikurangi) |
| `gallery` | Foto galeri | `src`, `alt`, `w`, `h`, `caption` |
| `music` | Path musik | `'assets/music.mp3'` |

> `dateISO` memakai format ISO 8601. `+07:00` adalah WIB. Jika venue di zona lain,
> ganti offset-nya (mis. `+08:00` untuk WITA). Hitung mundur dan file kalender
> mengikuti nilai ini.

### Mengganti foto

Cara paling mudah: timpa file di `assets/img/` dengan nama yang sama
(`hero.webp`, `groom.webp`, `bride.webp`, `g1.webp`–`g6.webp`, `closing.webp`).
Gunakan foto berformat WebP/JPEG berukuran wajar (lebar 900–1600 px). Jika memakai
nama file baru, sesuaikan juga `couple.groom.photo`, `couple.bride.photo`, dan
`gallery[].src` di `WEDDING_CONFIG`.

### Mengganti musik

Timpa `assets/music.mp3` dengan lagu Anda (MP3). Musik mulai otomatis saat tamu
menekan **Buka Undangan**. Jika browser memblokir autoplay, tombol bulat di kanan atas
bisa dipakai untuk menyalakan/mematikan. Jika file gagal dimuat, tombolnya otomatis
disembunyikan tanpa error.

---

## 3. Link personalisasi tamu

Tambahkan `?to=` pada URL. Nama akan muncul di cover dan otomatis mengisi kolom nama RSVP.

```
https://username.github.io/undangan/?to=Bapak%20Andi%20Wijaya
https://username.github.io/undangan/?to=Ibu+Sari+%26+Keluarga
```

- Spasi boleh ditulis `%20` atau `+`.
- Karakter `&` harus ditulis `%26` di dalam URL.
- Nama dibatasi 60 karakter dan dibersihkan dari karakter berbahaya.
- Tanpa parameter, cover menampilkan **“Tamu Undangan”**.

Contoh pesan WhatsApp:

> Selamat datang di undangan pernikahan Arya & Sekar.
> Silakan buka tautan berikut: https://username.github.io/undangan/?to=Nama+Tamu

---

## 4. Deploy ke GitHub Pages

### Cara web (tanpa terminal)

1. Buat akun GitHub dan repositori baru, misalnya `undangan`.
2. Di repositori, klik **Add file → Upload files**.
3. Unggah `index.html`, folder `assets`, `.nojekyll` dan `README.md`.
   - Jangan unggah folder `.opencode` atau `TODO.md`.
   - Jika `.nojekyll` sulit diunggah, buat lewat **Add file → Create new file**,
     beri nama `.nojekyll`, biarkan kosong, lalu **Commit**.
4. Buka **Settings → Pages**.
5. Pada **Build and deployment → Source**, pilih **Deploy from a branch**.
6. Pilih branch **main**, folder **/ (root)**, lalu **Save**.
7. Tunggu 1–3 menit. Alamat situs muncul di halaman tersebut:
   `https://username.github.io/undangan/`.

### Cara terminal

```bash
git init
git add index.html assets README.md .nojekyll
git commit -m "Undangan pernikahan"
git branch -M main
git remote add origin https://github.com/USERNAME/undangan.git
git push -u origin main
```

Lalu aktifkan Pages seperti langkah 4–7 di atas.

### Domain sendiri (opsional)

Di **Settings → Pages → Custom domain**, isi domain (mis. `undangan.namadomain.com`),
lalu arahkan DNS `CNAME` ke `username.github.io`. GitHub akan membuat file `CNAME`.

---

## 5. Uji di komputer

```bash
cd "undangan koplak"
python3 -m http.server 4173
```

Buka `http://localhost:4173/?to=Nama+Tamu` di browser. Jangan membuka `index.html`
langsung lewat `file://` jika ingin menguji clipboard dan beberapa fitur browser.

---

## 6. Catatan penting

### Buku tamu bersifat lokal

Ucapan RSVP disimpan di **localStorage browser tamu** dan hanya tampil di perangkat
itu. Tamu lain tidak melihatnya, dan mempelai tidak menerimanya secara otomatis.
Karena GitHub Pages statis (tanpa server), konfirmasi yang benar-benar sampai adalah
tombol **Kirim via WhatsApp** yang membuka chat dengan nomor di `WEDDING_CONFIG`.
Jika ingin buku tamu yang dibagikan ke semua orang, perlu layanan backend
(mis. Firebase/Supabase) — di luar cakupan versi statis ini.

### Preview WhatsApp / media sosial

`<meta property="og:image">` dan `<title>` masih memakai contoh. Untuk preview yang
benar saat tautan dibagikan:

1. Ganti `<title>` dan `og:title` di bagian atas `index.html`.
2. Ganti `og:description`.
3. Ganti `og:image` menjadi URL **absolut**, misalnya
   `https://username.github.io/undangan/assets/img/hero.webp`.
4. Beberapa platform menyimpan cache preview; gunakan Facebook Sharing Debugger
   atau kirim ulang tautan untuk menyegarkan.

### Keamanan & privasi

- Nama tamu dari URL ditampilkan lewat `textContent`, bukan `innerHTML` — aman dari XSS.
- Ucapan buku tamu juga dirender dengan `textContent` dan dibatasi panjangnya.
- Jangan menaruh nomor rekening asli di repositori publik jika tidak ingin terlihat.
  Untuk undangan pribadi, gunakan repo privat + GitHub Pages (butuh akun yang sesuai)
  atau ganti rekening dengan instruksi menghubungi mempelai.
- Nomor rekening di versi ini adalah contoh dan tidak valid.

### Mode gelap browser / Dark Reader

Situs ini sengaja dirancang untuk **mode terang** (ivory + emas). Ekstensi seperti
**Dark Reader** dapat membalik seluruh warna sehingga preview terlihat cokelat gelap.
Itu bukan palet asli halaman. Nonaktifkan ekstensi tersebut untuk domain undangan
(atau untuk `localhost`) agar tampilan ivory yang dimaksud terlihat.

### Foto demo

Foto di `assets/img/` adalah **placeholder** dari Unsplash untuk memperlihatkan tata
letak. Ganti dengan foto Anda sendiri sebelum dibagikan. Lisensi Unsplash mengizinkan
penggunaan, tetapi foto pasangan sungguhan akan jauh lebih bermakna.

### Musik

Komposisi Mozart berstatus public domain, tetapi **rekaman** yang dipakai bisa memiliki
hak sendiri. Pastikan Anda memakai rekaman yang berlisensi atau bebas royalti sebelum
mempublikasikan.

### Aksesibilitas & performa

- Fokus keyboard terlihat, lightbox mendukung `Esc`, panah kiri/kanan, klik di luar,
  dan mengembalikan fokus ke foto asal.
- `prefers-reduced-motion` menonaktifkan animasi curtain, parallax ringan, dan rotasi.
- Foto galeri `loading="lazy"`, foto utama diprioritaskan, dan semua gambar punya
  dimensi eksplisit untuk mengurangi layout shift.
- Diuji pada lebar 320 px, 375 px, 390 px, 768 px, 1024 px, dan 1440 px tanpa overflow horizontal.
- Audit axe-core (WCAG 2.1 A/AA): **0 violation**.
- Tidak ada error console pada pemuatan normal; CLS terukur ±0.002.
- Ukuran `index.html` ±110 KB (≈27 KB gzip), di luar foto, font, dan musik.

---

## 7. Kustomisasi visual singkat

Token warna dan font ada di blok `:root` paling atas `<style>`:

```css
--ivory: #FAF8F5;
--linen: #F2EDE4;
--sand: #E4DCD0;
--ink: #242220;
--taupe: #6E685F;
--gold: #A68A56;
--gold-deep: #7A5E33;   /* teks emas kecil, aman kontras */
--gold-light: #C9B07A;  /* teks emas di latar gelap */
```

Font: **Cormorant Garamond** (judul) dan **Plus Jakarta Sans** (teks/UI), dimuat dari
Google Fonts. Untuk tampilan yang lebih tahan offline, unduh font dan ganti tautan
Google Fonts dengan `@font-face` lokal.

---

Dibuat sebagai undangan statis satu file. Selamat mempersiapkan hari bahagia. 🤍
