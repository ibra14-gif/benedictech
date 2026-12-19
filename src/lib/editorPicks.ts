export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Sabtu, 19 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "IHSG Rebound 2,57 Persen, Terbaik di Asia",
    ringkasan:
      "IHSG ditutup melonjak 2,57 persen ke 5.191,49 pada Jumat, kenaikan terbaik di bursa Asia hari itu, mengakhiri pelemahan lima hari beruntun. Rupiah spot menguat 0,12 persen ke Rp18.408 per dolar AS, dua hari sesudah BI Rate naik ke 6,25 persen.",
    kenapaPenting:
      "Satu hari rebound belum mengubah rupiah di kisaran Rp18.400 dan imbal hasil obligasi acuan di atas 8 persen. Jika penguatan berlanjut, tekanan kenaikan BI Rate berikutnya mereda; jika rupiah kembali melewati Rp18.450, pasar kembali memperhitungkan pengetatan.",
    slug: "ihsg-rebound-257-persen-5191-rupiah-rp18408",
  },
  {
    no: 2,
    judul: "Biznet Gio Hari Kelima: Data Mungkin Hilang",
    ringkasan:
      "Lima hari sesudah serangan ransomware sejak Senin, Biznet Gio mengakui data pelanggan pada layanan terdampak berpotensi hilang dan cakupannya belum dapat dipastikan. Sebagian besar layanan sudah pulih, tetapi NEO Virtual Compute Jakarta dan beberapa layanan lain masih dalam pemulihan.",
    kenapaPenting:
      "Backup internal ikut diserang, sehingga cadangan yang seharusnya menjadi jalan keluar ikut terdampak. Kompensasi baru dibahas sesudah penanganan selesai, jadi perusahaan pelanggan perlu cadangan terpisah yang pemulihannya benar-benar pernah diuji.",
    slug: "biznet-gio-hari-kelima-ransomware-data-pelanggan-berpotensi-hilang",
  },
  {
    no: 3,
    judul: "AI Camp 2027: 80.000 Kursi Gratis",
    ringkasan:
      "Kemenko PMK bersama Dicoding membuka beasiswa AI Camp 2027 powered by DBS Foundation yang sepenuhnya gratis bagi 80.000 peserta, dengan tiga jalur dari microlearning sampai intensif. Kuota intensif 3.000 peserta terpilih dari siswa SMK dan mahasiswa.",
    kenapaPenting:
      "Batas pendaftaran intensif bagi siswa SMK adalah 31 Desember 2026, kurang dari dua pekan lagi, sedangkan jalur lain dibuka hingga 31 Januari 2027. Jalur progresif dan intensif mengarah ke peran AI Engineer dan Data Scientist lengkap dengan proyek nyata.",
    slug: "beasiswa-ai-camp-2027-80000-peserta-tenggat-smk-31-desember",
  },
  {
    no: 4,
    judul: "IHSG Turun Lima Hari, Rupiah Rp18.430",
    ringkasan:
      "IHSG ditutup melemah 0,29 persen ke 5.061,28 pada Kamis, pelemahan hari kelima berturut-turut dan penutupan terendah sejak 6 November. Rupiah spot melemah ke Rp18.430 per dolar AS dan sempat menyentuh Rp18.450, sehari setelah BI Rate naik ke 6,25 persen.",
    kenapaPenting:
      "Kenaikan suku bunga total 150 basis poin sepanjang 2026 belum menstabilkan rupiah. Jika rupiah kembali melewati Rp18.450, pasar akan memperhitungkan kenaikan BI Rate berikutnya dan biaya pinjaman yang lebih mahal memasuki 2027.",
    slug: "ihsg-turun-lima-hari-5061-rupiah-rp18430-terlemah",
  },
  {
    no: 5,
    judul: "Gemini Titanium Dikunci, 140 Celah Ditemukan",
    ringkasan:
      "Google memperkenalkan Gemini Titanium, model AI keamanan siber yang hanya dibuka lewat tier Fairwind Beacon untuk operator infrastruktur kritis, pemerintah sekutu, dan penguji terotorisasi. Dalam pengujian Chrome, model ini menemukan 140 celah Chromium yang belum dikenal.",
    kenapaPenting:
      "Standar pertahanan naik kelas sementara akses alat terbaik dibatasi untuk yang terverifikasi. Sesudah ransomware melumpuhkan penyedia cloud lokal, cadangan data terpisah dan rencana pemulihan yang teruji menjadi kebutuhan dasar, bukan pelengkap.",
    slug: "google-gemini-titanium-dikunci-partner-temukan-140-celah-chromium",
  },
];
