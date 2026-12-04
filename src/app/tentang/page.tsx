import type { Metadata } from 'next';
import Link from 'next/link';
import {
  MapPin,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';

export const metadata: Metadata = {
  title: 'Tentang Kami — JKT.SPOT',
  description:
    'Mengenal misi kurasi jujur JKT.SPOT dan 5 parameter penilaian tempat nongkrong, WFC, serta me-time di Jakarta.',
};

const CRITERIA_LIST = [
  {
    name: 'Kenyamanan',
    badgeBg: 'bg-[#BEF264]',
    desc: 'Menilai ergonomi kursi dan meja, ketersediaan stopkontak, suhu ruangan ber-AC, atau keteduhan area outdoor.',
  },
  {
    name: 'Estetik',
    badgeBg: 'bg-[#FDA4AF]',
    desc: 'Menilai pencahayaan alami maupun lampu, penataan interior atau lanskap taman, dan kenyamanan visual.',
  },
  {
    name: 'Harga',
    badgeBg: 'bg-[#FDE047]',
    desc: 'Menilai kewajaran harga menu terhadap porsi dan fasilitas, termasuk informasi tempat publik yang gratis masuk.',
  },
  {
    name: 'Suasana',
    badgeBg: 'bg-[#BEF264]',
    desc: 'Menilai tingkat kebisingan, kepadatan pengunjung, serta rekomendasi jam terbaik untuk datang.',
  },
  {
    name: 'Wi-Fi',
    badgeBg: 'bg-[#7DD3FC]',
    desc: 'Menilai kecepatan dan kestabilan koneksi internet (bernilai 0 jika area taman terbuka tanpa Wi-Fi).',
  },
];

export default function TentangPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F5]">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 pb-16 pt-6 sm:px-6">
        {/* Hero Kartu Utama */}
        <section className="rounded-2xl border-2 border-zinc-900 bg-white p-6 shadow-[4px_4px_0px_#18181B] sm:p-9">
          <div className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-zinc-900 bg-[#FDE047] px-3.5 py-1 text-xs font-extrabold text-zinc-900">
            <MapPin className="h-3.5 w-3.5 fill-rose-500 text-zinc-900" />
            Tentang JKT.SPOT
          </div>

          <h1 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-zinc-900 sm:text-4xl">
            Kurasi jujur tempat nongkrong, WFC, dan me-time di Jakarta.
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-zinc-700 sm:text-base">
            <strong>JKT.SPOT</strong> berangkat dari kebiasaan mencatat tempat-tempat nyaman di
            sekitar Jakarta—mulai dari kedai kopi yang colokannya aman buat kerja, perpustakaan
            publik yang tenang, sampai taman kota untuk sekadar rehat sejenak.
          </p>

          <p className="mt-3 text-sm leading-relaxed text-zinc-700 sm:text-base">
            Setiap tempat dinilai secara mandiri berdasarkan pengalaman kunjungan langsung tanpa
            ulasan berbayar (<em>no endorse</em>), lengkap dengan catatan praktis supaya kamu tidak
            salah pilih tempat sebelum berangkat.
          </p>
        </section>

        {/* 2 Pilar Utama */}
        <section className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border-2 border-zinc-900 bg-[#FEF08A] p-6 shadow-[4px_4px_0px_#18181B]">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-zinc-900 bg-white">
              <ShieldCheck className="h-5 w-5 text-zinc-900" />
            </div>
            <h2 className="mt-4 text-lg font-extrabold text-zinc-900">
              100% Kurasi Personal
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-800 sm:text-sm">
              Tidak ada peringkat titipan. Jika Wi-Fi kurang stabil atau tempatnya ramai saat jam
              makan siang, hal itu langsung ditulis apa adanya di catatan kurator.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-zinc-900 bg-[#BEF264] p-6 shadow-[4px_4px_0px_#18181B]">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-zinc-900 bg-white">
              <Sparkles className="h-5 w-5 text-zinc-900" />
            </div>
            <h2 className="mt-4 text-lg font-extrabold text-zinc-900">
              Praktis Dibagikan ke Teman
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-800 sm:text-sm">
              Setiap halaman tempat dilengkapi tombol salin format rekomendasi siap tempel ke
              WhatsApp agar diskusi menentukan lokasi kumpul jadi jauh lebih cepat.
            </p>
          </div>
        </section>

        {/* Penjelasan 5 Parameter Penilaian */}
        <section className="mt-6 rounded-2xl border-2 border-zinc-900 bg-white p-6 shadow-[4px_4px_0px_#18181B] sm:p-8">
          <div className="flex items-center gap-2.5">
            <SlidersHorizontal className="h-5 w-5 text-zinc-900" />
            <h2 className="text-lg font-extrabold text-zinc-900 sm:text-xl">
              5 Parameter Skor Kurasi (Skala 1 – 5)
            </h2>
          </div>

          <div className="mt-5 space-y-3.5">
            {CRITERIA_LIST.map((item) => (
              <div
                key={item.name}
                className="flex flex-col gap-2 rounded-xl border-[1.5px] border-zinc-900 bg-[#FAF9F5] p-4 sm:flex-row sm:items-center sm:gap-4"
              >
                <span
                  className={`w-fit shrink-0 rounded-full border-[1.5px] border-zinc-900 px-3.5 py-1 text-xs font-extrabold text-zinc-900 ${item.badgeBg}`}
                >
                  {item.name}
                </span>
                <p className="text-xs leading-relaxed text-zinc-700 sm:text-sm">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex justify-end">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border-2 border-zinc-900 bg-[#FDE047] px-6 py-2.5 text-xs font-extrabold text-zinc-900 shadow-[3px_3px_0px_#18181B] transition-all hover:bg-yellow-300 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none sm:text-sm"
            >
              Jelajahi Katalog Tempat
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}