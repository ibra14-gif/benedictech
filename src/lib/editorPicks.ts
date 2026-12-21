export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Senin, 21 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "14 Saham Keluar FTSE Mulai Senin",
    ringkasan:
      "FTSE Russell mengeluarkan 14 saham Indonesia berkonsentrasi kepemilikan tinggi dari indeks globalnya, berlaku efektif sejak pembukaan perdagangan Senin ini, tanpa konstituen pengganti. BRIS di kapitalisasi besar, MTEL dan TBIG di menengah, MAPI dan TKIM di kecil, sembilan sisanya kapitalisasi mikro.",
    kenapaPenting:
      "Keluar dari indeks bukan berarti delisting, tetapi dana pasif yang mengikuti FTSE harus menyesuaikan portofolio. Indonesia tetap Secondary Emerging Market, dan peninjauan Maret 2027 menjadi ujian reformasi transparansi kepemilikan, di hari yang sama suku bunga Jepang 1,5 persen mulai berlaku.",
    slug: "ftse-russell-coret-14-saham-indonesia-efektif-senin-bunga-jepang-15-persen",
  },
  {
    no: 2,
    judul: "Anthropic Batasi Claude untuk Riset LLM",
    ringkasan:
      "Mulai model Opus berikutnya, Anthropic memblokir Claude untuk riset pretraining LLM, mencakup data, tokenizer, arsitektur, optimizer, dan scaling. Alasannya, teknik compute multiplier dapat memangkas separuh chip yang dibutuhkan untuk melatih model setara.",
    kenapaPenting:
      "Model riset internal Anthropic dikecualikan, dan itu yang memicu protes peneliti, Jensen Huang, dan Elon Musk. Bagi startup dan peneliti AI, ketergantungan pada satu model frontier kini membawa risiko kebijakan yang nyata.",
    slug: "anthropic-batasi-claude-riset-pretraining-llm-diprotes-nvidia-dan-musk",
  },
  {
    no: 3,
    judul: "Stipendium Hungaricum Tutup 15 Januari",
    ringkasan:
      "Pendaftaran beasiswa pemerintah Hungaria Stipendium Hungaricum 2027/2028 ditutup 15 Januari 2027 pukul 14.00 CET. Indonesia termasuk mitra pengirim untuk S1, S2, dan master satu jenjang, dengan kuliah gratis, tunjangan bulanan, dan kontribusi akomodasi.",
    kenapaPenting:
      "Dokumen resmi menegaskan fasilitas itu hanya kontribusi biaya hidup, bukan menanggung seluruhnya, dan aplikasi 2026 mencapai 113.390 dari seluruh dunia. Prosedur mitra pengirim di Indonesia dapat memiliki tenggat lebih awal, jadi jangan menunggu pekan terakhir.",
    slug: "stipendium-hungaricum-2027-2028-tutup-15-januari-indonesia-bisa-daftar",
  },
  {
    no: 4,
    judul: "Daftar Hitam Chip AI Sampai ke Indonesia",
    ringkasan:
      "AS memasukkan PT Megaspeed International Indonesia dan PT Novagate Cloud Indonesia ke Entity List yang berlaku sejak 18 Desember 2026. Keduanya dinilai berisiko mengalihkan komputasi canggih, dan akses mereka ke chip AI Nvidia dari pemasok AS kini memerlukan lisensi pemerintah.",
    kenapaPenting:
      "Dokumen internal Megaspeed mencatat proyek AI di Indonesia senilai US$340 juta dengan 625 sistem komputasi, meski realisasinya belum dipastikan dan belum ada vonis pengadilan. Operator pusat data dan mitra usaha kedua perusahaan perlu memeriksa status layanan serta rencana cadangan mereka.",
    slug: "as-masukkan-megaspeed-novagate-indonesia-daftar-hitam-ekspor-chip-ai",
  },
  {
    no: 5,
    judul: "US$100 Juta untuk Keamanan Siber",
    ringkasan:
      "Kerja sama Danantara dan Palo Alto Networks senilai US$100 juta mencakup teknologi keamanan siber, keamanan komputasi awan, dan AI, kata Menteri Komunikasi dan Digital Meutya Hafid pada Sabtu. Kesepakatan itu bagian dari tujuh kesepakatan RI-AS senilai US$3,4 miliar dari KTT G20 Miami.",
    kenapaPenting:
      "Komdigi juga mengerahkan 707 bug hunter yang mencatat 723 laporan kerentanan dengan 217 temuan terverifikasi valid. Investasi negara sebesar ini harus diimbangi disiplin keamanan dasar perusahaan, apalagi Biznet Gio masih memulihkan layanan dari ransomware pekan ini.",
    slug: "danantara-palo-alto-networks-us100-juta-keamanan-siber-707-bug-hunter",
  },
];
