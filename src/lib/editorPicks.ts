export type EditorPick = {
  no: number;
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
  slug: string;
};

export const EDITOR_PICKS_DATE = "Selasa, 8 Desember 2026";

export const editorPicks: EditorPick[] = [
  {
    no: 1,
    judul: "Kesepakatan Rahasia Nvidia dengan Beijing",
    ringkasan:
      "Di hadapan anggota parlemen AS, Jensen Huang menyebut kesepakatan dengan regulator Tiongkok itu perjanjian non-publik, bukan rahasia. Ketentuan akuisisi Mellanox senilai US$6,9 miliar itu diduga membantu DeepSeek melatih model V3 dengan chip H800 dan jaringan InfiniBand.",
    kenapaPenting:
      "Kasus ini menunjukkan kontrol ekspor chip bisa diakali lewat jaringan, bukan lewat chipnya, dan menempatkan Nvidia di tengah pusaran geopolitik teknologi AS-Tiongkok.",
    slug: "nvidia-kesepakatan-rahasia-beijing-bantu-lab-ai-tiongkok",
  },
  {
    no: 2,
    judul: "Tesla-SpaceX Batal Merger",
    ringkasan:
      "Dalam pengajuan ke SEC pada 7 Desember, Tesla dan SpaceX menyatakan pembicaraan merger dihentikan karena tidak sepakat soal valuasi. Gabungan senilai sekitar US$3,4 triliun itu sedianya menjadi merger terbesar dalam sejarah.",
    kenapaPenting:
      "Saham Tesla anjlok 10 hingga 12 persen setelah kabar itu, dan pasar kini tahu harga merger tersebut: Tesla harus dihargai di atas US$475 per saham.",
    slug: "tesla-spacex-batal-merger-gagal-sepakat-valuasi",
  },
  {
    no: 3,
    judul: "Data 273 Juta Pengguna DoorDash Bocor",
    ringkasan:
      "Have I Been Pwned memuat 273,9 juta alamat email unik dari serangan November lalu terhadap DoorDash. Data yang dicuri mencakup nama, email, nomor telepon, dan alamat pengantaran pelanggan.",
    kenapaPenting:
      "Alamat rumah tidak bisa direset seperti kata sandi, dan serangan yang disebut berbantuan AI ini menjadi contoh terbesar sejauh ini tentang ancaman baru di dunia keamanan siber.",
    slug: "doordash-bobol-data-273-juta-pengguna-termasuk-alamat-rumah",
  },
  {
    no: 4,
    judul: "Huang Akui Chip Nvidia Diselundupkan",
    ringkasan:
      "Di bawah sumpah di hadapan Senat AS, CEO Nvidia Jensen Huang mengakui komputer berisi chip Nvidia telah diselundupkan ke Tiongkok, pembalikan dari bantahannya selama ini. Megaspeed, yang diduga membeli chip senilai lebih dari US$4,6 miliar, kini diselidiki Departemen Kehakiman.",
    kenapaPenting:
      "Sidang yang berlangsung lebih dari tiga jam itu mengubah pengawasan ekspor chip dari persoalan dagang menjadi persoalan keamanan nasional.",
    slug: "jensen-huang-akui-chip-nvidia-diselundupkan-ke-tiongkok",
  },
  {
    no: 5,
    judul: "Musk Alihkan Tesla ke AI dan Robotika",
    ringkasan:
      "Pemegang saham Tesla menyetujui paket kompensasi US$158,4 miliar untuk Elon Musk, sementara pembicaraan merger Tesla-SpaceX yang berpotensi membentuk raksasa US$3,5 triliun terus berjalan. Tesla juga menghentikan produksi Model S dan Model X.",
    kenapaPenting:
      "Andai terwujud, merger itu akan menjadi salah satu yang terbesar dalam sejarah teknologi, dan menandai peralihan resmi Tesla dari perusahaan mobil menjadi perusahaan AI dan robotika.",
    slug: "musk-alihkan-tesla-ke-ai-dan-robotika",
  },
];
