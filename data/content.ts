export type NoteColor = "rose" | "sage" | "butter" | "sky" | "lilac";

export type Catatan = {
  warna: NoteColor;
  emoji: string;
  semangat: string;
  gombal: string;
};

export type PolaroidItem = {
  emoji: string;
  caption: string;
  detail: string;
  foto?: string;
};

export type Content = {
  nama: string;
  pengirim: string;
  halamanAwal: {
    judul: string;
    pembuka: string;
    tempelan: string;
    captionPolaroid: string;
  };
  catatanSection: {
    judul: string;
    ajakan: string;
  };
  catatanSemangat: Catatan[];
  polaroidSection: {
    judul: string;
    ajakan: string;
  };
  polaroid: PolaroidItem[];
  surat: {
    judul: string;
    ajakan: string;
    petunjuk: string;
    paragraf: string[];
    tandaTangan: string;
    lipatLagi: string;
    tampilkanSemua: string;
  };
  penutup: {
    judul: string;
    teks: string;
    tombol: string;
    pesan: string;
    footer: string;
  };
};

export const content: Content = {
  nama: "Vanka",
  pengirim: "Faidh",
  halamanAwal: {
    judul: "Hai, Vanka",
    pembuka:
      "Selamat datang di buku kecil yang aku bikin khusus buat kamu. Nggak ada yang mewah di sini — cuma catatan semangat, beberapa polaroid, dan satu surat yang aku selipkan diam-diam.",
    tempelan: "pelan-pelan aja bacanya, halaman ini nggak bakal ke mana-mana kok",
    captionPolaroid: "vanka, versi hari ini",
  },
  catatanSection: {
    judul: "Catatan Semangat",
    ajakan:
      "Kalau lagi butuh dorongan kecil, tarik satu catatan dari tumpukan ini.",
  },
  catatanSemangat: [
    {
      warna: "rose",
      emoji: "🌷",
      semangat: "Kamu udah sejauh ini, dan itu bukan hal kecil.",
      gombal:
        "Aku kagum sama orang yang sekuat itu. Kebetulan, orangnya kamu.",
    },
    {
      warna: "sage",
      emoji: "🍵",
      semangat: "Jangan lupa minum air putih dan istirahat sebentar.",
      gombal:
        "Soalnya aku nggak mau kamu dehidrasi, apalagi sampai lupa ada aku.",
    },
    {
      warna: "butter",
      emoji: "🌤️",
      semangat: "Hari yang berat bukan berarti kamu lemah.",
      gombal:
        "Kamu bikin hari orang lain lebih terang. Termasuk hariku, tiap hari.",
    },
    {
      warna: "sky",
      emoji: "🫧",
      semangat: "Capek boleh, kok. Nggak harus selalu kuat.",
      gombal: "Yang nggak boleh itu lupa kalau ada yang mikirin kamu.",
    },
    {
      warna: "lilac",
      emoji: "✨",
      semangat: "Hal kecil yang kamu lakuin hari ini tetap berarti.",
      gombal:
        "Dan kalau kamu belum sadar betapa berharganya kamu, aku siap ngasih tahu tiap hari.",
    },
    {
      warna: "rose",
      emoji: "🍓",
      semangat: "Kalau hari ini kurang baik, besok kita coba lagi ya.",
      gombal:
        "Tenang, aku masih di sini. Eh, maksudnya... semangatnya masih di sini.",
    },
    {
      warna: "sage",
      emoji: "🌱",
      semangat: "Nggak harus buru-buru, proses kamu itu valid.",
      gombal:
        "Lihat kamu berusaha pelan-pelan itu jadi hal favoritku hari ini.",
    },
    {
      warna: "butter",
      emoji: "🌟",
      semangat: "Kamu lebih hebat dari yang kamu kira.",
      gombal:
        "Aku udah sering bilang itu di kepala, sekarang aku tulis biar kamu percaya.",
    },
    {
      warna: "sky",
      emoji: "☁️",
      semangat: "Tarik napas dulu. Nggak semua harus selesai hari ini.",
      gombal: "Sisanya bisa kita pikirin sambil ngobrol, kalau kamu mau.",
    },
    {
      warna: "lilac",
      emoji: "💌",
      semangat: "Terima kasih udah jadi kamu.",
      gombal:
        "Serius, versi paling imut dari kamu ya kamu yang sekarang.",
    },
  ],
  polaroidSection: {
    judul: "Beberapa Hal Kecil Tentang Kamu",
    ajakan: "Pencet polaroidnya, ada catatan kecil di belakangnya.",
  },
  polaroid: [
    {
      emoji: "😊",
      caption: "senyum kamu",
      detail:
        "Senyum kamu tuh jenis yang bikin orang ikut senyum tanpa sadar. Termasuk aku, berkali-kali.",
    },
    {
      emoji: "🎧",
      caption: "cara kamu cerita",
      detail:
        "Kalau kamu lagi semangat cerita sesuatu, matanya ikut bicara. Jujur, itu favoritku.",
    },
    {
      emoji: "🌼",
      caption: "baiknya kamu",
      detail:
        "Kamu perhatian ke hal-hal kecil yang sering dilewatin orang lain. Itu langka, tahu.",
    },
    {
      emoji: "🤭",
      caption: "pas ketawa",
      detail:
        "Ketawa kamu nggak bisa dipalsuin. Lucu, jujur, dan bikin hari biasa jadi rame.",
    },
  ],
  surat: {
    judul: "Surat Kecil yang Aku Selipkan",
    ajakan: "Psst... ada surat di kantong ini.",
    petunjuk: "tekan amplopnya buat buka",
    paragraf: [
      "Hai Vanka,",
      "Aku nggak pandai ngomong langsung, jadi aku tulis aja di sini.",
      "Makasih ya udah jadi orang yang baik sekaligus lucu. Dua-duanya sekaligus itu sebenernya nggak adil, tapi ya sudah.",
      "Semoga hari-harimu diwarnai hal-hal yang bikin kamu ketawa. Kalau ada yang bikin berat, ingat aja ada aku yang siap dengerin.",
      'Dan kalau suatu hari kamu nanya, "ini gombal atau serius?" — jawabannya: sedikit dua-duanya.',
    ],
    tandaTangan: "Faidh",
    lipatLagi: "lipat lagi",
    tampilkanSemua: "tampilkan semua",
  },
  penutup: {
    judul: "Sampai di Halaman Terakhir",
    teks: "Segitu dulu buku kecilnya. Semoga habis baca ini harimu jadi sedikit lebih ringan, ya.",
    tombol: "Satu pesan lagi",
    pesan:
      "Kamu itu alasan bagus buat seseorang (baca: aku) rajin bikin hal-hal lucu. Semoga harimu semanis senyum kamu.",
    footer: "Dibuat pelan-pelan, penuh niat baik — buat Vanka",
  },
};
