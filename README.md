# Benedictech

**Kabar Pilihan, Tanpa Kebisingan** · *Selected News, Without Noise*

Portal berita bisnis dan teknologi harian dwibahasa, Indonesia dan Inggris,
dengan bahasa visual koran klasik: masthead blackletter, garis ganda, dan
tipografi serif hitam putih.

**Situs live:** [benedictech.vercel.app](https://benedictech.vercel.app)

## Tentang

Benedictech menerbitkan edisi harian berisi pilihan kabar bisnis, teknologi,
karier, regulasi, dan pendidikan yang relevan bagi pembaca Indonesia. Setiap
artikel ditulis dalam dua bahasa dan dilengkapi rujukan ke sumber aslinya,
sehingga pembaca dapat menelusuri berita sampai ke penerbit pertamanya.

## Fitur

- **Edisi harian** dengan cerita utama, grid berita sekunder, dan lima
  Pilihan Editor bernomor beserta alasan pentingnya.
- **Strip Pasar Hari Ini** yang diperbarui mengikuti edisi berjalan.
- **Halaman artikel** lengkap dengan byline, tautan sumber asli, dan artikel
  terkait.
- **Dwibahasa** Indonesia dan Inggris pada seluruh artikel edisi.
- **Agregasi RSS** dari sejumlah media teknologi melalui route handler
  `/api/news`, dengan cache 10 menit dan artikel edisi sebagai cadangan
  apabila feed tidak terjangkau.
- **Tipografi koran klasik** dengan UnifrakturMaguntia untuk masthead,
  Playfair Display untuk headline, Source Serif 4 untuk isi, dan Libre
  Franklin untuk label.

## Teknologi

- Next.js 16 (App Router) dan React 19
- TypeScript
- Tailwind CSS 4
- `rss-parser` untuk agregasi feed
- Font melalui `next/font/google`
- Deployment di Vercel

Konten edisi dikelola langsung di dalam repositori sebagai data terstruktur,
sehingga riwayat penerbitan tercatat rapi dalam version control dan halaman
dapat dirender cepat di edge.

## Menjalankan Secara Lokal

Prasyarat: Node.js 20 atau lebih baru dan npm.

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) untuk melihat hasilnya.

Perintah lain:

```bash
npm run build   # build produksi
npm start       # jalankan hasil build
npm run lint    # pemeriksaan ESLint
```

## Struktur Proyek

```text
src/
  app/          Halaman dan route handler, termasuk /api/news
  components/   Komponen antarmuka, termasuk masthead dan strip pasar
  lib/          Data artikel edisi dan Pilihan Editor
public/         Aset statis
```

## Alur Editorial

Edisi baru disiapkan setiap pagi:

1. Pilih kabar terpenting hari itu dari sumber tepercaya.
2. Tulis artikel dwibahasa beserta rujukan sumber asli, lalu tambahkan ke
   data artikel di `src/lib/`.
3. Perbarui Pilihan Editor dan strip Pasar Hari Ini.
4. Commit dan push ke `main`. Vercel men-deploy edisi terbaru secara
   otomatis.

Bagian agregasi RSS terisi otomatis dari feed dan tidak memerlukan
penyuntingan manual.

## Deployment

Situs di-deploy ke Vercel dari branch `main` dan tersedia di
[benedictech.vercel.app](https://benedictech.vercel.app).
