export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Jumat, 25 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "Denda Kripto Rp25 Miliar",
    ringkasan:
      "OJK menerbitkan POJK 24 Tahun 2026 tentang integritas pelaporan keuangan penyelenggara IAKD. Hingga November 2026 ada 6 penyelenggara ITSK dan 34 penyelenggara Aset Keuangan Digital berizin, dan manipulasi laporan kini dilarang tegas bagi direksi, komisaris, pemegang saham pengendali, dan pegawai.",
    kenapaPenting:
      "Denda mencapai Rp500 juta bagi penyelenggara terdaftar dan Rp25 miliar bagi penyelenggara berizin per pelanggaran, plus pencabutan izin. Kewajiban pengendalian internal mulai 2 Desember 2027 dan denda baru dikenakan 2 Desember 2028, jadi masa penyesuaiannya bertahap.",
    slug: "ojk-pojk-24-2026-laporan-keuangan-kripto-denda-rp25-miliar",
  },
  {
    no: 2,
    judul: "Rollover Baru 137 dari 290 Paket",
    ringkasan:
      "Evaluasi Komdigi atas laporan operator Oktober dan November 2026 mencatat 137 dari 290 paket internet menawarkan akumulasi sisa kuota. XLSmart tertinggi dengan 95 dari 101 paket, Indosat 23 dari 94, dan Telkomsel 19 dari 95.",
    kenapaPenting:
      "Operator tidak wajib memakai rollover di semua paket, tetapi sisa kuota yang sudah dibayar wajib dilindungi lewat perpanjangan masa aktif, pengalihan manfaat, kompensasi, atau refund, tanpa biaya tambahan. Sekitar 145 aduan masuk hingga November 2026, dan laporan bisa ke 159.",
    slug: "kuota-rollover-137-dari-290-paket-komdigi-sisa-kuota-wajib-dilindungi",
  },
  {
    no: 3,
    judul: "Pijak 2027 Tutup 31 Desember",
    ringkasan:
      "Beasiswa Pijak 2027 dari IBM SkillsBuild bersama Dicoding membuka 60.000 kesempatan pelatihan AI gratis secara daring, naik dari lebih 20.000 talenta pada 2026. Fokusnya dewasa muda dan murid atau mahasiswa vokasi, syaratnya WNI dan tidak aktif di beasiswa Dicoding lain.",
    kenapaPenting:
      "Peserta terpilih lanjut ke Beasiswa Intensif pengembangan aplikasi web berbantuan IBM Agentic Coding, dengan sertifikat kompetensi dan akses materi seumur hidup. Pendaftaran 12 November sampai 31 Desember 2026, pengumuman pertengahan Januari 2027, belajar intensif Februari sampai Juni 2027.",
    slug: "beasiswa-pijak-2027-ibm-dicoding-60000-kesempatan-tutup-31-desember",
  },
  {
    no: 4,
    judul: "Ekspor SDA Satu Pintu DSI",
    ringkasan:
      "Mendag Budi Santoso menerbitkan Permendag 36, 37, dan 38 Tahun 2026 untuk ekspor batu bara, kelapa sawit, dan paduan besi. Mulai 1 Januari 2027, PT Danantara Sumber Daya Indonesia memvalidasi setiap Pemberitahuan Ekspor Barang ketiga komoditas itu lewat portal NADI.",
    kenapaPenting:
      "Aturan ini menindaklanjuti PP 45 Tahun 2026 untuk menekan under-invoicing, transfer pricing, dan pelarian devisa hasil ekspor. Dokumen perizinan tidak bertambah, Hak Ekspor 2026 tidak hangus, dan DSI bukan pihak dalam kontrak penjualan.",
    slug: "mendag-terbitkan-tiga-permendag-ekspor-sda-satu-pintu-dsi-1-januari-2027",
  },
  {
    no: 5,
    judul: "KIP Kuliah 2027 Naik 10.000 Kuota",
    ringkasan:
      "Pemerintah menargetkan KIP Kuliah 2027 menjangkau 220.000 mahasiswa baru, naik 10.000 dari target 2026, dengan prioritas keluarga Desil 1 sampai 4 dalam DTSEN. Desil 5 masih berpeluang lewat pertimbangan khusus, termasuk penghasilan keluarga tidak melebihi UMP.",
    kenapaPenting:
      "Bantuan pendidikan mencapai Rp8 juta per semester untuk akreditasi A dan Rp12 juta untuk kedokteran, plus biaya hidup Rp800.000 sampai Rp1.400.000 per bulan. Lulusan 2025 sampai 2027 bisa mendaftar, tetapi lolos seleksi masuk tidak otomatis menjamin bantuan.",
    slug: "kip-kuliah-2027-target-220-ribu-mahasiswa-prioritas-desil-1-4",
  },
];
