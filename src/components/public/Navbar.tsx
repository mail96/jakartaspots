import Link from 'next/link';
import Image from 'next/image';
import logoIcon from '@/app/icon-transparan.png';

export default function Navbar() {
  return (
    <header className="w-full">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full pr-3 text-xs font-extrabold tracking-tight text-zinc-900 transition-all duration-150 ease-out hover:shadow-[5px_3px_0px_#18181B] active:scale-95 motion-reduce:transition-none sm:text-sm"
        >
          <Image
            src={logoIcon}
            alt=""
            className="h-15 w-15 object-contain sm:h-15 sm:w-15"
            />
            JKT.SPOT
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