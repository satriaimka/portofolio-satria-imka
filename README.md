# Portofolio Satria Imka

Website portofolio resmi **Satria Imka** (Video Editor & Mahasiswa Komputasi Statistik Politeknik Statistika STIS, Peminatan Sistem Informasi) menggunakan **Next.js App Router**, **Tailwind CSS v4**, dan komponen **shadcn/ui** berbasis block `shadcnstudio` (`hero-section-74`, `portfolio-18`, `about-us-page-30`, `footer-component-07`).

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`. Seluruh 14 file MP4 di folder `Karya-Video/` akan otomatis diputar melalui route streaming lokal `/api/media/[...slug]` (mendukung HTTP Range `206 Partial Content` untuk seeking).

## Panduan Hosting ke Vercel (Rekomendasi Gratis untuk Video 275 MB)

Total 14 file MP4 di `Karya-Video/` berukuran sekitar 275 MB. Folder `Karya-Video/` sudah dikecualikan di `.gitignore` dan `.vercelignore` agar repositori Git dan build Vercel tetap ringan.

1. **Upload video ke Cloudflare R2** (gratis 10 GB storage dan bebas biaya bandwidth/egress) dengan mempertahankan struktur folder yang sama (`Dokumentasi-Acara/...`, `Speedramp/...`, dan file MP4 di root bucket), lalu aktifkan Public Development URL (`https://pub-xxxx.r2.dev`).
2. **Deploy kode ke Vercel** lewat GitHub atau `npx vercel`.
3. **Tambahkan Environment Variable di Vercel Project Settings**:
   ```env
   NEXT_PUBLIC_VIDEO_BASE_URL=https://pub-xxxx.r2.dev
   ```
4. Redeploy di Vercel. Seluruh pemutar video otomatis memuat file MP4 dari Cloudflare R2, sementara semua foto profil dan thumbnail poster WebP sudah teroptimasi langsung di folder `public/images/`.
