export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Rabu, 9 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "Nano Banana 3 Pecah Gambar Jadi Layer",
    ringkasan:
      "Model gambar terbaru Google bisa mengisolasi objek dengan ketukan, memisahkan gambar datar menjadi layer latar, objek, dan teks, serta membuat latar transparan. Pengguna telah menghasilkan lebih dari 50 miliar gambar dengan model Nano Banana.",
    kenapaPenting:
      "Keluaran AI mulai menyerupai berkas kerja desainer: layer dan teks yang bisa disunting, bukan satu gambar datar yang harus diterima atau dibuat ulang.",
    slug: "google-nano-banana-3-bisa-pecah-gambar-jadi-layer",
  },
  {
    no: 2,
    judul: "Canva Luncurkan Cora setelah PHK 22 Persen",
    ringkasan:
      "Asisten AI baru Canva bekerja di seluruh platform dan disebut memangkas biaya AI hingga 90 persen, setelah restrukturisasi berdampak pada 1.271 orang dan pertumbuhan melambat pertama kalinya dalam satu dekade.",
    kenapaPenting:
      "Cora adalah taruhan bahwa AI desain masa depan adalah model khusus yang jauh lebih murah, bukan model frontier termahal, di hadapan lebih dari 250 juta pengguna.",
    slug: "canva-luncurkan-cora-setelah-phk-22-persen-karyawan",
  },
  {
    no: 3,
    judul: "NYT Gugat SpaceXAI soal Latihan Grok",
    ringkasan:
      "Gugatan 41 halaman menuduh unit AI Elon Musk memakai jutaan karya berhak cipta Times tanpa izin dan Grok mengulang artikel berbayar, termasuk teks lengkap artikel The Athletic.",
    kenapaPenting:
      "Kasus ini menguji apakah jurnalisme menjadi bahan baku gratis bagi AI atau sumber daya yang harus dilisensikan, seperti perjanjian Times dengan Amazon.",
    slug: "new-york-times-gugat-spacexai-soal-latihan-grok",
  },
  {
    no: 4,
    judul: "Kesepakatan Rahasia Nvidia dengan Beijing",
    ringkasan:
      "Di hadapan anggota parlemen AS, Jensen Huang menyebut kesepakatan dengan regulator Tiongkok itu perjanjian non-publik, bukan rahasia. Ketentuan akuisisi Mellanox senilai US$6,9 miliar itu diduga membantu DeepSeek melatih model V3 dengan chip H800 dan jaringan InfiniBand.",
    kenapaPenting:
      "Kasus ini menunjukkan kontrol ekspor chip bisa diakali lewat jaringan, bukan lewat chipnya, dan menempatkan Nvidia di tengah pusaran geopolitik teknologi AS-Tiongkok.",
    slug: "nvidia-kesepakatan-rahasia-beijing-bantu-lab-ai-tiongkok",
  },
  {
    no: 5,
    judul: "Tesla-SpaceX Batal Merger",
    ringkasan:
      "Dalam pengajuan ke SEC pada 7 Desember, Tesla dan SpaceX menyatakan pembicaraan merger dihentikan karena tidak sepakat soal valuasi. Gabungan senilai sekitar US$3,4 triliun itu sedianya menjadi merger terbesar dalam sejarah.",
    kenapaPenting:
      "Saham Tesla anjlok 10 hingga 12 persen setelah kabar itu, dan pasar kini tahu harga merger tersebut: Tesla harus dihargai di atas US$475 per saham.",
    slug: "tesla-spacex-batal-merger-gagal-sepakat-valuasi",
  },
];
