# JKT.SPOT — Direktori Kurasi Tempat di Jakarta

Platform direktori publik rekomendasi kafe, ruang kerja (*work-friendly*), dan tempat nongkrong terkurasi di Jakarta yang dibangun dengan pendekatan desain **Soft Neo-Brutalism**.

- **Live Site:** https://jakartaspots.vercel.app/
- **Tech Stack:** Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Supabase

## Fitur Utama

- **Katalog & Pencarian Cepat:** Eksplorasi tempat berdasarkan area Jakarta, kategori, dan tag kurasi.
- **Halaman Detail Bento (`/tempat/[slug]`):** Informasi lengkap meliputi skor kurasi, kisaran harga, fasilitas Wi-Fi/colokan, jam operasional, dan tautan Google Maps.
- **Jakarta Guide (`/guide`):** Panduan rekomendasi tempat berdasarkan kebutuhan aktivitas.
- **Dashboard Kurator (`/admin`):** Manajemen data tempat dan unggah foto terkompresi (`.webp`) terintegrasi dengan Supabase Auth & Storage.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
