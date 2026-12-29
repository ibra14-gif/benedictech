export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Selasa, 29 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "ICT Perusahaan Menuju US$88,3 Miliar",
    ringkasan:
      "GlobalData memproyeksikan pasar ICT perusahaan Indonesia naik dari US$46,2 miliar pada 2025 menjadi US$88,3 miliar pada 2030, dengan AI tumbuh 46,9 persen setahun. Cloudera mencatat 88 persen organisasi Indonesia menaikkan investasi AI.",
    kenapaPenting:
      "Hambatannya kini tata kelola, keahlian, dan biaya menjalankan model, bukan sekadar membeli teknologi. Angka survei anggaran GlobalData tidak punya sampel khusus Indonesia, jadi baca proyeksinya sebagai perkiraan.",
    slug: "pasar-ict-perusahaan-indonesia-us88-3-miliar-2030-ai-tumbuh-46-9-persen",
  },
  {
    no: 2,
    judul: "IPO Indonesia Sembilan, Malaysia 58",
    ringkasan:
      "Exit lewat akuisisi di Asia Tenggara turun hampir separuh ke terendah tujuh tahun menurut DealStreetAsia DATA VANTAGE. Indonesia hanya mencatat sembilan IPO hingga 18 Desember 2026, turun dari 79 pada 2023, jauh di belakang Malaysia yang 58.",
    kenapaPenting:
      "Likuiditas ada tetapi terkonsentrasi di sedikit pasar dan sektor. Pencatatan skala menengah dan konsolidator regional terlihat lebih realistis daripada pembeli strategis asing untuk exit berikutnya.",
    slug: "ipo-indonesia-sembilan-malaysia-58-exit-startup-asia-tenggara-turun",
  },
  {
    no: 3,
    judul: "Chip AI AS: Blackwell Dilarang ke Tiongkok",
    ringkasan:
      "Export Controls Modernization Act of 2026 menjadi undang-undang pada 1 Januari 2027 tanpa tanda tangan Trump, yang memilih tidak menandatangani dan tidak memvetonya. Penjualan Blackwell Nvidia ke Tiongkok dilarang.",
    kenapaPenting:
      "Chip yang diekspor wajib punya verifikasi lokasi. Pusat data di Indonesia dan Asia Tenggara perlu memastikan lisensi, lokasi, dan audit pengguna akhir sejak awal pembelian.",
    slug: "uu-ekspor-chip-ai-as-berlaku-1-januari-tanpa-tanda-tangan-trump-blackwell",
  },
  {
    no: 4,
    judul: "Bank Siaga Siber 24 Jam Nataru",
    ringkasan:
      "OJK meminta perbankan memantau keamanan sistem 24 jam setiap hari selama libur akhir tahun. BSSN mencatat sekitar 3,3 miliar lalu lintas anomali siber hingga pertengahan November 2026, dengan ancaman terbesar berupa malware.",
    kenapaPenting:
      "Bank wajib punya mekanisme menunda transaksi atau menutup sementara kanal pembayaran bila terdeteksi fraud berisiko tinggi, dan tanggung jawab keamanan tidak beralih ke vendor. Nasabah tetap jangan berikan OTP atau PIN kepada siapa pun.",
    slug: "bank-siaga-siber-24-jam-nataru-ojk-komdigi-bi-3-3-miliar-anomali",
  },
  {
    no: 5,
    judul: "Lisensi Berita Meta di Atas US$100 Juta",
    ringkasan:
      "Dokumen pengadilan Entrepreneur Media mengutip kesaksian pimpinan lisensi Meta: lebih dari US$100 juta per tahun untuk kesepakatan berita bagi produk AI. Satu penerbit menerima US$11,2 juta setahun untuk penggunaan real-time.",
    kenapaPenting:
      "Hak melatih model dari arsip penerbit yang sama dihargai tambahan US$4,39 juta per tahun, dan hanya 0,24 persen respons Meta AI dalam satu pengujian internal menyertakan sitasi eksternal. Angka ini versi penggugat, belum diputus hakim.",
    slug: "meta-lisensi-berita-lebih-us100-juta-setahun-dokumen-pengadilan",
  },
];
