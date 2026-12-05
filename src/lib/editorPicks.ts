export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Minggu, 6 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "Gedung Putih Beri Tenggat Audit AI",
    ringkasan:
      "Gugus tugas AI Gedung Putih menetapkan tenggat bagi enam lab terbesar — SpaceX, Google, Meta, Nvidia, OpenAI, dan Anthropic — untuk membentuk tim keamanan internal dan menunjuk auditor eksternal paling lambat 31 Desember 2026, disusul komite kepatuhan dewan pada 31 Januari 2027.",
    kenapaPenting:
      "Ini tenggat konkret pertama bagi pakta keamanan AI sukarela — dan karena pakta itu tidak mengikat, publik kini punya tanggal untuk menilai apakah perusahaan-perusahaan itu menepati janji.",
    slug: "gedung-putih-tetapkan-tenggat-audit-keamanan-ai-enam-lab",
  },
  {
    no: 2,
    judul: "MiniMax M4 Berlari di Atas Chip Huawei",
    ringkasan:
      "MiniMax meluncurkan M4, model 2,74 triliun parameter yang dirancang untuk chip Huawei Ascend 950DT. Sahamnya melonjak hingga 42 persen dalam perdagangan intraday dan ditutup naik 17,19 persen di Hong Kong pada 4 Desember.",
    kenapaPenting:
      "M4 menunjukkan Tiongkok kini membangun model AI yang memang dirancang untuk chip dalam negeri — jawaban langsung atas pembatasan ekspor chip Amerika.",
    slug: "minimax-m4-model-ai-terbesar-tiongkok-chip-huawei",
  },
  {
    no: 3,
    judul: "Huang Akui Chip Nvidia Diselundupkan",
    ringkasan:
      "Di bawah sumpah di hadapan Senat AS, CEO Nvidia Jensen Huang mengakui komputer berisi chip Nvidia telah diselundupkan ke Tiongkok — pembalikan dari bantahannya selama ini. Megaspeed, yang diduga membeli chip senilai lebih dari US$4,6 miliar, kini diselidiki Departemen Kehakiman.",
    kenapaPenting:
      "Sidang ini mengubah pengawasan ekspor chip dari urusan dagang menjadi urusan keamanan nasional, dengan senator dari kedua partai mengecam Huang dalam sidang lebih dari tiga jam.",
    slug: "jensen-huang-akui-chip-nvidia-diselundupkan-ke-tiongkok",
  },
  {
    no: 4,
    judul: "Seruan Migrasi Enkripsi Pascakuantum",
    ringkasan:
      "Delapan raksasa teknologi mendukung percepatan adopsi standar kriptografi pascakuantum. Saham Palo Alto naik 8 persen dan CrowdStrike 7 persen, sementara Bitcoin anjlok ke sekitar US$53.000.",
    kenapaPenting:
      "Seruan bersama ini menandai titik balik: migrasi enkripsi kini menjadi agenda industri, dan pasar sudah memilih pemenangnya di saham keamanan siber.",
    slug: "raksasa-teknologi-serukan-migrasi-enkripsi-pascakuantum",
  },
  {
    no: 5,
    judul: "Apple Tuduh OpenAI Curi 481 Rahasia Dagang",
    ringkasan:
      "Apple menuduh OpenAI mencuri 481 rahasia dagang, memanaskan perseteruan dua raksasa AI yang kini masuk ke ranah hukum.",
    kenapaPenting:
      "Sengketa ini menunjukkan perebutan keunggulan AI kini bergeser dari produk ke pengadilan — dan cara perusahaan melindungi pengetahuannya bisa membentuk ulang peta persaingan.",
    slug: "apple-tuduh-openai-curi-rahasia-dagang",
  },
];
