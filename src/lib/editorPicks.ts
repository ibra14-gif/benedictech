export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Jumat, 11 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "CPI Sesuai Ramalan, Pasar Tetap Jatuh",
    ringkasan:
      "Inflasi AS November bertahan di 3,7 persen tahunan dan inti di 2,9 persen, persis konsensus. Dow tetap anjlok 3,13 persen karena data itu membenarkan dot plot The Fed yang mengarah ke dua kenaikan lagi pada 2027.",
    kenapaPenting:
      "Data yang tidak mengejutkan tetap bisa menggerakkan pasar ketika levelnya mengunci jalur suku bunga. Bagi Indonesia, dolar di 105,75 dan rupiah di kisaran Rp18.380-an mempersempit ruang Bank Indonesia.",
    slug: "cpi-as-sesuai-ramalan-wall-street-jatuh-tiga-persen",
  },
  {
    no: 2,
    judul: "Pendanaan AI Mulai Tersendat",
    ringkasan:
      "Nvidia mengonfirmasi subpoena grand jury soal Megaspeed dan memperingatkan mitra pusat data kesulitan modal, dengan eksposur jaminan naik ke US$118 miliar. Nscale menunda pusat data Anthropic US$45 miliar karena pembiayaan belum terkunci.",
    kenapaPenting:
      "Ledakan AI kini diuji bukan oleh permintaan, melainkan oleh pembiayaan, lahan, dan listrik. Kapasitas yang dijanjikan dalam kontrak dapat tertunda sebelum satu server pun menyala.",
    slug: "nvidia-ungkap-subpoena-megaspeed-nscale-tunda-pusat-data-anthropic",
  },
  {
    no: 3,
    judul: "Mobil November Rekor, Listrik Tiongkok Teratas",
    ringkasan:
      "Gaikindo mencatat wholesales 84.985 unit pada November, tertinggi sepanjang 2026. Chery Q memimpin model dengan 4.644 unit, disusul BYD Atto 1 sebanyak 4.605 unit, sementara Toyota tetap merek nomor satu.",
    kenapaPenting:
      "Mobil listrik Tiongkok kini memimpin daftar model, bukan sekadar ikut bersaing. Gabungan BYD, Chery, dan Jaecoo menguasai sekitar 16,1 persen pasar November.",
    slug: "penjualan-mobil-november-2026-rekor-chery-q-byd-atto-1-teratas",
  },
  {
    no: 4,
    judul: "Gemini Minis Punya Email Sendiri",
    ringkasan:
      "Google memperluas agen Gemini untuk bisnis ke seluruh dunia dan meluncurkan minis, subagen khusus di Workspace. Minis tim punya akun, email, dan Drive sendiri, dan administrator kini bisa memilih model Claude serta, pekan depan, model OpenAI.",
    kenapaPenting:
      "Agen AI mulai diperlakukan seperti rekan kerja dengan identitas dan izin sendiri, bukan sekadar fitur chat, dan Google kini menjual platformnya dengan model para pesaing di dalamnya.",
    slug: "google-luncurkan-gemini-minis-agen-kerja-punya-email-sendiri",
  },
  {
    no: 5,
    judul: "Exa Valuasi US$7 Miliar dalam Tujuh Bulan",
    ringkasan:
      "Exa Labs meraih Seri D US$500 juta yang dipimpin Menlo Ventures pada valuasi US$7 miliar, tujuh bulan setelah Seri C US$250 juta pada valuasi US$2,2 miliar. Perusahaan mengklaim lebih dari satu juta pengembang dan 8.000 perusahaan sebagai pengguna.",
    kenapaPenting:
      "Mesin pencari untuk agen, bukan untuk manusia, menjadi lapisan infrastruktur yang mahal karena agen membutuhkan data yang tepat dan mutakhir untuk mengerjakan tugas nyata.",
    slug: "exa-raih-us500-juta-valuasi-us7-miliar-untuk-pencarian-agen-ai",
  },
];
