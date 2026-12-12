export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Sabtu, 12 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "Pekan The Fed Ditutup, RDG BI Berikutnya",
    ringkasan:
      "IHSG menutup pekan di 5.194,49, turun 4,00 persen dalam lima sesi dan 2,22 persen pada Jumat saja, dengan rupiah spot di Rp18.408 dekat rekor terlemah. Rebound Wall Street Jumat malam hanya memulihkan sepertiga kejatuhan Kamis.",
    kenapaPenting:
      "Bank Indonesia masuk Rapat Dewan Gubernur 15–16 Desember dengan cadangan devisa US$147,9 miliar tetapi tanpa kelegaan eksternal: dot plot The Fed mengarah ke dua kenaikan lagi pada 2027 dan risiko MSCI Standalone belum selesai.",
    slug: "ihsg-tutup-pekan-minus-empat-persen-rdg-bi-menanti",
  },
  {
    no: 2,
    judul: "Harbolnas 12.12 Uji Daya Beli Akhir Tahun",
    ringkasan:
      "Puncak Harbolnas berlangsung hari ini dengan target transaksi Rp40 triliun, naik dari Rp36,4 triliun tahun lalu. Shopee, Tokopedia, TikTok Shop, Lazada, dan Blibli membuka promo semua kategori khusus 12.12.",
    kenapaPenting:
      "Hasil 12.12 menjadi bacaan konsumsi Desember tercepat: data November menunjukkan ritel dan mobil masih ekspansif sementara motor melandai, sehingga konsumen tetap berbelanja tetapi lebih peka harga.",
    slug: "harbolnas-1212-puncak-hari-ini-target-rp40-triliun",
  },
  {
    no: 3,
    judul: "Bitcoin di Ambang Rekor Pekan Merah",
    ringkasan:
      "Bitcoin bergerak di kisaran US$46.600–46.900 pada Sabtu pagi sesudah Jumat menyentuh US$45.649. Penutupan Minggu di bawah pembukaan pekan US$46.409 berarti sepuluh pekan penurunan beruntun, rekor yang belum pernah terjadi.",
    kenapaPenting:
      "Indeks Fear and Greed berada di angka 5 selama empat hari dan likuidasi long kuartal ini mencapai US$9,97 miliar. Sentimen sudah di dasar, tetapi belum ada konfirmasi bahwa penjualan selesai.",
    slug: "bitcoin-di-bawah-47000-terancam-pekan-merah-kesepuluh",
  },
  {
    no: 4,
    judul: "CPI Sesuai Ramalan, Pasar Tetap Jatuh",
    ringkasan:
      "Inflasi AS November bertahan di 3,7 persen tahunan dan inti di 2,9 persen, persis konsensus. Dow tetap anjlok 3,13 persen karena data itu membenarkan dot plot The Fed yang mengarah ke dua kenaikan lagi pada 2027.",
    kenapaPenting:
      "Data yang tidak mengejutkan tetap bisa menggerakkan pasar ketika levelnya mengunci jalur suku bunga. Bagi Indonesia, dolar yang menguat dan rupiah di kisaran Rp18.400-an mempersempit ruang Bank Indonesia.",
    slug: "cpi-as-sesuai-ramalan-wall-street-jatuh-tiga-persen",
  },
  {
    no: 5,
    judul: "Pendanaan AI Mulai Tersendat",
    ringkasan:
      "Nvidia mengonfirmasi subpoena grand jury soal Megaspeed dan memperingatkan mitra pusat data kesulitan modal, dengan eksposur jaminan naik ke US$118 miliar. Nscale menunda pusat data Anthropic US$45 miliar karena pembiayaan belum terkunci.",
    kenapaPenting:
      "Ledakan AI kini diuji bukan oleh permintaan, melainkan oleh pembiayaan, lahan, dan listrik. Rebound Broadcom 8,72 persen pada Jumat menunjukkan pasar mulai membedakan pemasok chip dari pembelanja pusat data.",
    slug: "nvidia-ungkap-subpoena-megaspeed-nscale-tunda-pusat-data-anthropic",
  },
];
