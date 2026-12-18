export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Jumat, 18 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "IHSG Turun Lima Hari, Rupiah Rp18.430",
    ringkasan:
      "IHSG ditutup melemah 0,29 persen ke 5.061,28 pada Kamis, pelemahan hari kelima berturut-turut dan penutupan terendah sejak 6 November. Rupiah spot melemah ke Rp18.430 per dolar AS dan sempat menyentuh Rp18.450, sehari setelah BI Rate naik ke 6,25 persen.",
    kenapaPenting:
      "Kenaikan suku bunga total 150 basis poin sepanjang 2026 belum menstabilkan rupiah. Jika rupiah kembali melewati Rp18.450, pasar akan memperhitungkan kenaikan BI Rate berikutnya dan biaya pinjaman yang lebih mahal memasuki 2027.",
    slug: "ihsg-turun-lima-hari-5061-rupiah-rp18430-terlemah",
  },
  {
    no: 2,
    judul: "Gemini Titanium Dikunci, 140 Celah Ditemukan",
    ringkasan:
      "Google memperkenalkan Gemini Titanium, model AI keamanan siber yang hanya dibuka lewat tier Fairwind Beacon untuk operator infrastruktur kritis, pemerintah sekutu, dan penguji terotorisasi. Dalam pengujian Chrome, model ini menemukan 140 celah Chromium yang belum dikenal.",
    kenapaPenting:
      "Standar pertahanan naik kelas sementara akses alat terbaik dibatasi untuk yang terverifikasi. Sesudah ransomware melumpuhkan penyedia cloud lokal, cadangan data terpisah dan rencana pemulihan yang teruji menjadi kebutuhan dasar, bukan pelengkap.",
    slug: "google-gemini-titanium-dikunci-partner-temukan-140-celah-chromium",
  },
  {
    no: 3,
    judul: "SNPMB 2027: Kuota Naik, TKA Wajib",
    ringkasan:
      "SNPMB 2027 resmi diluncurkan pada 15 Desember 2026 dengan lima perubahan penting. Kuota siswa eligible SNBP naik menjadi 30 persen untuk sekolah akreditasi B dan 20 persen untuk akreditasi C, dan nilai lengkap TKA menjadi syarat pendaftaran SNBP.",
    kenapaPenting:
      "Pengumuman kuota sekolah pada 29 Desember 2026 adalah tenggat terdekat. Siswa kelas akhir perlu memastikan nilai TKA lengkap dan data rapor sekolah benar sejak sekarang, karena lulus SNBP berarti tidak boleh ikut UTBK-SNBT maupun Seleksi Mandiri.",
    slug: "snpmb-2027-diluncurkan-kuota-snbp-naik-tka-wajib",
  },
  {
    no: 4,
    judul: "BI Rate 6,25 Persen, Rupiah Diuji Stabil",
    ringkasan:
      "Bank Indonesia menaikkan BI Rate 25 basis poin menjadi 6,25 persen pada Rabu, kenaikan kedua berturut-turut. IHSG ditutup turun 0,87 persen ke 5.076,01, terendah sejak 9 November, sedangkan rupiah spot menguat tipis ke Rp18.385 per dolar AS.",
    kenapaPenting:
      "Biaya dana perusahaan dan kredit rumah tangga akan naik, sementara asing sudah keluar US$1,31 miliar dari saham pada kuartal IV. Yang menentukan adalah apakah rupiah benar-benar stabil, atau BI harus menaikkan suku bunga lagi di awal 2027.",
    slug: "bi-rate-naik-625-persen-ihsg-5076-rupiah-menguat-tipis",
  },
  {
    no: 5,
    judul: "Nvidia Berhenti Kirim Chip Legal ke Tiongkok",
    ringkasan:
      "Nvidia menangguhkan pengiriman empat chip AI ke Tiongkok yang sebenarnya masih diizinkan aturan ekspor AS, termasuk L20 dan RTX Pro 6000D. Pembatalan RTX Pro 5500 memukul rencana belanja ByteDance, Alibaba, dan Tencent senilai lebih dari US$35 miliar.",
    kenapaPenting:
      "Akses chip kini ditentukan politik ekspor, bukan hanya harga dan stok. Indonesia ikut terdampak penundaan pengiriman bulan lalu, sehingga rencana kapasitas AI yang bergantung pada satu pemasok perlu diuji ulang.",
    slug: "nvidia-hentikan-kiriman-chip-ai-ke-tiongkok-empat-produk",
  },
];
