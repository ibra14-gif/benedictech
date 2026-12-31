export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Kamis, 31 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "182 Pusat Data, Pipeline 1,3 GW",
    ringkasan:
      "Indonesia memiliki 182 pusat data berkapasitas beroperasi sekitar 800 MW, 94 di Jakarta dan 16 di Batam, dengan tambahan pipeline investasi hingga 1,3 GW. Proyek pusat data NVIDIA di Kabil, Batam, senilai US$4,5 miliar telah memasuki tahap konstruksi.",
    kenapaPenting:
      "Chip NVIDIA ditegaskan dipakai untuk pusat data domestik, bukan diekspor kembali, dan posisi itu yang menjaga pasokan chip canggih dari pembatasan ekspor AS. Rencana GPU refurbished AWS masih dikaji, belum disetujui.",
    slug: "indonesia-182-pusat-data-800-mw-pipeline-1-3-gw-batam-nvidia-us4-5-miliar",
  },
  {
    no: 2,
    judul: "IHSG Tutup Tahun Turun 40,4 Persen",
    ringkasan:
      "IHSG ditutup menguat 0,60 persen ke 5.151,49 pada perdagangan terakhir 2026, Rabu, 30 Desember 2026, dengan nilai transaksi Rp24,3 triliun. Sepanjang tahun indeks terkoreksi 40,4 persen, berlawanan dengan S&P 500 yang naik 8,0 persen.",
    kenapaPenting:
      "Rupiah terdepresiasi 10,6 persen dan BI-Rate naik kumulatif 150 basis poin ke 6,25 persen. Konsultasi MSCI soal reformasi pasar modal masih berjalan hingga 30 April 2027, jadi keputusan indeks global itu penentu 2027.",
    slug: "ihsg-tutup-2026-di-5151-naik-0-60-persen-hari-terakhir-turun-40-4-persen-setahun",
  },
  {
    no: 3,
    judul: "Investasi AI Naik, Tata Kelola Tertinggal",
    ringkasan:
      "Cloudera menemukan 88 persen organisasi di Indonesia meningkatkan investasi AI dan 70 persen mengalokasikan sedikitnya US$500.000 per tahun. Sebanyak 98 persen perusahaan global pernah menarik kembali setidaknya satu deployment AI.",
    kenapaPenting:
      "Hambatan terbesarnya kelembagaan: 65 persen organisasi terhambat tata kelola dan kepatuhan, 88 persen dipengaruhi aturan lokasi dan kedaulatan data, dan 55 persen kekurangan keterampilan. Keterampilan pengawasan AI kini sama dicarinya dengan membangun model.",
    slug: "cloudera-88-persen-organisasi-indonesia-naikkan-investasi-ai-65-persen-terhambat-tata-kelola",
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
    judul: "Kripto Diatur: 121 Aksi OJK",
    ringkasan:
      "Peta Jalan IAKD OJK 2027 sampai 2031 memuat 121 rencana aksi dalam empat pilar, dengan 23,69 juta akun kripto dan aset digital tercatat hingga Oktober 2026. Transaksi spot Januari sampai Oktober 2026 mencapai Rp251,27 triliun.",
    kenapaPenting:
      "Investor kripto akan punya identitas tunggal seperti di pasar modal, ditambah pusat perdagangan terpusat dan dana pelindungan konsumen. Besaran dana dan tanggal SID belum diumumkan, jadi jangan anggap sudah berlaku.",
    slug: "peta-jalan-iakd-ojk-2027-2031-121-aksi-sid-kripto",
  },
];
