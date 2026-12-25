/* ============================================================
   config.js : pengaturan utama website.
   Ubah isi di dalam tanda kutip. Tidak perlu menyentuh script.js.
   ============================================================ */
window.NOVEL_CONFIG = {

  /* ---------- Identitas novel ---------- */
  title:      "Lullaby for the Crown",
  titleLines: ["Lullaby", "for the", "Crown"],        // cara judul dipenggal di layar pembuka dan sampul
  author:     "Vaneshia",
  tagline:    "A novel of one candle, two sisters, and a hungry land",
  quote:      { text: "Tidurlah, gandum kecil, malam belum tua,\nangin menghitung bulirmu, satu, dua.", source: "" },
  ending:     "Lilin menyala hanya untuk yang hidup.",

  /* ---------- Gambar utama ---------- */
  images: {
    cover:      "assets/images/cover.webp",
    titleScene: "assets/images/scenes/x_night.webp",
    menuScene:  "assets/images/scenes/x_archive.webp"
  },

  /* Letak objek utama gambar adegan dari kiri ke kanan (0 = kiri, 50 = tengah, 100 = kanan).
     Di layar sempit, bagian inilah yang dijaga tetap terlihat. Yang tidak disebut dianggap 50. */
  focus: {
    s01:54, s02:53, s04:46, s05:52, s08:55, s09:62, s10:56, s11:42, s12:47, s12b:56,
    s13:46, s14:57, s15:47, s16:55, s17:54, s18:52, s20:48, s21:58, s22:57, s23:40,
    s24:45, s25:62, s26:42, s27:48, s28:42, s31:47, s32:62, s33:24, s34:62, s37:47,
    s39:55, s40:48, s42:46, s43:55, s44:54, s45:52, x_archive:30, x_harbor:45, x_night:54, x_snow:52
  },

  /* ---------- Musik ----------
     Untuk mengganti lagu: taruh berkas mp3 di assets/audio/ lalu ganti alamatnya di sini.
     Bagian cerita memilih musiknya lewat "music" di data/chapters.js. */
  music: {
    theme: "assets/audio/lullaby.mp3",       // LAGU UTAMA website
    box:   "assets/audio/music-box.mp3",     // kotak musik: layar pembuka dan adegan lagu pengantar tidur
    dread: "assets/audio/music-dread.mp3",   // adegan mencekam
    grief: "assets/audio/music-grief.mp3"    // adegan duka
  },
  openingMusic: "box",      // musik di layar pembuka
  menuMusic:    "theme",    // musik di semua halaman menu

  ambient: {
    rain:  "assets/audio/ambient-rain.mp3",
    wind:  "assets/audio/ambient-wind.mp3",
    fire:  "assets/audio/ambient-fire.mp3",
    drip:  "assets/audio/ambient-drip.mp3",
    night: "assets/audio/ambient-night.mp3"
  },
  sfx: {
    page:  "assets/audio/sfx-page.mp3",
    type:  ["assets/audio/sfx-type1.mp3", "assets/audio/sfx-type2.mp3", "assets/audio/sfx-type3.mp3"],
    seal:  "assets/audio/sfx-seal.mp3",
    relic: "assets/audio/sfx-relic.mp3",
    realm: "assets/audio/sfx-realm.mp3",
    click: "assets/audio/sfx-click.mp3",
    open:  "assets/audio/sfx-open.mp3",
    light: "assets/audio/sfx-light.mp3"
  },

  /* ---------- Cara membaca ---------- */
  showPassageLabels: true,     // true = tampilkan "Prolog", "Bab 1", ... di atas judul bab
  lockCharacters: true,        // true = tokoh muncul mengikuti cerita, false = semua tokoh langsung terlihat
  plainGroup: "Also Among the Named",   // judul kelompok untuk tokoh yang belum punya gambar
  authorsLantern: true,        // true = ada saklar "Author's Lantern" di pengaturan untuk membuka semua relik dan tempat
  wordsPerMinute: 200,         // dipakai untuk menghitung perkiraan waktu membaca

  /* ---------- Pengaturan awal pembaca baru ---------- */
  defaults: {
    mode: "book",              // book | scroll | typewriter
    theme: "candle",           // candle (ruang gelap, kertas tua) | dark | sepia | light
    fontSize: 19,              // piksel, 15 sampai 28
    typeSpeed: 55,             // huruf per detik
    music: 60, ambient: 45, effects: 70,
    muted: false, reducedMotion: false
  },
  storageKey: "lullaby-for-the-crown"   // nama simpanan di peramban, jangan diganti setelah terbit
};
