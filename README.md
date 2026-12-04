# Benedictech — Berita Bisnis & Teknologi

Portal berita harian bergaya koran klasik (ala New York Times): masthead
blackletter, garis ganda, tipografi serif, dan mayoritas hitam-putih. Dibangun
dengan Next.js (App Router) + TypeScript + Tailwind CSS. Tanpa backend dan
tanpa database.

## Isi situs

- **Halaman depan (`/`)** — masthead, strip "Pasar Hari Ini", cerita utama,
  grid berita sekunder, kotak "Pilihan Editor Hari Ini" (5 artikel bernomor),
  seksi per kategori (Startup, AI, Pasar, Keamanan, Indonesia), dan daftar
  "Terbaru dari RSS".
- **Halaman artikel (`/berita/[slug]`)** — isi lengkap, byline, tombol "Baca
  sumber asli" (bila ada), dan 3 artikel terkait.
- **Route handler (`/api/news`)** — mengambil feed RSS server-side dengan
  `rss-parser`, cache 10 menit, dari TechCrunch, The Verge, DailySocial, dan
  Ars Technica. Jika semua feed gagal, halaman memakai artikel seed sebagai
  fallback — halaman depan tidak pernah gagal render karena RSS.

## Cara kerja harian

Rutinitas pagi (±15 menit) untuk menjaga situs tetap segar:

1. **Perbarui Pilihan Editor** — edit `src/lib/editorPicks.ts`: ganti 5
   pilihan dengan berita terpenting hari itu. Setiap pilihan berisi ringkasan
   2–3 kalimat dan satu kalimat "Kenapa penting".
2. **Tambah artikel baru** — tambah entri ke array `articles` di
   `src/lib/seed.ts` (slug, judul, dek, kategori, sumber, tanggal, urlSumber
   bila ada, dan isi 3–5 paragraf). Tambahkan `gambar` (URL gambar utama
   artikel — pakai og:image dari sumber aslinya, atau foto Wikimedia Commons)
   dan `kreditGambar` (nama sumber foto) supaya artikel tampil bergambar.
   Artikel tanpa gambar tetap tampil rapi sebagai kartu teks. Artikel lama
   boleh dibiarkan sebagai arsip; cerita utama di halaman depan selalu
   `articles[0]`.
3. **Perbarui strip pasar** — edit array `MARKET` di
   `src/components/Masthead.tsx` (angka per tanggal yang tertera).
4. Commit dan push ke `main`; Vercel akan men-deploy otomatis.

Bagian "Terbaru dari RSS" terisi sendiri dari feed dan tidak perlu diedit.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build produksi
npm start        # jalankan hasil build
```

## Teknologi

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- Font: UnifrakturMaguntia (masthead), Playfair Display (headline),
  Source Serif 4 (isi), Libre Franklin (label/meta) — via `next/font/google`
- `rss-parser` untuk feed RSS
