export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Kamis, 17 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "BI Rate 6,25 Persen, Rupiah Diuji Stabil",
    ringkasan:
      "Bank Indonesia menaikkan BI Rate 25 basis poin menjadi 6,25 persen pada Rabu, kenaikan kedua berturut-turut. IHSG ditutup turun 0,87 persen ke 5.076,01, terendah sejak 9 November, sedangkan rupiah spot menguat tipis ke Rp18.385 per dolar AS.",
    kenapaPenting:
      "Biaya dana perusahaan dan kredit rumah tangga akan naik, sementara asing sudah keluar US$1,31 miliar dari saham pada kuartal IV. Yang menentukan adalah apakah rupiah benar-benar stabil, atau BI harus menaikkan suku bunga lagi di awal 2027.",
    slug: "bi-rate-naik-625-persen-ihsg-5076-rupiah-menguat-tipis",
  },
  {
    no: 2,
    judul: "Nvidia Berhenti Kirim Chip Legal ke Tiongkok",
    ringkasan:
      "Nvidia menangguhkan pengiriman empat chip AI ke Tiongkok yang sebenarnya masih diizinkan aturan ekspor AS, termasuk L20 dan RTX Pro 6000D. Pembatalan RTX Pro 5500 memukul rencana belanja ByteDance, Alibaba, dan Tencent senilai lebih dari US$35 miliar.",
    kenapaPenting:
      "Akses chip kini ditentukan politik ekspor, bukan hanya harga dan stok. Indonesia ikut terdampak penundaan pengiriman bulan lalu, sehingga rencana kapasitas AI yang bergantung pada satu pemasok perlu diuji ulang.",
    slug: "nvidia-hentikan-kiriman-chip-ai-ke-tiongkok-empat-produk",
  },
  {
    no: 3,
    judul: "Beasiswa PPBP BCA, Tenggat 25 Januari 2027",
    ringkasan:
      "BCA membuka batch 2 Beasiswa PPBP 2027 hingga 25 Januari 2027 bagi siswa kelas XII dan lulusan SMA atau SMK. Pendidikan 2,5 tahun di Sentul tanpa biaya, dengan uang saku, asrama, dan peluang penawaran kerja di BCA.",
    kenapaPenting:
      "Syaratnya konkret: usia maksimum 19 tahun dan rata-rata rapor kelas X sampai XII minimal 75,00. Pada 2026, 92 persen lulusan PPBP dan PPTI bergabung sebagai karyawan tetap BCA, jadi ini jalur karier, bukan sekadar beasiswa.",
    slug: "beasiswa-ppbp-bca-batch-2-dibuka-tenggat-25-januari-2027",
  },
  {
    no: 4,
    judul: "Ransomware Biznet Gio, Data Belum Dijamin Kembali",
    ringkasan:
      "Biznet Gio Cloud mengonfirmasi ransomware di balik gangguan sejak Senin. Layanan terdampak langsung membentang dari NEO Object Storage sampai GIO Backup, dan perusahaan belum dapat menjamin seluruh data pelanggan kembali.",
    kenapaPenting:
      "Bagi pelanggan bisnis, yang menentukan adalah data apa yang benar-benar hilang, cadangan mana yang selamat, dan bagaimana restitusi maksimal 30 persen biaya bulanan diterapkan bagi operasional yang berhenti berhari-hari.",
    slug: "biznet-gio-cloud-ransomware-data-pelanggan-belum-dijamin-pulih",
  },
  {
    no: 5,
    judul: "US$399 Juta Pendanaan Startup, Satu Putaran 68 Persen",
    ringkasan:
      "Amvesindo mencatat pendanaan ekuitas startup teknologi Indonesia hampir US$399 juta hingga 11 Desember 2026. Satu putaran menyumbang sekitar 68 persen dari total, sementara jumlah kesepakatan justru menurun.",
    kenapaPenting:
      "Pasar modal ventura kembali bergerak tetapi uang mengumpul di sedikit tiket besar, jauh dari puncak US$6,9 miliar pada 2021. Pendiri tahap awal masih menghadapi seleksi ketat.",
    slug: "pendanaan-startup-teknologi-us399-juta-satu-putaran-68-persen",
  },
];
