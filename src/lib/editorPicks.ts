export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Rabu, 23 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "Rupiah Terendah 52 Pekan",
    ringkasan:
      "IHSG turun 0,10 persen ke 5.186,45 pada Selasa, terseret BBRI yang memangkas 5,35 poin dan AMMN 5,09 poin. Rupiah spot melemah 0,24 persen ke Rp18.446 per dolar AS dan sempat menyentuh Rp18.453, level terendah 52 pekan.",
    kenapaPenting:
      "Sejak awal 2026 rupiah sudah terdepresiasi 10,59 persen. Rabu adalah hari perdagangan terakhir sebelum BEI libur Natal 24 dan 25 Desember, jadi likuiditas menipis dan gerak harga terasa lebih besar.",
    slug: "ihsg-turun-010-persen-518645-rupiah-rp18446-terendah-52-pekan",
  },
  {
    no: 2,
    judul: "Desakan UU AI Menguat",
    ringkasan:
      "Anggota Komisi I DPR Abraham Sridjaja mendesak undang-undang khusus AI segera dibuat. Sepanjang 2025 ada sekitar 3,66 miliar kunjungan dari Indonesia ke situs AI, terbanyak di Asia Tenggara, sementara dua rancangan Perpres AI masih berstatus rancangan.",
    kenapaPenting:
      "Perpres dinilai belum cukup karena sanksi pidana hanya bisa dimuat dalam undang-undang. Di lembaga negara, 85,3 persen dari 2.380 responden survei LAN pernah memakai AI, jadi risikonya bukan teori.",
    slug: "anggota-dpr-desak-uu-ai-data-366-miliar-kunjungan-platform-asing",
  },
  {
    no: 3,
    judul: "ION Uji Jaringan Terbuka UMKM",
    ringkasan:
      "PT Indonesia Open Network memulai fase pilot perdagangan digital terbuka pada Selasa, setelah enam bulan pengembangan. Targetnya lebih dari 100.000 transaksi pada tahun pertama, dengan potensi sekitar 30 juta UMKM penjual.",
    kenapaPenting:
      "Modelnya menghubungkan aplikasi bank, telekomunikasi, dan ritel agar UMKM tidak membuka toko di tiap aplikasi. ApindoMart sudah bertransaksi, integrasi aplikasi perbankan ditargetkan mulai Januari 2027.",
    slug: "ion-mulai-pilot-perdagangan-digital-terbuka-target-100-ribu-transaksi-umkm",
  },
  {
    no: 4,
    judul: "IHSG Datar, Rating BBB+ Bertahan",
    ringkasan:
      "IHSG hanya naik 0,01 persen ke 5.191,83 pada Senin, meski R&I mempertahankan peringkat utang Indonesia di BBB+ dengan prospek stabil. Nilai transaksi Rp7,46 triliun, enam sektor menghijau dipimpin perindustrian 2,81 persen, dan BMRI menjadi penopang utama indeks.",
    kenapaPenting:
      "Minim katalis dan pekan perdagangan tiga hari membuat pasar bergerak sideways. Rupiah spot menguat tipis ke Rp18.402, tetapi sudah terdepresiasi lebih dari 10 persen sejak awal tahun. Phintraco memperkirakan IHSG Selasa di kisaran 5.150 sampai 5.250.",
    slug: "ihsg-datar-519183-rating-bbb-bertahan-rupiah-rp18402-jelang-natal",
  },
  {
    no: 5,
    judul: "25 Media Kendalikan Data untuk AI",
    ringkasan:
      "AMSI meluncurkan Syfthub AMSInews pada Senin, infrastruktur kolektif agar penerbit menyediakan akses legal data jurnalistik bagi pengembang, peneliti, dan platform AI. Sekitar 25 media anggota terintegrasi, diuji di Tempo Digital, Republika, dan Hukumonline.",
    kenapaPenting:
      "Sistem terfederasi membuat data tetap di server penerbit dan respons API terenkripsi atau berupa vektor. Riset internal AMSI menyebut perayapan bot AI tanpa izin membebani 20 sampai 30 persen biaya infrastruktur server media, jadi saluran resmi ini juga soal biaya.",
    slug: "amsi-luncurkan-syfthub-amsinews-25-media-kendali-data-jurnalistik-ai",
  },
];
