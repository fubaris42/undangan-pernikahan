/* ============================================================
   WEDDING CONFIG — all editable content, chapter themes, and
   motion parameters live here. Edit values, never the shape.
   ============================================================ */
export const WEDDING = {
  meta: {
    title: "KOPLAK & WANITA — Undangan Pernikahan",
    description:
      "Undangan pernikahan KOPLAK & WANITA — Sabtu, 12 Desember 2026, Yogyakarta.",
    themeColor: "#14110D",
    credit: "Undangan Digital · 2026 Built with love by otong",
  },

  music: "assets/music.mp3",
  whatsapp: "6281234567890", // international format, digits only (08… is also accepted)

  /* Islamic mandala ornaments (optimized WebP masks from assets/svgs). */
  assets: {
    ornaments: {
      cover: "assets/ornaments/g909.webp",
      verse: "assets/ornaments/g912.webp",
      closing: "assets/ornaments/g914.webp",
    },
  },

  couple: {
    groom: {
      nick: "Koplak",
      initial: "K",
      full: "KOPLAK",
      parents: "Bapak Koplak Senior & Ibu Koplakah",
      instagram: "https://instagram.com/trl_widi",
      instagramHandle: "@trl_widi",
      photo: "assets/img/groom.webp",
      photoAlt: "Potret  KOPLAK",
    },
    bride: {
      nick: "WANITA",
      initial: "W",
      full: "WANITA",
      parents: "Bapak WANITA Senior & Ibu WANITA",
      instagram: "https://instagram.com/a.taqiyy",
      instagramHandle: "@a.taqiyy",
      photo: "assets/img/bride.webp",
      photoAlt: "Potret WANITA",
    },
  },

  event: {
    dateISO: "2026-12-12T08:00:00+07:00",
    endISO: "2026-12-12T15:00:00+07:00",
    dayName: "Sabtu",
    fullDate: "12 Desember 2026",
    shortDate: "12.12.26",
    coverDate: "12 . 12 . 2026",
    city: "Yogyakarta",
    timezone: "WIB",
    akad: { time: "08.00" },
    resepsi: { time: "11.00 – 15.00" },
    venue: {
      name: "Pendopo Agung Royal Ambarrukmo",
      address:
        "Jl. Laksda Adisucipto No. 81, Caturtunggal, Depok, Sleman, Yogyakarta 55281",
      maps: "https://www.google.com/maps/search/?api=1&query=Royal+Ambarrukmo+Yogyakarta",
      /* Pratinjau peta tanpa API key (output=embed). */
      mapEmbed:
        "https://maps.google.com/maps?q=Pendopo+Agung+Royal+Ambarrukmo+Yogyakarta&z=16&hl=id&output=embed",
    },
  },

  verse: {
    arabic:
      "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ",
    translation:
      "“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berpikir.”",
    source: "QS. Ar-Rum: 21",
  },

  story: [
    {
      year: "2019",
      title: "Pertemuan pertama",
      text: "Berawal dari obrolan singkat di sebuah acara kampus, tanpa tahu bahwa percakapan itu akan menjadi awal dari segalanya.",
    },
    {
      year: "2022",
      title: "Tumbuh bersama",
      text: "Melewati jarak, waktu, dan versi terbaik dari diri masing-masing — kami belajar bahwa pulang bukan soal tempat, melainkan orang.",
    },
    {
      year: "2025",
      title: "Lamaran",
      text: "Di hadapan keluarga, sebuah janji diucapkan dengan sederhana namun sungguh-sungguh: melangkah bersama, selamanya.",
    },
    {
      year: "2026",
      title: "Menikah",
      text: "Dan pada hari yang telah lama kami doakan, kami mengucap ijab kabul — memulai babak baru sebagai satu keluarga.",
    },
  ],

  gallery: [
    {
      src: "assets/img/g1.webp",
      alt: "Cincin pernikahan di tangan kedua mempelai",
      w: 900,
      h: 600,
      caption: "Janji yang diikat",
    },
    {
      src: "assets/img/g2.webp",
      alt: "Meja resepsi dengan dekorasi bunga dan taplak linen",
      w: 900,
      h: 600,
      caption: "Meja untuk berbagi",
    },
    {
      src: "assets/img/g3.webp",
      alt: "KOPLAK dan WANITA berdiri bersama di tengah hutan musim gugur",
      w: 900,
      h: 600,
      caption: "Langkah bersama",
    },
    {
      src: "assets/img/g4.webp",
      alt: "Dekorasi meja dengan bunga segar dan lilin",
      w: 900,
      h: 1350,
      caption: "Detail yang kami siapkan",
    },
    {
      src: "assets/img/g5.webp",
      alt: "Buket bunga pada lengkungan kain di taman",
      w: 900,
      h: 601,
      caption: "Bunga untuk sebuah janji",
    },
    {
      src: "assets/img/g6.webp",
      alt: "Dua cincin di atas kain renda",
      w: 900,
      h: 600,
      caption: "Detail kecil, makna besar",
    },
  ],

  gift: {
    accounts: [
      { bank: "Bank BCA", number: "1234567890", holder: "KOPLAK" },
      { bank: "Bank Mandiri", number: "0987654321", holder: "WANITA" },
    ],
  },

  /* Chapter themes + copy. Themes map to .theme-* in tokens.css. */
  chapters: {
    hero: {
      theme: "hero",
      index: "01",
      side: "The Wedding Of",
      eyebrow: "The Wedding Of",
    },
    verse: {
      theme: "ivory",
      index: "02",
      side: "Ayat & Doa",
      eyebrow: "Bismillahirrahmanirrahim",
    },
    mempelai: {
      theme: "linen",
      index: "03",
      side: "Mempelai",
      eyebrow: "Mempelai",
      title: "Dua hati, satu tujuan",
      lede: "Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami.",
    },
    hitung: {
      theme: "gold",
      index: "04",
      side: "Hitung Mundur",
      eyebrow: "Menuju Hari Bahagia",
      title: "Kami menghitung hari",
      lede: "Setiap detik membawa kami lebih dekat pada janji suci. Kami menantikan doa dan kehadiran Anda.",
    },
    acara: {
      theme: "paper",
      index: "05",
      side: "Rangkaian Acara",
      eyebrow: "Rangkaian Acara",
      title: "Mari berbagi kebahagiaan",
      lede: "Dengan penuh rasa syukur, kami mengundang Anda untuk hadir pada rangkaian acara pernikahan kami.",
    },
    cerita: {
      theme: "ink",
      index: "06",
      side: "Perjalanan Kami",
      eyebrow: "Perjalanan Kami",
      title: "Cerita yang menuntun pulang",
      lede: "Bukan pertemuan yang kebetulan, melainkan takdir yang dipeluk dengan sabar — hingga akhirnya kami memilih untuk berjalan bersama.",
    },
    galeri: {
      theme: "ivory",
      index: "07",
      side: "Galeri",
      eyebrow: "Galeri",
      title: "Potongan kenangan",
      lede: "Sekelumit momen yang kami simpan rapi — sebelum hari besar tiba.",
    },
    hadiah: {
      theme: "linen",
      index: "08",
      side: "Tanda Kasih",
      eyebrow: "Tanda Kasih",
      title: "Amplop digital",
      lede: "Kehadiran dan doa Anda adalah hadiah terindah. Namun bila ingin berbagi tanda kasih, kami menyediakan kanal berikut dengan penuh rasa terima kasih.",
    },
    rsvp: {
      theme: "paper",
      index: "09",
      side: "Konfirmasi Kehadiran",
      eyebrow: "Konfirmasi Kehadiran",
      title: "Sampaikan doa & kabar",
      lede: "Kehadiran Anda akan membuat hari kami semakin lengkap. Mohon konfirmasi sebelum hari acara.",
    },
    penutup: {
      theme: "closing",
      index: "10",
      side: "Terima Kasih",
      eyebrow: "Terima Kasih",
      title: "Sebuah kehormatan bagi kami",
    },
  },

  nav: [
    { id: "hero", label: "Beranda", icon: "home" },
    { id: "mempelai", label: "Mempelai", icon: "users" },
    { id: "acara", label: "Acara", icon: "calendar" },
    { id: "hadiah", label: "Hadiah", icon: "gift" },
    { id: "rsvp", label: "RSVP", icon: "send" },
  ],

  /* Motion system parameters (no hardcoded values in modules). */
  motion: {
    reducedQuery: "(prefers-reduced-motion: reduce)",
    cdn: {
      gsap: "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js",
      scrollTrigger:
        "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js",
      lenis: "https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.min.js",
    },
    lenis: {
      duration: 1.15,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      smoothWheel: true,
      syncTouch: false,
    },
    grooves: {
      ringCount: 15,
      spacing: 48,
      maxDpr: 1.75,
      stroke: "rgba(216,178,76,0.22)",
      strokeActive: "rgba(216,255,62,0.28)",
      pointerEase: 0.085,
      velocityEase: 0.12,
      baseSpeed: 0.00035,
      scrollBoost: 0.55,
      pointerSpread: 0.1,
    },
    scroll: {
      heroScaleFrom: 0.72,
      heroScaleTo: 1.18,
      heroRotate: 35,
      closingScaleFrom: 0.86,
      closingScaleTo: 1.12,
      storyRingRotation: 160,
      storyRingScale: 1.1,
    },
  },
};

export default WEDDING;
