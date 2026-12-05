export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Sabtu, 5 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "Gemini Kini Beraksen Indonesia",
    ringkasan:
      "Google meluncurkan Gemini 4 Live dan Live Translate: respons suara 0,39 detik, penerjemahan langsung 70 lebih bahasa hampir dua kali lebih cepat, dan pilihan suara beraksen Indonesia bernama Pradipa.",
    kenapaPenting:
      "Suara menjadi medan persaingan berikutnya bagi asisten AI — dan untuk pertama kalinya, pengguna Indonesia mendapat aksen lokal, bukan sekadar bahasa Indonesia beraksen asing.",
    slug: "google-rilis-gemini-4-live-dan-live-translate",
  },
  {
    no: 2,
    judul: "TSMC Tambah US$100 Miliar di Arizona",
    ringkasan:
      "TSMC mengumumkan investasi tambahan US$100 miliar untuk kampus chip Phoenix saat peletakan batu pertama pabrik wafer kelima, di atas komitmen US$265 miliar sebelumnya. Acara dihadiri pimpinan Apple, AMD, Broadcom, dan Qualcomm, dengan rencana situs menampung 12 pabrik dan pusat riset. Kampus ini juga akan mendukung node A14 serta proses dua, tiga, dan empat nanometer.",
    kenapaPenting:
      "Tambahan ini menunjukkan permintaan chip AI dan chip canggih masih mendorong ekspansi manufaktur terbesar di luar Taiwan. Bagi rantai pasok global, Arizona makin menjadi pusat produksi strategis, bukan sekadar lokasi cadangan.",
    slug: "tsmc-tambah-investasi-us100-miliar-di-arizona",
  },
  {
    no: 3,
    judul: "Forum Bali Himpun Pipeline US$194 Miliar",
    ringkasan:
      "New Asia Forum perdana di Nusa Dua ditutup dengan minat investor atas pipeline proyek US$194 miliar dan lebih dari 30 MoU, didominasi energi dan kelistrikan. Presiden Prabowo membuka pelabuhan, bandara, jalan tol, dan kereta api untuk investasi swasta. Antler juga berkomitmen US$200 juta untuk lebih dari 100 perusahaan di Indonesia.",
    kenapaPenting:
      "Forum ini menguji apakah Danantara bisa mengubah minat investor global menjadi proyek nyata, termasuk infrastruktur digital dan pendanaan startup. Angka pipeline dan MoU baru berarti bila tindak lanjutnya dilaporkan dan terealisasi.",
    slug: "new-asia-forum-bali-himpun-minat-investasi-us194-miliar",
  },
  {
    no: 4,
    judul: "Merger Tesla–SpaceX",
    ringkasan:
      "Pemegang saham Tesla menyetujui paket kompensasi US$158,4 miliar untuk Elon Musk, sementara pembicaraan merger Tesla–SpaceX yang berpotensi membentuk raksasa US$3,5 triliun terus berjalan. Tesla juga menghentikan produksi Model S dan Model X.",
    kenapaPenting:
      "Jika terealisasi, ini menjadi salah satu merger terbesar dalam sejarah teknologi — dan menandai Tesla resmi beralih dari perusahaan mobil menjadi perusahaan AI dan robotika.",
    slug: "musk-alihkan-tesla-ke-ai-dan-robotika",
  },
  {
    no: 5,
    judul: "Pendapatan OpenAI Mandek",
    ringkasan:
      "WSJ melaporkan pendapatan OpenAI berjalan di laju tahunan US$50 miliar pada November, sekitar 20% di bawah target internal. Saham-saham AI tersungkur dan Nasdaq futures turun 1,9%.",
    kenapaPenting:
      "Pasar mulai menguji apakah valuasi perusahaan AI sebanding dengan pendapatan nyatanya — dan jawabannya, sejauh ini, belum meyakinkan.",
    slug: "pendapatan-openai-mandek-saham-ai-tersungkur",
  },
];
