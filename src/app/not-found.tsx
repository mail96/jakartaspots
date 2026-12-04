import Link from 'next/link';
import { ArrowLeft, MapPinOff } from 'lucide-react';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F5]">
      <Navbar />

      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-2xl border-2 border-zinc-900 bg-white p-8 text-center shadow-[4px_4px_0px_#18181B]">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-zinc-900 bg-[#FDA4AF] shadow-[3px_3px_0px_#18181B]">
            <MapPinOff className="h-7 w-7 text-zinc-900" />
          </div>

          <p className="mt-5 font-mono text-xs font-extrabold uppercase tracking-widest text-zinc-500">
            Error 404
          </p>
          <h1 className="mt-1 text-2xl font-extrabold text-zinc-900">
            Spot Tidak Ditemukan
          </h1>
          <p className="mt-2 text-sm text-zinc-600">
            Halaman atau rekomendasi tempat yang kamu cari belum tersedia atau tautannya sudah
            berubah.
          </p>

          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-zinc-900 bg-[#FDE047] px-6 py-2.5 text-sm font-extrabold text-zinc-900 shadow-[3px_3px_0px_#18181B] transition-all hover:bg-yellow-300"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Beranda
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}