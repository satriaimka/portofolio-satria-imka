# Portofolio Satria Imka

Website portofolio resmi **Satria Imka** (Video Editor & Mahasiswa Komputasi Statistik Politeknik Statistika STIS, Peminatan Sistem Informasi) menggunakan **Next.js App Router**, **Tailwind CSS v4**, dan komponen **shadcn/ui** berbasis block `shadcnstudio` (`hero-section-74`, `portfolio-18`, `about-us-page-30`, `footer-component-07`).

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`. Seluruh 14 file MP4 di folder `Karya-Video/` akan otomatis diputar melalui route streaming lokal `/api/media/[...slug]` (mendukung HTTP Range `206 Partial Content` untuk seeking).
