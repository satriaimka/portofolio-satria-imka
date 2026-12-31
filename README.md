# Portofolio Satria Imka

Website portofolio resmi **Satria Imka** (Video Editor & Mahasiswa Komputasi Statistik Politeknik Statistika STIS, Peminatan Sistem Informasi) menggunakan **Next.js App Router**, **Tailwind CSS v4**, dan komponen **shadcn/ui** berbasis block `shadcnstudio` (`hero-section-74`, `portfolio-18`, `about-us-page-30`, `footer-component-07`).

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`. Seluruh 14 file MP4 di folder `Karya-Video/` akan otomatis diputar melalui route streaming lokal `/api/media/[...slug]` (mendukung HTTP Range `206 Partial Content` untuk seeking).

## Panduan Hosting ke Vercel + Supabase Storage (Gratis untuk Video 275 MB)

Total 14 file MP4 di `Karya-Video/` berukuran sekitar 275 MB (file terbesar 37,2 MB). Folder `Karya-Video/`, `Karya-Video-Upload/`, dan `my-photo/` sudah dikecualikan di `.gitignore` dan `.vercelignore` agar repositori Git dan build Vercel tetap ringan.

1. **Upload 14 file MP4 ke Supabase Storage**:
   - Buka bucket publik `karya-video` di Supabase Dashboard (`https://supabase.com/dashboard/project/uqadpxhlbtenvjqvsabu/storage/buckets/karya-video`).
   - Drag-and-drop seluruh 14 file dari folder lokal `Karya-Video-Upload/` (sudah memakai nama slug bersih `<id>.mp4` tanpa spasi dan tanda kurung `()`).
2. **Deploy kode ke Vercel** lewat GitHub atau `npx vercel`.
3. **Tambahkan Environment Variable di Vercel Project Settings**:
   ```env
   NEXT_PUBLIC_VIDEO_BASE_URL=https://uqadpxhlbtenvjqvsabu.supabase.co/storage/v1/object/public/karya-video
   ```
4. Redeploy di Vercel. Seluruh pemutar video otomatis memuat file MP4 datar dari `<NEXT_PUBLIC_VIDEO_BASE_URL>/<video-id>.mp4`, sementara saat berjalan lokal tanpa variable tersebut video tetap diputar langsung dari folder `Karya-Video/`. Semua foto profil dan thumbnail poster WebP sudah teroptimasi langsung di `public/images/`.

> Catatan: Supabase Free Tier menyediakan 1 GB Storage (batas 50 MB per file) dan 5 GB Cached Egress per bulan. Jika suatu saat traffic menonton video meningkat tinggi, cukup pindahkan 14 file dari `Karya-Video-Upload/` ke Cloudflare R2 (egress tanpa batas) dan ganti nilai `NEXT_PUBLIC_VIDEO_BASE_URL` di Vercel tanpa mengubah kode apa pun.
