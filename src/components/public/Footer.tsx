import Link from 'next/link';
import Image from 'next/image';
import logoIcon from '@/app/icon-transparan.png';

export default function Footer() {
  return (
    <footer className="border-t-2 border-zinc-900 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-left">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1 rounded-full border-2 border-zinc-900 bg-[#FDE047] px-3 py-1 text-xs font-extrabold shadow-[2px_2px_0px_#18181B]"
          >
            JKT.SPOT <Image src={logoIcon} alt="" className="h-4 w-4 object-contain" />
          </Link>
          <p className="mt-2 text-xs font-medium text-zinc-600">
            Kurasi jujur tempat nongkrong, WFC, belajar & me-time di Jakarta.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-bold text-zinc-800">
          <Link href="/" className="hover:underline">
            Katalog Tempat
          </Link>
          <Link href="/tentang" className="hover:underline">
            Tentang Kami
          </Link>
          <Link href="/guide" className="hover:underline">
            Jakarta Guide
          </Link>
        </div>
      </div>
    </footer>
  );
}