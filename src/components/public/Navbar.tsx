import Link from 'next/link';
import { MapPin } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="w-full">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border-2 border-zinc-900 bg-[#FDE047] px-4 py-1.5 text-sm font-extrabold tracking-tight text-zinc-900 shadow-[4px_4px_0px_#18181B] transition-all hover:bg-yellow-300 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none sm:text-base"
        >
          JKT.SPOT
          <MapPin className="h-4 w-4 fill-rose-500 text-zinc-900" />
        </Link>

        <nav className="flex items-center gap-2.5 sm:gap-3">
          <Link
            href="/tentang"
            className="rounded-full border-2 border-zinc-900 bg-white px-4 py-1.5 text-xs font-extrabold text-zinc-900 shadow-[3px_3px_0px_#18181B] transition-all hover:bg-zinc-100 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none sm:px-5 sm:py-2 sm:text-sm"
          >
            Tentang Kami
          </Link>

          <Link
            href="/guide"
            className="rounded-full border-2 border-zinc-900 bg-[#BEF264] px-4 py-1.5 text-xs font-extrabold text-zinc-900 shadow-[3px_3px_0px_#18181B] transition-all hover:bg-lime-300 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none sm:px-5 sm:py-2 sm:text-sm"
          >
            Jakarta Guide
          </Link>
        </nav>
      </div>
    </header>
  );
}