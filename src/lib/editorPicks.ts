export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Jumat, 1 Januari 2027";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "Tiga Kebijakan Berlaku Hari Ini",
    ringkasan:
      "Ekspor satu pintu DSI memasuki tahap wajib, IEU-CEPA mulai diimplementasikan, dan stimulus Rp31,7 triliun berjalan pada 1 Januari 2027. Magang Nasional disiapkan bagi 150.000 orang dan Vokasi Nasional untuk 300.000 peserta.",
    kenapaPenting:
      "PPh Pasal 21 ditanggung pemerintah bagi peserta magang berlanjut, tetapi fasilitas serupa bagi pekerja bergaji hingga Rp10 juta masih difinalisasi. Kuota magang dan vokasi itu jalur yang perlu dipantau pendaftarannya.",
    slug: "tiga-kebijakan-ekonomi-berlaku-1-januari-2027-dsi-ieu-cepa-stimulus-rp31-7-triliun",
  },
  {
    no: 2,
    judul: "TPU Google Setara Nvidia",
    ringkasan:
      "Google memperkirakan volume produksi TPU 2027 kurang lebih menyamai chip AI Nvidia, dengan prakiraan JPMorgan 9,5 juta berbanding 10,3 juta unit. Meta disebut menyewa sebagian besar kapasitas TPU 2027 Crux AI.",
    kenapaPenting:
      "Jumlah chip yang setara bukan daya komputasi yang setara: Rubin mengutip 35 petaflops, TPU 8t 12,6 petaflops. Belum ada perusahaan yang mengonfirmasi, dan kapasitas TSMC jadi pertanyaan terbuka 2027.",
    slug: "google-produksi-tpu-2027-setara-nvidia-meta-sewa-kapasitas-crux-ai",
  },
  {
    no: 3,
    judul: "Data Pelanggan Zoho Disalin",
    ringkasan:
      "Dua akun karyawan Zoho diambil alih lewat rekayasa sosial dan satu akun dipakai menyalin data pelanggan, termasuk faktur, langganan, dan kontrak. Kata sandi, token, nomor kartu, dan data aplikasi dinyatakan tidak bocor.",
    kenapaPenting:
      "Bahaya utamanya faktur palsu yang mengutip rincian asli. Periksa tagihan di dalam akun sendiri sebelum membayar dan abaikan permintaan ganti rekening lewat email atau telepon.",
    slug: "zoho-akui-data-pelanggan-disalin-dua-akun-karyawan-diretas-rekayasa-sosial",
  },
  {
    no: 4,
    judul: "LPDP 2027: 6.000 Penerima, 54 Kampus",
    ringkasan:
      "Pendaftaran Beasiswa LPDP tahap pertama 2027 dibuka 6 Januari sampai 1 Februari 2027 untuk magister dan doktor, dengan target sedikitnya 6.000 penerima. Pilihan kampus dalam negeri naik dari 16 menjadi 54 di 24 provinsi.",
    kenapaPenting:
      "Minimal 80 persen kuota untuk STEM dan maksimal 20 persen untuk SHARE, jadi pilihan bidang menentukan peluang. Tenggatnya kurang dari sebulan sejak portal dibuka, dokumen perlu disiapkan sekarang.",
    slug: "beasiswa-lpdp-2027-dibuka-6-januari-target-6000-kampus-dalam-negeri-54",
  },
  {
    no: 5,
    judul: "IHSG Tutup Tahun Turun 40,4 Persen",
    ringkasan:
      "IHSG ditutup menguat 0,60 persen ke 5.151,49 pada perdagangan terakhir 2026, Rabu, 30 Desember 2026, dengan nilai transaksi Rp24,3 triliun. Sepanjang tahun indeks terkoreksi 40,4 persen, berlawanan dengan S&P 500 yang naik 8,0 persen.",
    kenapaPenting:
      "Rupiah terdepresiasi 10,6 persen dan BI-Rate naik kumulatif 150 basis poin ke 6,25 persen. Konsultasi MSCI soal reformasi pasar modal masih berjalan hingga 30 April 2027, jadi keputusan indeks global itu penentu 2027.",
    slug: "ihsg-tutup-2026-di-5151-naik-0-60-persen-hari-terakhir-turun-40-4-persen-setahun",
  },
];
