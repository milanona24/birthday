/* ==========================================================================
   KONFIGURASI — INI SATU-SATUNYA FILE YANG PERLU ANDA EDIT
   --------------------------------------------------------------------------
   Ganti semua teks di dalam tanda kutip "..." sesuai keinginan Anda.
   Jangan hapus tanda koma (,) di akhir baris dan jangan hapus kurung/kurawal.
   Jika ada bagian yang tidak ingin ditampilkan, kosongkan isinya
   (misalnya items: []), maka bagian itu otomatis disembunyikan.
   ========================================================================== */

window.GIFT_CONFIG = {
  /* ---------- Judul tab browser ---------- */
  pageTitle: "Hana birthday",

  /* ---------- Nama ---------- */
  recipientName: "Hana Nurfaizah",       // nama penerima hadiah
  senderName: "miyan",      // nama Anda

  /* ---------- Layar sampul (sebelum kejutan dibuka) ---------- */
  cover: {
    kicker: "Surat kecil untuk mu",
    title: "My hani bani sweties pyinces pyeties",
    button: "Buka beb"
  },

  /* ---------- Bagian paling atas setelah dibuka ---------- */
  hero: {
    chip: "Hadiah kecil untukmu",            // cth: "Happy Anniversary" / "Ulang Tahun ke-25"
    headline: "Happy Birthday bb,",         // nama penerima tampil di baris bawahnya
    subtitle: "Aku buatin ini dulu lewat web yaa, sisa nya nanti."
  },

  /* ---------- Penghitung hari ----------
     since   : tanggal mulai, format TAHUN-BULAN-TANGGAL (cth: "2024-02-14").
               Kosongkan ("") untuk menyembunyikan penghitung.
     label   : tulisan di bawah angka jika tanggal sudah lewat.
     labelBefore : tulisan jika tanggal masih di masa depan (hitung mundur). */
  counter: {
    since: "2025-09-27",
    label: "hari bersama kamu",
    labelBefore: "hari lagi menuju hari spesial kamu"
  },

  /* ---------- Surat / ucapan ---------- */
  letter: {
    title: "Sepucuk surat kecil",
    paragraphs: [
      "Hai Hana, ini aku buatkan sedikit surat soalnya kamu kan suka kata kata atau buatan yang tanpa uang kann. Dan Selamat Ulang Tahun yang ke-16 yaa Cantikku, aku doa kan kamu diberikan kesehatan selalu, panjang umur, di mudahkan jalan hidup kamu. Aku harap kamu bisa jaga kesehatan apalagi pola tidur dan makan kamu. Di umur 16 kamu ini aku harap kamu diberikan pertemanan yang sehat. Btw ini aku kasih kata kata lewat surat lewat web dulu yaaa. Wish U All The Best My Honey."
    ],
    signature: "dengan cowo engkau yang penuh cinta,",        // nama pengirim otomatis muncul di bawahnya

    /* Pita berjalan: kalimat-kalimat surat di atas bergeser terus di atas teks surat.
       marquee          : true = tampil, false = sembunyikan.
       marqueeSpeed     : 1 = normal, 2 = dua kali lebih cepat, 0.5 = lebih lambat.
       marqueeSeparator : penanda di antara kalimat (emoji atau simbol). */
    marquee: true,
    marqueeSpeed: 1,
    marqueeSeparator: "🍓"
  },

  /* ---------- Galeri foto ----------
     Cara mengganti foto:
       1. Taruh file foto Anda di folder  photos/  (cth: photos/kita-1.jpg)
       2. Di bawah, isi  src: "photos/kita-1.jpg"
     Selama src masih kosong ("") akan tampil gambar placeholder.
     Tambah/kurangi foto dengan menyalin atau menghapus satu blok { ... }, */
  gallery: {
    title: "Potret kecil kamu",
    subtitle: "Ketuk foto untuk memperbesar."
  },
  photos: [
    { src: "images/kita.jpg", caption: "Senyum nya kamu yang bikin aku jatuh cinta ", place: "Playtopia", date: "2025-04-26" },
    { src: "images/kamera.png", caption: "gaya nya kamu yang gemes",        place: "Blok M", date: "2025-12-07" },
    { src: "images/bunga.jpg", caption: "ur first flowers?",                place: "Taman Bango", date: "2025-01-18" },
    { src: "images/tidur.jpg", caption: "Bobo cebental",   place: "Bango", date: "2025-05-08" },
    { src: "images/pergi.jpg", caption: "Suka Berpergian",           place: "Perpustakaan Erasmus Huis", date: "2025-06-01" },
    { src: "images/waduk.jpg", caption: "inget ini hari apa?",              place: "Pondok Labu", date: "2025-02-21" }
  ],

  /* ---------- Perjalanan kita (linimasa) ---------- */
  moments: {
    title: "Momen yang kusimpan",
    subtitle: "Beberapa hal kecil yang ku tak mau kamu lupakan.",
    items: [
      { date: "2025-02-21", title: "First Hug",       text: "Inget ga first hug kita sebelum kita jadian? kalo mau inget aku pernah poto kamu dan aku taro di atas tuh. Itu momen jangan sampe di lupakan yaa." },
      { date: "2024-06-08", title: "First Love", text: "Masa sih kamu bisa melupakan ur first love, aku sih harapnya jangan sampe yaa!!. " },
      { date: "2026-12-07", title: "Janji kecil",       text: "ingat lah perkataan laki laki yang selalu bilang 'ill always choose u' HEHEHE" }
    ]
  },

  /* ---------- Alasan-alasan (kartu yang bisa diketuk) ---------- */
  reasons: {
    title: "Alasan aku sayang kamu",
    subtitle: "Ketuk kartunya satu per satu.",
    items: [
      "Kamu tuh selalu bisa sabar dan pengertian buat aku.",
      "Cuman kamu yang bikin aku bisa chat sebebas nya.",
      "Cara kamu peduli itu sangat sangat hangat dan tulus.",
      "Bareng kamu, hal kecil/biasa itu terasa istimewa.",
      "Kamu jadi dirimu sendiri, dan itu cukup banget buat aku."
    ]
  },

  /* ---------- Bagian penutup ---------- */
  finale: {
    title: "Satu hal lagi…",
    text: "Ada satu pesan kecil yang kusimpan di akhir.",
    button: "Buka pesan terakhir",
    secretMessage: "Aku sayang kamu. Hari ini, besok, dan selamanya.",
    confetti: ["💚", "🍓", "🌸", "✨", "🍵"]    // emoji yang berjatuhan
  },

  /* ---------- Musik (opsional) ----------
     Taruh file mp3 di folder photos/ atau folder baru, lalu isi cth: "musik/lagu.mp3".
     Kosongkan ("") jika tidak ingin ada musik. */
  musicSrc: "song/about you.mp3",

  /* ---------- Teks kaki halaman ---------- */
  footer: "Dibuat dengan miyan untuk orang yang kucinta",

  /* ---------- Mini game mesin capit ---------- */
  clawMachine: {
    title: "Ambil hadiah kecil untukmu",
    subtitle: "Geser capit ke kiri atau kanan, lalu coba ambil ci mila deh.",
    dropButton: "Ambil",
    hint: "Arahkan capit tepat di atas mila, lalu tekan tombol ambil.",
    missMessage: "Belum kena, bebebkuh!! coba geser agii bial miya bica nemenin bb.",
    winTitle: "Yeay, kamu berhasil, kamu emang pinter banget deh",
    winMessage: "Bebeb dapet ci miya dan satu pesan besar: Jangan buang ci miya ya, dia yang bica meyuk kamu cepuasnya cama nemenin bobo bial nyenyak bobo kamu. 💚",
    playAgainButton: "Main lagi"
  }
};