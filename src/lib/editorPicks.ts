export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Rabu, 16 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "Ransomware Biznet Gio, Data Belum Dijamin Kembali",
    ringkasan:
      "Biznet Gio Cloud mengonfirmasi ransomware di balik gangguan sejak Senin. Layanan terdampak langsung membentang dari NEO Object Storage sampai GIO Backup, dan perusahaan belum dapat menjamin seluruh data pelanggan kembali.",
    kenapaPenting:
      "Bagi pelanggan bisnis, yang menentukan adalah data apa yang benar-benar hilang, cadangan mana yang selamat, dan bagaimana restitusi maksimal 30 persen biaya bulanan diterapkan bagi operasional yang berhenti berhari-hari.",
    slug: "biznet-gio-cloud-ransomware-data-pelanggan-belum-dijamin-pulih",
  },
  {
    no: 2,
    judul: "US$399 Juta Pendanaan Startup, Satu Putaran 68 Persen",
    ringkasan:
      "Amvesindo mencatat pendanaan ekuitas startup teknologi Indonesia hampir US$399 juta hingga 11 Desember 2026. Satu putaran menyumbang sekitar 68 persen dari total, sementara jumlah kesepakatan justru menurun.",
    kenapaPenting:
      "Pasar modal ventura kembali bergerak tetapi uang mengumpul di sedikit tiket besar, jauh dari puncak US$6,9 miliar pada 2021. Pendiri tahap awal masih menghadapi seleksi ketat.",
    slug: "pendanaan-startup-teknologi-us399-juta-satu-putaran-68-persen",
  },
  {
    no: 3,
    judul: "Beasiswa Jakarta Unggul, Seleksi Disiapkan 2027",
    ringkasan:
      "Pemprov DKI menandatangani kerja sama dengan LPDP pada Selasa untuk beasiswa S1 hingga S3 luar negeri bagi warga kurang mampu, penyandang disabilitas, alumni KJMU, dan warga Kepulauan Seribu. KTP Jakarta syarat utamanya.",
    kenapaPenting:
      "Pendaftaran belum dibuka dan pendanaan ganda dengan LPDP Pusat dilarang. Persiapan seleksi ditargetkan selesai kuartal I 2027, dengan penerima diharapkan melampaui 50 orang.",
    slug: "beasiswa-jakarta-unggul-lpdp-s1-s3-luar-negeri-seleksi-2027",
  },
  {
    no: 4,
    judul: "US$3,4 Miliar dari Miami, Realisasi Ujiannya",
    ringkasan:
      "Tujuh kesepakatan RI-AS dari Forum CEO di Miami bernilai total US$3,4 miliar, didominasi gasifikasi US$2 miliar dan kerja sama energi Pertamina dengan Baker Hughes US$800 juta. Airlangga mengumumkan tiga strategi realisasi pada Senin.",
    kenapaPenting:
      "Paket Washington Februari diumumkan US$38,4 miliar. Yang menentukan sekarang adalah berapa proyek mencapai keputusan investasi final, dan berapa pemasok nasional serta lapangan kerja yang benar-benar menyusul.",
    slug: "tujuh-kesepakatan-ri-as-us34-miliar-tiga-langkah-realisasi",
  },
  {
    no: 5,
    judul: "Pengadaan Terpusat AI Bidik Hemat US$28 Miliar",
    ringkasan:
      "Prabowo mengumumkan badan pengadaan terpusat berbasis digitalisasi dan kecerdasan buatan, mencontohkan 514 rumah sakit daerah yang membeli obat sama pada 18 hingga 25 tingkat harga. Potensi hematnya disebut US$28 miliar pada semester pertama 2027.",
    kenapaPenting:
      "Angka itu proyeksi tanpa aturan pembentukan, spesifikasi teknis, dan metodologi penghematan. Bagi pemasok pemerintah, kesiapan katalog dan dokumen dimulai sekarang; bagi publik, kemampuan audit menentukan kredibilitasnya.",
    slug: "pengadaan-terpusat-ai-prabowo-target-hemat-us28-miliar",
  },
];
