export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Minggu, 27 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "Biznet Gio Jakarta Pulih, Backup Belum",
    ringkasan:
      "NEO Virtual Compute Jakarta pulih Sabtu pagi 26 Desember 2026 dan masuk pemantauan, sesudah 12 hari gangguan ransomware. GIO Backup Jawa Barat dan Banten pulih sehari sebelumnya.",
    kenapaPenting:
      "NEO Backup masih dipulihkan dan sebagian pelanggan masih sulit mengakses server, jadi status pulih layanan belum berarti situs pelanggan normal. Periksa layanan, data, dan cadangan mandiri sebelum mengembalikan trafik penuh.",
    slug: "biznet-gio-jakarta-pulih-monitoring-neo-backup-masih-dipulihkan",
  },
  {
    no: 2,
    judul: "Altman Usul Badan Federal AI",
    ringkasan:
      "CEO OpenAI Sam Altman meminta pemerintah Amerika Serikat membentuk badan federal khusus AI pada 23 Desember 2026. Badan itu hanya mengawasi laboratorium tercanggih dan sistem yang mampu menimbulkan bahaya katastrofik.",
    kenapaPenting:
      "Sistem tersebut diusulkan mematuhi batas kemampuan bersama dan syarat kasus keselamatan untuk melampauinya. Desakan uji keselamatan kini datang dari perusahaan pembangun modelnya sendiri, bukan hanya regulator.",
    slug: "sam-altman-usul-badan-federal-ai-batas-kemampuan-model",
  },
  {
    no: 3,
    judul: "Jaringan Nataru Dipantau 24 Jam",
    ringkasan:
      "Komdigi menyiagakan 11 posko utama dan 35 Balai Monitor selama libur Natal dan Tahun Baru, mengantisipasi 127,78 juta perjalanan. Trafik telekomunikasi diproyeksikan naik 14,1 persen.",
    kenapaPenting:
      "Operator mengoptimalkan 1.746 titik prioritas, menyiapkan 156 Mobile BTS, dan wajib menangani gangguan paling lambat tiga jam. Gangguan sinyal bisa dilaporkan lewat Call Center 159.",
    slug: "komdigi-11-posko-35-balai-monitor-jaringan-nataru-trafik-naik-14-1-persen",
  },
  {
    no: 4,
    judul: "PP TUNAS Tutup 31 Desember",
    ringkasan:
      "Komdigi memberi kesempatan kepada seluruh penyelenggara sistem elektronik menyelesaikan penilaian mandiri risiko bagi anak hingga 31 Desember 2026. Hingga 10 November 2026 laporan yang masuk baru 254 produk, layanan, dan fitur dari 95 penyelenggara.",
    kenapaPenting:
      "Layanan yang tidak memenuhi kewajiban itu dapat langsung ditetapkan berprofil risiko tinggi, dan anak di bawah 16 tahun tidak dapat memiliki akun di platform berisiko tinggi. Evaluasi pemerintah ditargetkan Maret 2027, jadi tenggat ini batas terakhir platform menilai risikonya sendiri.",
    slug: "pp-tunas-tenggat-penilaian-mandiri-31-desember-baru-254-layanan-melapor",
  },
  {
    no: 5,
    judul: "AI Berdaulat UGM dan Volantis",
    ringkasan:
      "FMIPA UGM dan Volantis Technology menandatangani kerja sama riset AI berdaulat pada 21 Desember 2026. Fokusnya mesin inferensi yang lebih efisien di berbagai perangkat keras dan model bahasa besar yang sesuai karakteristik bahasa Indonesia.",
    kenapaPenting:
      "Tujuannya kendali data sensitif tetap di pengguna, dengan harapan jangka panjang AI bisa berjalan di laptop tanpa token atau langganan. Ini masih tahap riset, nama model dan jadwal peluncurannya belum diumumkan, jadi klaim kualitas dan biaya belum bisa diuji.",
    slug: "fmipa-ugm-volantis-riset-ai-berdaulat-mesin-inferensi-model-bahasa-indonesia",
  },
];
