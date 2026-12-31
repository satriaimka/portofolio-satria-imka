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



> Catatan: Supabase Free Tier menyediakan 1 GB Storage (batas 50 MB per file) dan 5 GB Cached Egress per bulan. Jika suatu saat traffic menonton video meningkat tinggi, cukup pindahkan 14 file dari `Karya-Video-Upload/` ke Cloudflare R2 (egress tanpa batas) dan ganti nilai `NEXT_PUBLIC_VIDEO_BASE_URL` di Vercel tanpa mengubah kode apa pun.
