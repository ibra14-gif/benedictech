export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Jumat, 4 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "Merger Tesla–SpaceX",
    ringkasan:
      "Pemegang saham Tesla menyetujui paket kompensasi US$158,4 miliar untuk Elon Musk, sementara pembicaraan merger Tesla–SpaceX yang berpotensi membentuk raksasa US$3,5 triliun terus berjalan. Tesla juga menghentikan produksi Model S dan Model X.",
    kenapaPenting:
      "Jika terealisasi, ini menjadi salah satu merger terbesar dalam sejarah teknologi — dan menandai Tesla resmi beralih dari perusahaan mobil menjadi perusahaan AI dan robotika.",
    slug: "musk-alihkan-tesla-ke-ai-dan-robotika",
  },
  {
    no: 2,
    judul: "Pendapatan OpenAI Mandek",
    ringkasan:
      "WSJ melaporkan pendapatan OpenAI berjalan di laju tahunan US$50 miliar pada November, sekitar 20% di bawah target internal. Saham-saham AI tersungkur dan Nasdaq futures turun 1,9%.",
    kenapaPenting:
      "Pasar mulai menguji apakah valuasi perusahaan AI sebanding dengan pendapatan nyatanya — dan jawabannya, sejauh ini, belum meyakinkan.",
    slug: "pendapatan-openai-mandek-saham-ai-tersungkur",
  },
  {
    no: 3,
    judul: "Alarm Enkripsi Pascakuantum",
    ringkasan:
      "Anthropic, OpenAI, Cloudflare, Amazon, Microsoft, Apple, Alphabet, dan Oracle mendukung percepatan adopsi standar kriptografi pascakuantum. Palo Alto naik 8% dan CrowdStrike 7%, sementara Bitcoin anjlok ke sekitar US$53.000.",
    kenapaPenting:
      "Delapan raksasa teknologi yang biasanya bersaing kini bersatu soal satu hal: enkripsi yang melindungi internet hari ini harus segera diganti sebelum komputer kuantum mampu memecahkannya.",
    slug: "raksasa-teknologi-serukan-migrasi-enkripsi-pascakuantum",
  },
  {
    no: 4,
    judul: "Warren Buffett Meninggal",
    ringkasan:
      "Raja investasi dan sosok paling berpengaruh di dunia pasar modal itu tutup usia di usia 96 tahun, menutup era enam dekade kepemimpinan Berkshire Hathaway.",
    kenapaPenting:
      "Enam dekade kepemimpinan Buffett membentuk cara dunia berinvestasi — kepergiannya menutup sebuah era yang tidak akan terulang.",
    slug: "warren-buffett-meninggal-dunia-96-tahun",
  },
  {
    no: 5,
    judul: "Ekonomi Digital Indonesia",
    ringkasan:
      "NTT Data menambah investasi pusat data di Jakarta; pasar pusat data RI diprediksi naik dari US$2,81 miliar (2025) menjadi US$6,08 miliar (2031). Di sisi lain, Flip memangkas sekitar 15% karyawan.",
    kenapaPenting:
      "Infrastruktur digital Indonesia tumbuh pesat, tapi di saat yang sama perusahaan teknologi masih harus berhemat — dua sisi dari satu ekonomi digital yang sedang dewasa.",
    slug: "ekonomi-digital-indonesia-tetap-tumbuh",
  },
];
