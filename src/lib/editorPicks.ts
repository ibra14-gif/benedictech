export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Kamis, 24 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "Ekspor SDA Satu Pintu DSI",
    ringkasan:
      "Mendag Budi Santoso menerbitkan Permendag 36, 37, dan 38 Tahun 2026 untuk ekspor batu bara, kelapa sawit, dan paduan besi. Mulai 1 Januari 2027, PT Danantara Sumber Daya Indonesia memvalidasi setiap Pemberitahuan Ekspor Barang ketiga komoditas itu lewat portal NADI.",
    kenapaPenting:
      "Aturan ini menindaklanjuti PP 45 Tahun 2026 untuk menekan under-invoicing, transfer pricing, dan pelarian devisa hasil ekspor. Dokumen perizinan tidak bertambah, Hak Ekspor 2026 tidak hangus, dan DSI bukan pihak dalam kontrak penjualan.",
    slug: "mendag-terbitkan-tiga-permendag-ekspor-sda-satu-pintu-dsi-1-januari-2027",
  },
  {
    no: 2,
    judul: "KIP Kuliah 2027 Naik 10.000 Kuota",
    ringkasan:
      "Pemerintah menargetkan KIP Kuliah 2027 menjangkau 220.000 mahasiswa baru, naik 10.000 dari target 2026, dengan prioritas keluarga Desil 1 sampai 4 dalam DTSEN. Desil 5 masih berpeluang lewat pertimbangan khusus, termasuk penghasilan keluarga tidak melebihi UMP.",
    kenapaPenting:
      "Bantuan pendidikan mencapai Rp8 juta per semester untuk akreditasi A dan Rp12 juta untuk kedokteran, plus biaya hidup Rp800.000 sampai Rp1.400.000 per bulan. Lulusan 2025 sampai 2027 bisa mendaftar, tetapi lolos seleksi masuk tidak otomatis menjamin bantuan.",
    slug: "kip-kuliah-2027-target-220-ribu-mahasiswa-prioritas-desil-1-4",
  },
  {
    no: 3,
    judul: "Banda Aceh Bidik 100 Startup",
    ringkasan:
      "Banda Aceh Academy dan Garuda Spark Innovation Hub diluncurkan Rabu, dengan target 100 usaha rintisan baru dalam lima tahun. Banda Aceh masuk 10 kota pertama Garuda Spark dari target 20 kota hingga 2029, didukung porsi Gen Z dan Gen Alpha 48 persen.",
    kenapaPenting:
      "Garuda Spark membuka keterampilan dasar, jejaring, dan akses investor, sementara BAA memberi pelatihan lanjutan dan pendampingan intensif. Fasilitasnya mencakup Startup Garage, AI Lab, dan GovTech Lab, terbuka untuk seluruh Aceh.",
    slug: "banda-aceh-academy-garuda-spark-diluncurkan-target-100-startup-lima-tahun",
  },
  {
    no: 4,
    judul: "Rupiah Terendah 52 Pekan",
    ringkasan:
      "IHSG turun 0,10 persen ke 5.186,45 pada Selasa, terseret BBRI yang memangkas 5,35 poin dan AMMN 5,09 poin. Rupiah spot melemah 0,24 persen ke Rp18.446 per dolar AS dan sempat menyentuh Rp18.453, level terendah 52 pekan.",
    kenapaPenting:
      "Sejak awal 2026 rupiah sudah terdepresiasi 10,59 persen. Rabu adalah hari perdagangan terakhir sebelum BEI libur Natal 24 dan 25 Desember, jadi likuiditas menipis dan gerak harga terasa lebih besar.",
    slug: "ihsg-turun-010-persen-518645-rupiah-rp18446-terendah-52-pekan",
  },
  {
    no: 5,
    judul: "Desakan UU AI Menguat",
    ringkasan:
      "Anggota Komisi I DPR Abraham Sridjaja mendesak undang-undang khusus AI segera dibuat. Sepanjang 2025 ada sekitar 3,66 miliar kunjungan dari Indonesia ke situs AI, terbanyak di Asia Tenggara, sementara dua rancangan Perpres AI masih berstatus rancangan.",
    kenapaPenting:
      "Perpres dinilai belum cukup karena sanksi pidana hanya bisa dimuat dalam undang-undang. Di lembaga negara, 85,3 persen dari 2.380 responden survei LAN pernah memakai AI, jadi risikonya bukan teori.",
    slug: "anggota-dpr-desak-uu-ai-data-366-miliar-kunjungan-platform-asing",
  },
];
