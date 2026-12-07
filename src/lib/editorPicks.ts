export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Senin, 7 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "OpenAI & Anthropic Temukan Celah Kriptografi",
    ringkasan:
      "Dalam pernyataan bersama pada 5 Desember, OpenAI dan Anthropic mengonfirmasi model mereka yang belum dirilis menemukan kelemahan pada matematika yang melindungi internet — namun menegaskan temuan itu bukan ancaman langsung. Keduanya mempercepat migrasi ke kriptografi pascakuantum ke paruh pertama 2027.",
    kenapaPenting:
      "Ini pengakuan langsung pertama dari dua lab AI terbesar bahwa model mereka bisa menemukan kelemahan enkripsi — dan pasar langsung bereaksi, dengan Bitcoin jatuh ke kisaran US$41.000.",
    slug: "openai-anthropic-temukan-celah-kriptografi-internet",
  },
  {
    no: 2,
    judul: "YouTube Coret Lagu AI dari Uang Langganan",
    ringkasan:
      "Mulai 4 Desember, lagu yang sepenuhnya dibuat AI tidak lagi mendapat bagian dari royalti langganan YouTube Premium dan YouTube Music. YouTube juga menggulirkan alat pendeteksi tiruan suara nyanyian dan label tiga tingkat untuk peran AI dalam lagu.",
    kenapaPenting:
      "Platform musik terbesar di dunia akhirnya menarik garis soal uang: lagu AI boleh tayang, tetapi tidak dibayar dari langganan — dan Tidal melangkah lebih jauh dengan larangan penuh mulai 9 Desember.",
    slug: "youtube-coret-lagu-ai-penuh-dari-pembayaran-langganan",
  },
  {
    no: 3,
    judul: "SBI Suntik US$270 Juta ke Ajaib",
    ringkasan:
      "SBI Holdings menginvestasikan US$270 juta ke Ajaib untuk 20 persen saham, salah satu penggalangan dana teknologi terbesar di Indonesia sejak 2022. Kemitraan ini mengincar transaksi kripto lintas negara, termasuk kemungkinan stablecoin berbasis yen, di tengah 22,7 juta investor kripto terdaftar di bawah OJK.",
    kenapaPenting:
      "Investasi ini menandai fase baru ekosistem startup Indonesia: bukan lagi soal bakar uang mengejar pengguna, melainkan kepatuhan, profitabilitas, dan infrastruktur keuangan regional.",
    slug: "sbi-holdings-suntik-us270-juta-ke-ajaib",
  },
  {
    no: 4,
    judul: "Gedung Putih Beri Tenggat Audit AI",
    ringkasan:
      "Gugus tugas AI Gedung Putih menetapkan tenggat bagi enam lab terbesar — SpaceX, Google, Meta, Nvidia, OpenAI, dan Anthropic — untuk membentuk tim keamanan internal dan menunjuk auditor eksternal paling lambat 31 Desember 2026, disusul komite kepatuhan dewan pada 31 Januari 2027.",
    kenapaPenting:
      "Ini tenggat konkret pertama bagi pakta keamanan AI sukarela — dan karena pakta itu tidak mengikat, publik kini punya tanggal untuk menilai apakah perusahaan-perusahaan itu menepati janji.",
    slug: "gedung-putih-tetapkan-tenggat-audit-keamanan-ai-enam-lab",
  },
  {
    no: 5,
    judul: "MiniMax M4 Berlari di Atas Chip Huawei",
    ringkasan:
      "MiniMax meluncurkan M4, model 2,74 triliun parameter yang dirancang untuk chip Huawei Ascend 950DT. Sahamnya melonjak hingga 42 persen dalam perdagangan intraday dan ditutup naik 17,19 persen di Hong Kong pada 4 Desember.",
    kenapaPenting:
      "M4 menunjukkan Tiongkok kini membangun model AI yang memang dirancang untuk chip dalam negeri — jawaban langsung atas pembatasan ekspor chip Amerika.",
    slug: "minimax-m4-model-ai-terbesar-tiongkok-chip-huawei",
  },
];
