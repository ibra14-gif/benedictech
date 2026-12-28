export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Senin, 28 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "Bank Siaga Siber 24 Jam Nataru",
    ringkasan:
      "OJK meminta perbankan memantau keamanan sistem 24 jam setiap hari selama libur akhir tahun. BSSN mencatat sekitar 3,3 miliar lalu lintas anomali siber hingga pertengahan November 2026, dengan ancaman terbesar berupa malware.",
    kenapaPenting:
      "Bank wajib punya mekanisme menunda transaksi atau menutup sementara kanal pembayaran bila terdeteksi fraud berisiko tinggi, dan tanggung jawab keamanan tidak beralih ke vendor. Nasabah tetap jangan berikan OTP atau PIN kepada siapa pun.",
    slug: "bank-siaga-siber-24-jam-nataru-ojk-komdigi-bi-3-3-miliar-anomali",
  },
  {
    no: 2,
    judul: "Lisensi Berita Meta di Atas US$100 Juta",
    ringkasan:
      "Dokumen pengadilan Entrepreneur Media mengutip kesaksian pimpinan lisensi Meta: lebih dari US$100 juta per tahun untuk kesepakatan berita bagi produk AI. Satu penerbit menerima US$11,2 juta setahun untuk penggunaan real-time.",
    kenapaPenting:
      "Hak melatih model dari arsip penerbit yang sama dihargai tambahan US$4,39 juta per tahun, dan hanya 0,24 persen respons Meta AI dalam satu pengujian internal menyertakan sitasi eksternal. Angka ini versi penggugat, belum diputus hakim.",
    slug: "meta-lisensi-berita-lebih-us100-juta-setahun-dokumen-pengadilan",
  },
  {
    no: 3,
    judul: "Beasiswa Astra Tutup 31 Desember",
    ringkasan:
      "Beasiswa Kuliah Astra YPA-MDR 2027 untuk siswa kelas XII SMA dan SMK binaan yang lulus pada 2027 gelombang berjalannya tutup 31 Desember 2026. Dukungan mencapai Rp230 juta per siswa di Politeknik Astra.",
    kenapaPenting:
      "Biaya pendidikan dibebaskan 100 persen, uang saku Rp2,1 juta per bulan, dan asrama enam bulan pertama. Syarat kunci: sekolah binaan YPA-MDR dan nilai rapor kelas X dan XI minimal 75.",
    slug: "beasiswa-kuliah-astra-ypa-mdr-2027-tutup-31-desember-uang-saku-rp2-1-juta",
  },
  {
    no: 4,
    judul: "Biznet Gio Jakarta Pulih, Backup Belum",
    ringkasan:
      "NEO Virtual Compute Jakarta pulih Sabtu pagi 26 Desember 2026 dan masuk pemantauan, sesudah 12 hari gangguan ransomware. GIO Backup Jawa Barat dan Banten pulih sehari sebelumnya.",
    kenapaPenting:
      "NEO Backup masih dipulihkan dan sebagian pelanggan masih sulit mengakses server, jadi status pulih layanan belum berarti situs pelanggan normal. Periksa layanan, data, dan cadangan mandiri sebelum mengembalikan trafik penuh.",
    slug: "biznet-gio-jakarta-pulih-monitoring-neo-backup-masih-dipulihkan",
  },
  {
    no: 5,
    judul: "Altman Usul Badan Federal AI",
    ringkasan:
      "CEO OpenAI Sam Altman meminta pemerintah Amerika Serikat membentuk badan federal khusus AI pada 23 Desember 2026. Badan itu hanya mengawasi laboratorium tercanggih dan sistem yang mampu menimbulkan bahaya katastrofik.",
    kenapaPenting:
      "Sistem tersebut diusulkan mematuhi batas kemampuan bersama dan syarat kasus keselamatan untuk melampauinya. Desakan uji keselamatan kini datang dari perusahaan pembangun modelnya sendiri, bukan hanya regulator.",
    slug: "sam-altman-usul-badan-federal-ai-batas-kemampuan-model",
  },
];
