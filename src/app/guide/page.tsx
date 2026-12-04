import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Compass,
  Laptop,
  Trees,
  Train,
  Clock,
  ArrowRight,
} from 'lucide-react';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';

export const metadata: Metadata = {
  title: 'Jakarta Guide — JKT.SPOT',
  description:
    'Panduan singkat memilih spot WFC, taman kota, dan area nongkrong ramah transportasi umum di Jakarta.',
};

const GUIDE_CARDS = [
  {
    icon: Laptop,
    tag: 'Tips WFC & Belajar',
    tagBg: 'bg-[#7DD3FC]',
    title: 'Datang Sebelum Jam 11.00 Pagi',
    points: [
      'Meja dekat stopkontak dinding biasanya terisi penuh menjelang jam makan siang.',
      'Gunakan filter "Wi-Fi Kencang" di beranda untuk menyaring tempat dengan skor Wi-Fi minimal 4.0.',
      'Periksa bagian Catatan Jujur Kurator untuk mengetahui kebijakan durasi duduk atau minimum order.',
    ],
  },
  {
    icon: Trees,
    tag: 'Taman & Ruang Publik',
    tagBg: 'bg-[#86EFAC]',
    title: 'Waktu Terbaik ke Ruang Terbuka',
    points: [
      'Kunjungi taman kota pada pagi hari (07.00–09.30) atau sore menjelang matahari terbenam (16.00–18.00).',
      'Spot taman dan ruang publik tanpa Wi-Fi tetap mendapat penilaian objektif pada kenyamanan, estetik, dan suasana.',
      'Siapkan paket data tethering pribadi jika berencana membaca atau bekerja ringan di area terbuka.',
    ],
  },
  {
    icon: Train,
    tag: 'Akses Transportasi',
    tagBg: 'bg-[#FDE047]',
    title: 'Klaster Populer Dekat MRT, KRL & Transjakarta',
    points: [
      'Jakarta Selatan: Cipete, Blok M, Melawai, dan Tebet (mudah dijangkau jalan kaki dari stasiun MRT/KRL).',
      'Jakarta Pusat: Cikini, Menteng, dan Thamrin (banyak pilihan perpustakaan publik dan kedai kopi klasik).',
      'Jakarta Timur & Barat: Rawamangun, Jatinegara, dan Tanjung Duren untuk pilihan hemat ramah kantong.',
    ],
  },
];

export default function JakartaGuidePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F5]">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 pb-16 pt-6 sm:px-6">
        {/* Header Guide */}
        <section className="rounded-2xl border-2 border-zinc-900 bg-[#BEF264] p-6 shadow-[4px_4px_0px_#18181B] sm:p-8">
          <div className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-zinc-900 bg-white px-3.5 py-1 text-xs font-extrabold text-zinc-900">
            <Compass className="h-3.5 w-3.5 text-zinc-900" />
            Jakarta Spot Guide
          </div>

          <h1 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-zinc-900 sm:text-4xl">
            Panduan singkat cari spot nyaman di Jakarta.
          </h1>

          <p className="mt-2.5 max-w-2xl text-sm font-medium leading-relaxed text-zinc-900 sm:text-base">
            Rangkuman tips praktis sebelum memilih lokasi kerja, belajar, atau melepas penat di
            tengah padatnya Jakarta.
          </p>
        </section>

        {/* Daftar Panduan */}
        <section className="mt-6 space-y-5">
          {GUIDE_CARDS.map((card) => {
            const IconComponent = card.icon;
            return (
              <article
                key={card.title}
                className="rounded-2xl border-2 border-zinc-900 bg-white p-6 shadow-[4px_4px_0px_#18181B]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-zinc-900 px-3.5 py-1 text-xs font-extrabold text-zinc-900 ${card.tagBg}`}
                  >
                    <IconComponent className="h-3.5 w-3.5" />
                    {card.tag}
                  </span>
                </div>

                <h2 className="mt-3.5 text-lg font-extrabold text-zinc-900 sm:text-xl">
                  {card.title}
                </h2>

                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-700 sm:text-sm">
                  {card.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full border border-zinc-900 bg-[#FDE047]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </section>

        {/* Kartu Penutup */}
        <section className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border-2 border-zinc-900 bg-[#FEF08A] p-6 shadow-[4px_4px_0px_#18181B] sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-zinc-900" />
            <div>
              <h3 className="text-base font-extrabold text-zinc-900">
                Siap cari tempat hari ini?
              </h3>
              <p className="mt-0.5 text-xs text-zinc-800 sm:text-sm">
                Gunakan kombinasi filter wilayah dan aktivitas di halaman katalog utama.
              </p>
            </div>
          </div>

          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border-2 border-zinc-900 bg-white px-5 py-2.5 text-xs font-extrabold text-zinc-900 shadow-[3px_3px_0px_#18181B] transition-all hover:bg-zinc-100 sm:text-sm"
          >
            Buka Katalog
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}