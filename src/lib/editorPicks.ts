export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Kamis, 10 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "Gemini Minis Punya Email Sendiri",
    ringkasan:
      "Google memperluas agen Gemini untuk bisnis ke seluruh dunia dan meluncurkan minis, subagen khusus di Workspace. Minis tim punya akun, email, dan Drive sendiri, dan administrator kini bisa memilih model Claude serta, pekan depan, model OpenAI.",
    kenapaPenting:
      "Agen AI mulai diperlakukan seperti rekan kerja dengan identitas dan izin sendiri, bukan sekadar fitur chat, dan Google kini menjual platformnya dengan model para pesaing di dalamnya.",
    slug: "google-luncurkan-gemini-minis-agen-kerja-punya-email-sendiri",
  },
  {
    no: 2,
    judul: "Exa Valuasi US$7 Miliar dalam Tujuh Bulan",
    ringkasan:
      "Exa Labs meraih Seri D US$500 juta yang dipimpin Menlo Ventures pada valuasi US$7 miliar, tujuh bulan setelah Seri C US$250 juta pada valuasi US$2,2 miliar. Perusahaan mengklaim lebih dari satu juta pengembang dan 8.000 perusahaan sebagai pengguna.",
    kenapaPenting:
      "Mesin pencari untuk agen, bukan untuk manusia, menjadi lapisan infrastruktur yang mahal karena agen membutuhkan data yang tepat dan mutakhir untuk mengerjakan tugas nyata.",
    slug: "exa-raih-us500-juta-valuasi-us7-miliar-untuk-pencarian-agen-ai",
  },
  {
    no: 3,
    judul: "Telkomsigma Lepas 70 Persen Collega",
    ringkasan:
      "Telkomsigma menandatangani perjanjian bersyarat pada 8 Desember 2026 untuk mendivestasikan seluruh 70 persen sahamnya di Collega kepada Vela Indonesia, entitas anak Vela Software. Penyelesaian masih bergantung pada persyaratan perjanjian dan nilai transaksi belum diumumkan.",
    kenapaPenting:
      "TelkomGroup makin memusatkan sumber daya pada telekomunikasi dan infrastruktur digital, sementara perangkat lunak perbankan Collega berpindah ke pemilik spesialis.",
    slug: "telkomsigma-lepas-70-persen-saham-collega-ke-vela-software",
  },
  {
    no: 4,
    judul: "Nano Banana 3 Pecah Gambar Jadi Layer",
    ringkasan:
      "Model gambar terbaru Google bisa mengisolasi objek dengan ketukan, memisahkan gambar datar menjadi layer latar, objek, dan teks, serta membuat latar transparan. Pengguna telah menghasilkan lebih dari 50 miliar gambar dengan model Nano Banana.",
    kenapaPenting:
      "Keluaran AI mulai menyerupai berkas kerja desainer: layer dan teks yang bisa disunting, bukan satu gambar datar yang harus diterima atau dibuat ulang.",
    slug: "google-nano-banana-3-bisa-pecah-gambar-jadi-layer",
  },
  {
    no: 5,
    judul: "Canva Luncurkan Cora setelah PHK 22 Persen",
    ringkasan:
      "Asisten AI baru Canva bekerja di seluruh platform dan disebut memangkas biaya AI hingga 90 persen, setelah restrukturisasi berdampak pada 1.271 orang dan pertumbuhan melambat pertama kalinya dalam satu dekade.",
    kenapaPenting:
      "Cora adalah taruhan bahwa AI desain masa depan adalah model khusus yang jauh lebih murah, bukan model frontier termahal, di hadapan lebih dari 250 juta pengguna.",
    slug: "canva-luncurkan-cora-setelah-phk-22-persen-karyawan",
  },
];
