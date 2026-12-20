export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Minggu, 20 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "Daftar Hitam Chip AI Sampai ke Indonesia",
    ringkasan:
      "AS memasukkan PT Megaspeed International Indonesia dan PT Novagate Cloud Indonesia ke Entity List yang berlaku sejak 18 Desember 2026. Keduanya dinilai berisiko mengalihkan komputasi canggih, dan akses mereka ke chip AI Nvidia dari pemasok AS kini memerlukan lisensi pemerintah.",
    kenapaPenting:
      "Dokumen internal Megaspeed mencatat proyek AI di Indonesia senilai US$340 juta dengan 625 sistem komputasi, meski realisasinya belum dipastikan dan belum ada vonis pengadilan. Operator pusat data dan mitra usaha kedua perusahaan perlu memeriksa status layanan serta rencana cadangan mereka.",
    slug: "as-masukkan-megaspeed-novagate-indonesia-daftar-hitam-ekspor-chip-ai",
  },
  {
    no: 2,
    judul: "US$100 Juta untuk Keamanan Siber",
    ringkasan:
      "Kerja sama Danantara dan Palo Alto Networks senilai US$100 juta mencakup teknologi keamanan siber, keamanan komputasi awan, dan AI, kata Menteri Komunikasi dan Digital Meutya Hafid pada Sabtu. Kesepakatan itu bagian dari tujuh kesepakatan RI-AS senilai US$3,4 miliar dari KTT G20 Miami.",
    kenapaPenting:
      "Komdigi juga mengerahkan 707 bug hunter yang mencatat 723 laporan kerentanan dengan 217 temuan terverifikasi valid. Investasi negara sebesar ini harus diimbangi disiplin keamanan dasar perusahaan, apalagi Biznet Gio masih memulihkan layanan dari ransomware pekan ini.",
    slug: "danantara-palo-alto-networks-us100-juta-keamanan-siber-707-bug-hunter",
  },
  {
    no: 3,
    judul: "Beasiswa Garuda Tutup 4 Januari",
    ringkasan:
      "Pendaftaran Beasiswa Garuda 2027 skema sarjana luar negeri ditutup 4 Januari 2027, tepat sesudah libur akhir tahun. Program Kemdiktisaintek bersama LPDP ini khusus siswa kelas 12 SMA, SMK, dan MA, dan pendaftar tidak wajib memiliki LoA kampus tujuan.",
    kenapaPenting:
      "Sertifikat bahasa Inggris wajib dilampirkan dan biayanya ditanggung pendaftar, jadi bagian ini yang paling rawan membuat aplikasi terlambat. Tes Bakat Skolastik berlangsung 18 sampai 22 Januari 2027 dan hasil seleksi administrasi diumumkan 5 Februari 2027.",
    slug: "beasiswa-garuda-2027-s1-luar-negeri-tutup-4-januari-tanpa-loa",
  },
  {
    no: 4,
    judul: "IHSG Rebound 2,57 Persen, Terbaik di Asia",
    ringkasan:
      "IHSG ditutup melonjak 2,57 persen ke 5.191,49 pada Jumat, kenaikan terbaik di bursa Asia hari itu, mengakhiri pelemahan lima hari beruntun. Rupiah spot menguat 0,12 persen ke Rp18.408 per dolar AS, dua hari sesudah BI Rate naik ke 6,25 persen.",
    kenapaPenting:
      "Satu hari rebound belum mengubah rupiah di kisaran Rp18.400 dan imbal hasil obligasi acuan di atas 8 persen. Jika penguatan berlanjut, tekanan kenaikan BI Rate berikutnya mereda; jika rupiah kembali melewati Rp18.450, pasar kembali memperhitungkan pengetatan.",
    slug: "ihsg-rebound-257-persen-5191-rupiah-rp18408",
  },
  {
    no: 5,
    judul: "Biznet Gio Hari Kelima: Data Mungkin Hilang",
    ringkasan:
      "Lima hari sesudah serangan ransomware sejak Senin, Biznet Gio mengakui data pelanggan pada layanan terdampak berpotensi hilang dan cakupannya belum dapat dipastikan. Sebagian besar layanan sudah pulih, tetapi NEO Virtual Compute Jakarta dan beberapa layanan lain masih dalam pemulihan.",
    kenapaPenting:
      "Backup internal ikut diserang, sehingga cadangan yang seharusnya menjadi jalan keluar ikut terdampak. Kompensasi baru dibahas sesudah penanganan selesai, jadi perusahaan pelanggan perlu cadangan terpisah yang pemulihannya benar-benar pernah diuji.",
    slug: "biznet-gio-hari-kelima-ransomware-data-pelanggan-berpotensi-hilang",
  },
];
