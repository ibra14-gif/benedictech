export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Sabtu, 26 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "PP TUNAS Tutup 31 Desember",
    ringkasan:
      "Komdigi memberi kesempatan kepada seluruh penyelenggara sistem elektronik menyelesaikan penilaian mandiri risiko bagi anak hingga 31 Desember 2026. Hingga 10 November 2026 laporan yang masuk baru 254 produk, layanan, dan fitur dari 95 penyelenggara.",
    kenapaPenting:
      "Layanan yang tidak memenuhi kewajiban itu dapat langsung ditetapkan berprofil risiko tinggi, dan anak di bawah 16 tahun tidak dapat memiliki akun di platform berisiko tinggi. Evaluasi pemerintah ditargetkan Maret 2027, jadi tenggat ini batas terakhir platform menilai risikonya sendiri.",
    slug: "pp-tunas-tenggat-penilaian-mandiri-31-desember-baru-254-layanan-melapor",
  },
  {
    no: 2,
    judul: "AI Berdaulat UGM dan Volantis",
    ringkasan:
      "FMIPA UGM dan Volantis Technology menandatangani kerja sama riset AI berdaulat pada 21 Desember 2026. Fokusnya mesin inferensi yang lebih efisien di berbagai perangkat keras dan model bahasa besar yang sesuai karakteristik bahasa Indonesia.",
    kenapaPenting:
      "Tujuannya kendali data sensitif tetap di pengguna, dengan harapan jangka panjang AI bisa berjalan di laptop tanpa token atau langganan. Ini masih tahap riset, nama model dan jadwal peluncurannya belum diumumkan, jadi klaim kualitas dan biaya belum bisa diuji.",
    slug: "fmipa-ugm-volantis-riset-ai-berdaulat-mesin-inferensi-model-bahasa-indonesia",
  },
  {
    no: 3,
    judul: "MEXT 2027 Tutup 13 Januari",
    ringkasan:
      "Kedutaan Besar Jepang membuka beasiswa MEXT Teacher Training bagi guru aktif dan Japanese Studies bagi mahasiswa S1 atau D4 studi Jepang, untuk keberangkatan 2027. Pendaftaran berlangsung 11 Desember 2026 sampai 13 Januari 2027.",
    kenapaPenting:
      "Fasilitasnya biaya kuliah penuh, tiket pergi pulang, dan tunjangan hidup sekitar 143.000 yen per bulan untuk guru serta 117.000 yen untuk mahasiswa. Berkas harus tiba di Kedutaan Besar Jepang di Jakarta paling lambat 13 Januari 2027 pukul 23.59 WIB.",
    slug: "beasiswa-mext-2027-guru-mahasiswa-studi-jepang-tutup-13-januari",
  },
  {
    no: 4,
    judul: "Denda Kripto Rp25 Miliar",
    ringkasan:
      "OJK menerbitkan POJK 24 Tahun 2026 tentang integritas pelaporan keuangan penyelenggara IAKD. Hingga November 2026 ada 6 penyelenggara ITSK dan 34 penyelenggara Aset Keuangan Digital berizin, dan manipulasi laporan kini dilarang tegas bagi direksi, komisaris, pemegang saham pengendali, dan pegawai.",
    kenapaPenting:
      "Denda mencapai Rp500 juta bagi penyelenggara terdaftar dan Rp25 miliar bagi penyelenggara berizin per pelanggaran, plus pencabutan izin. Kewajiban pengendalian internal mulai 2 Desember 2027 dan denda baru dikenakan 2 Desember 2028, jadi masa penyesuaiannya bertahap.",
    slug: "ojk-pojk-24-2026-laporan-keuangan-kripto-denda-rp25-miliar",
  },
  {
    no: 5,
    judul: "Rollover Baru 137 dari 290 Paket",
    ringkasan:
      "Evaluasi Komdigi atas laporan operator Oktober dan November 2026 mencatat 137 dari 290 paket internet menawarkan akumulasi sisa kuota. XLSmart tertinggi dengan 95 dari 101 paket, Indosat 23 dari 94, dan Telkomsel 19 dari 95.",
    kenapaPenting:
      "Operator tidak wajib memakai rollover di semua paket, tetapi sisa kuota yang sudah dibayar wajib dilindungi lewat perpanjangan masa aktif, pengalihan manfaat, kompensasi, atau refund, tanpa biaya tambahan. Sekitar 145 aduan masuk hingga November 2026, dan laporan bisa ke 159.",
    slug: "kuota-rollover-137-dari-290-paket-komdigi-sisa-kuota-wajib-dilindungi",
  },
];
