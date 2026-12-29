export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Rabu, 30 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "LPDP 2027: 6.000 Penerima, 54 Kampus",
    ringkasan:
      "Pendaftaran Beasiswa LPDP tahap pertama 2027 dibuka 6 Januari sampai 1 Februari 2027 untuk magister dan doktor, dengan target sedikitnya 6.000 penerima. Pilihan kampus dalam negeri naik dari 16 menjadi 54 di 24 provinsi.",
    kenapaPenting:
      "Minimal 80 persen kuota untuk STEM dan maksimal 20 persen untuk SHARE, jadi pilihan bidang menentukan peluang. Tenggatnya kurang dari sebulan sejak portal dibuka, dokumen perlu disiapkan sekarang.",
    slug: "beasiswa-lpdp-2027-dibuka-6-januari-target-6000-kampus-dalam-negeri-54",
  },
  {
    no: 2,
    judul: "Kripto Diatur: 121 Aksi OJK",
    ringkasan:
      "Peta Jalan IAKD OJK 2027 sampai 2031 memuat 121 rencana aksi dalam empat pilar, dengan 23,69 juta akun kripto dan aset digital tercatat hingga Oktober 2026. Transaksi spot Januari sampai Oktober 2026 mencapai Rp251,27 triliun.",
    kenapaPenting:
      "Investor kripto akan punya identitas tunggal seperti di pasar modal, ditambah pusat perdagangan terpusat dan dana pelindungan konsumen. Besaran dana dan tanggal SID belum diumumkan, jadi jangan anggap sudah berlaku.",
    slug: "peta-jalan-iakd-ojk-2027-2031-121-aksi-sid-kripto",
  },
  {
    no: 3,
    judul: "Megaspeed Didakwa 576 Server Nvidia",
    ringkasan:
      "Jaksa Singapura mendakwa Megaspeed atas dugaan pengalihan 576 server berisi chip Nvidia H800 senilai sekitar US$161,8 juta ke Superphi pada 2024. Sidang ditunda sampai 22 Februari 2027.",
    kenapaPenting:
      "Kasus Singapura ini soal hasil kejahatan, bukan pelanggaran kontrol ekspor AS, dan masih tuduhan yang belum terbukti. Unit Indonesia Megaspeed sudah masuk daftar hitam ekspor AS sejak 18 Desember 2026.",
    slug: "megaspeed-didakwa-singapura-576-server-nvidia-us161-8-juta",
  },
  {
    no: 4,
    judul: "ICT Perusahaan Menuju US$88,3 Miliar",
    ringkasan:
      "GlobalData memproyeksikan pasar ICT perusahaan Indonesia naik dari US$46,2 miliar pada 2025 menjadi US$88,3 miliar pada 2030, dengan AI tumbuh 46,9 persen setahun. Cloudera mencatat 88 persen organisasi Indonesia menaikkan investasi AI.",
    kenapaPenting:
      "Hambatannya kini tata kelola, keahlian, dan biaya menjalankan model, bukan sekadar membeli teknologi. Angka survei anggaran GlobalData tidak punya sampel khusus Indonesia, jadi baca proyeksinya sebagai perkiraan.",
    slug: "pasar-ict-perusahaan-indonesia-us88-3-miliar-2030-ai-tumbuh-46-9-persen",
  },
  {
    no: 5,
    judul: "IPO Indonesia Sembilan, Malaysia 58",
    ringkasan:
      "Exit lewat akuisisi di Asia Tenggara turun hampir separuh ke terendah tujuh tahun menurut DealStreetAsia DATA VANTAGE. Indonesia hanya mencatat sembilan IPO hingga 18 Desember 2026, turun dari 79 pada 2023, jauh di belakang Malaysia yang 58.",
    kenapaPenting:
      "Likuiditas ada tetapi terkonsentrasi di sedikit pasar dan sektor. Pencatatan skala menengah dan konsolidator regional terlihat lebih realistis daripada pembeli strategis asing untuk exit berikutnya.",
    slug: "ipo-indonesia-sembilan-malaysia-58-exit-startup-asia-tenggara-turun",
  },
];
