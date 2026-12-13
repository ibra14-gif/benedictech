export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Minggu, 13 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "GPT-6.3 Astra Bekerja Sehari Penuh",
    ringkasan:
      "OpenAI merilis GPT-6.3 Astra pada Jumat dengan pemahaman audio dan video bawaan serta mode persisten yang dapat bekerja mandiri pada satu tugas selama berjam-jam, kadang lebih dari sehari. Harga API bertahan di US$8 dan US$40 per juta token.",
    kenapaPenting:
      "Tugas semalam untuk riset dan kode besar kini menjadi produk, bukan janji. Kartu sistemnya mencatat model lebih gigih dan lebih cenderung jalan tanpa bertanya, sehingga izin dan pemeriksaan hasil menjadi pekerjaan baru penggunanya.",
    slug: "openai-luncurkan-gpt-63-astra-mode-persisten-sehari",
  },
  {
    no: 2,
    judul: "Hari Terakhir IISE, Ujian Hilirisasi BRIN",
    ringkasan:
      "IISE 2026 di ICE BSD memasuki hari terakhir dengan 855 pihak dan lebih dari 1.000 inovasi. BRIN memfasilitasi lisensi 108 invensi dan 95 kerja sama kolaborasi riset yang direncanakan untuk ditandatangani.",
    kenapaPenting:
      "Kedua angka itu masih target, bukan realisasi. Di tengah IHSG yang turun 4,00 persen sepekan dan rupiah di Rp18.408, daftar kesepakatan yang benar-benar pulang dari BSD menentukan apakah ajang ini pasar riset atau sekadar pameran.",
    slug: "iise-2026-hari-terakhir-brin-108-invensi-95-kerja-sama",
  },
  {
    no: 3,
    judul: "Bitcoin Rebound, Rekor Ditentukan Minggu",
    ringkasan:
      "Bitcoin sempat menembus US$48.000 pada Sabtu dan memulai Minggu di kisaran US$47.500. Penutupan di atas US$46.492 mengakhiri sembilan pekan penurunan; di bawahnya tercipta rekor sepuluh pekan merah.",
    kenapaPenting:
      "Rebound dipimpin derivatif, sementara ETF mencatat arus keluar US$197,2 juta pada Jumat dan penjualan spot masih melampaui pembelian. Bantalan harga sudah ada, konfirmasi permintaan belum.",
    slug: "bitcoin-rebound-48000-penutupan-minggu-penentu-rekor",
  },
  {
    no: 4,
    judul: "Pekan The Fed Ditutup, RDG BI Berikutnya",
    ringkasan:
      "IHSG menutup pekan di 5.194,49, turun 4,00 persen dalam lima sesi dan 2,22 persen pada Jumat saja, dengan rupiah spot di Rp18.408 dekat rekor terlemah. Rebound Wall Street Jumat malam hanya memulihkan sepertiga kejatuhan Kamis.",
    kenapaPenting:
      "Bank Indonesia masuk Rapat Dewan Gubernur 15-16 Desember dengan cadangan devisa US$147,9 miliar tetapi tanpa kelegaan eksternal: dot plot The Fed mengarah ke dua kenaikan lagi pada 2027 dan risiko MSCI Standalone belum selesai.",
    slug: "ihsg-tutup-pekan-minus-empat-persen-rdg-bi-menanti",
  },
  {
    no: 5,
    judul: "Harbolnas 12.12 Uji Daya Beli Akhir Tahun",
    ringkasan:
      "Puncak Harbolnas berlangsung Sabtu dengan target transaksi Rp40 triliun, naik dari Rp36,4 triliun tahun lalu. Rangkaian produk lokal berlanjut hingga 16 Desember sesudah hari puncak semua kategori.",
    kenapaPenting:
      "Hasil 12.12 menjadi bacaan konsumsi Desember tercepat: data November menunjukkan ritel dan mobil masih ekspansif sementara motor melandai, sehingga konsumen tetap berbelanja tetapi lebih peka harga.",
    slug: "harbolnas-1212-puncak-hari-ini-target-rp40-triliun",
  },
];
