export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Selasa, 22 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "IHSG Datar, Rating BBB+ Bertahan",
    ringkasan:
      "IHSG hanya naik 0,01 persen ke 5.191,83 pada Senin, meski R&I mempertahankan peringkat utang Indonesia di BBB+ dengan prospek stabil. Nilai transaksi Rp7,46 triliun, enam sektor menghijau dipimpin perindustrian 2,81 persen, dan BMRI menjadi penopang utama indeks.",
    kenapaPenting:
      "Minim katalis dan pekan perdagangan tiga hari membuat pasar bergerak sideways. Rupiah spot menguat tipis ke Rp18.402, tetapi sudah terdepresiasi lebih dari 10 persen sejak awal tahun. Phintraco memperkirakan IHSG Selasa di kisaran 5.150 sampai 5.250.",
    slug: "ihsg-datar-519183-rating-bbb-bertahan-rupiah-rp18402-jelang-natal",
  },
  {
    no: 2,
    judul: "25 Media Kendalikan Data untuk AI",
    ringkasan:
      "AMSI meluncurkan Syfthub AMSInews pada Senin, infrastruktur kolektif agar penerbit menyediakan akses legal data jurnalistik bagi pengembang, peneliti, dan platform AI. Sekitar 25 media anggota terintegrasi, diuji di Tempo Digital, Republika, dan Hukumonline.",
    kenapaPenting:
      "Sistem terfederasi membuat data tetap di server penerbit dan respons API terenkripsi atau berupa vektor. Riset internal AMSI menyebut perayapan bot AI tanpa izin membebani 20 sampai 30 persen biaya infrastruktur server media, jadi saluran resmi ini juga soal biaya.",
    slug: "amsi-luncurkan-syfthub-amsinews-25-media-kendali-data-jurnalistik-ai",
  },
  {
    no: 3,
    judul: "Beasiswa Telkom University Tutup Besok",
    ringkasan:
      "Pendaftaran Beasiswa Masuk Kampus x Telkom University ditutup Rabu, 23 Desember 2026. Jalur ini terbuka bagi siswa dan lulusan SMA, SMK, dan MA tahun 2025, 2026, dan 2027, dengan syarat utama scan rapor semester 1 sampai 4 dan sertifikat bersifat opsional.",
    kenapaPenting:
      "Seleksi berjalan 6 sampai 25 Januari 2027 lewat berkas, tes online, dan wawancara, dengan pengumuman akhir 29 Januari. Peluangnya hingga 100 persen sampai lulus, tetapi besaran tiap peserta ditentukan hasil seleksi, jadi siapkan rencana cadangan pembiayaan.",
    slug: "beasiswa-masuk-kampus-telkom-university-tutup-23-desember-100-persen",
  },
  {
    no: 4,
    judul: "14 Saham Keluar FTSE Mulai Senin",
    ringkasan:
      "FTSE Russell mengeluarkan 14 saham Indonesia berkonsentrasi kepemilikan tinggi dari indeks globalnya, berlaku efektif sejak pembukaan perdagangan Senin ini, tanpa konstituen pengganti. BRIS di kapitalisasi besar, MTEL dan TBIG di menengah, MAPI dan TKIM di kecil, sembilan sisanya kapitalisasi mikro.",
    kenapaPenting:
      "Keluar dari indeks bukan berarti delisting, tetapi dana pasif yang mengikuti FTSE harus menyesuaikan portofolio. Indonesia tetap Secondary Emerging Market, dan peninjauan Maret 2027 menjadi ujian reformasi transparansi kepemilikan, di hari yang sama suku bunga Jepang 1,5 persen mulai berlaku.",
    slug: "ftse-russell-coret-14-saham-indonesia-efektif-senin-bunga-jepang-15-persen",
  },
  {
    no: 5,
    judul: "Anthropic Batasi Claude untuk Riset LLM",
    ringkasan:
      "Mulai model Opus berikutnya, Anthropic memblokir Claude untuk riset pretraining LLM, mencakup data, tokenizer, arsitektur, optimizer, dan scaling. Alasannya, teknik compute multiplier dapat memangkas separuh chip yang dibutuhkan untuk melatih model setara.",
    kenapaPenting:
      "Model riset internal Anthropic dikecualikan, dan itu yang memicu protes peneliti, Jensen Huang, dan Elon Musk. Bagi startup dan peneliti AI, ketergantungan pada satu model frontier kini membawa risiko kebijakan yang nyata.",
    slug: "anthropic-batasi-claude-riset-pretraining-llm-diprotes-nvidia-dan-musk",
  },
];
