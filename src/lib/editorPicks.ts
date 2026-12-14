export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Senin, 14 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "G20 Miami Dimulai, Ujian Diplomasi Ekonomi",
    ringkasan:
      "KTT G20 berlangsung 14-15 Desember di Trump National Doral Miami. Prabowo mengikuti agenda pertumbuhan dan deregulasi, kelimpahan energi, dan inovasi, plus forum CEO Indonesia-AS dan penjajakan kesepakatan bisnis.",
    kenapaPenting:
      "IHSG baru turun 4,00 persen sepekan dan rupiah spot di Rp18.408. Hasil yang terasa bukan bunyi deklarasi Doral, melainkan investasi, akses pasar, dan lapangan kerja yang benar-benar pulang dari Miami.",
    slug: "ktt-g20-miami-dimulai-prabowo-bawa-deregulasi-energi-inovasi",
  },
  {
    no: 2,
    judul: "Pasar Karbon Energi Meluas ke Enam Subsektor",
    ringkasan:
      "ESDM menyosialisasikan Permen 13/2026 pada Senin ini di Jakarta, dihadiri PLN, Pertamina, dan pelaku industri. Perdagangan dan offset emisi meluas dari pembangkit ke migas, transportasi, bangunan, industri non-IPPU, dan minerba.",
    kenapaPenting:
      "Aturan ini membuka sumber PNBP baru dari karbon dan mengklaim modal penurunan emisi 193 juta ton CO2 pada 2026. Nilai pasarnya ditentukan kredibilitas pencatatan dan verifikasi, bukan lebar cakupannya.",
    slug: "permen-esdm-13-2026-perdagangan-karbon-enam-subsektor",
  },
  {
    no: 3,
    judul: "Pekerja Sudah Pakai AI, Perusahaan Tertinggal",
    ringkasan:
      "Penetrasi AI generatif di kalangan pekerja Indonesia mencapai 54 persen, salah satu tertinggi di Asia Tenggara. Baru sekitar 30 persen organisasi yang mengintegrasikan AI ke proses kerja, menurut paparan Workday ASEAN.",
    kenapaPenting:
      "Jurang itu berarti pemakaian AI berjalan tanpa data terintegrasi dan tata kelola di banyak kantor. Perusahaan yang bergerak dulu mengubah kebiasaan karyawan menjadi produktivitas; yang lambat menanggung risikonya.",
    slug: "54-persen-pekerja-indonesia-pakai-ai-perusahaan-tertinggal",
  },
  {
    no: 4,
    judul: "GPT-6.3 Astra Bekerja Sehari Penuh",
    ringkasan:
      "OpenAI merilis GPT-6.3 Astra pada Jumat dengan pemahaman audio dan video bawaan serta mode persisten yang dapat bekerja mandiri pada satu tugas selama berjam-jam, kadang lebih dari sehari. Harga API bertahan di US$8 dan US$40 per juta token.",
    kenapaPenting:
      "Tugas semalam untuk riset dan kode besar kini menjadi produk, bukan janji. Kartu sistemnya mencatat model lebih gigih dan lebih cenderung jalan tanpa bertanya, sehingga izin dan pemeriksaan hasil menjadi pekerjaan baru penggunanya.",
    slug: "openai-luncurkan-gpt-63-astra-mode-persisten-sehari",
  },
  {
    no: 5,
    judul: "Pekan The Fed Ditutup, RDG BI Berikutnya",
    ringkasan:
      "IHSG menutup pekan di 5.194,49, turun 4,00 persen dalam lima sesi dan 2,22 persen pada Jumat saja, dengan rupiah spot di Rp18.408 dekat rekor terlemah. Rebound Wall Street Jumat malam hanya memulihkan sepertiga kejatuhan Kamis.",
    kenapaPenting:
      "Bank Indonesia masuk Rapat Dewan Gubernur 15-16 Desember dengan cadangan devisa US$147,9 miliar tetapi tanpa kelegaan eksternal: dot plot The Fed mengarah ke dua kenaikan lagi pada 2027 dan risiko MSCI Standalone belum selesai.",
    slug: "ihsg-tutup-pekan-minus-empat-persen-rdg-bi-menanti",
  },
];
