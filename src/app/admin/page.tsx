import { Suspense } from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { MapPin, LogOut, Globe } from 'lucide-react';
import { requireAdmin } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
import { Place } from '@/types/place';
import AdminPlacesTable from '@/components/admin/AdminPlacesTable';

async function AdminDashboardContent() {
  const user = await requireAdmin();
  const supabase = await createClient();

  const { data: places } = await supabase
    .from('places')
    .select('*')
    .order('created_at', { ascending: false });

  async function handleSignOut() {
    'use server';
    const supabaseServer = await createClient();
    await supabaseServer.auth.signOut();
    redirect('/admin/login');
  }

  return (
    <>
      <header className="border-b-2 border-zinc-900 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 rounded-full border-2 border-zinc-900 bg-[#FDE047] px-3.5 py-1 text-sm font-extrabold shadow-[3px_3px_0px_#18181B]"
            >
              JKT.SPOT <MapPin className="h-3.5 w-3.5 fill-rose-500 text-zinc-900" />
            </Link>
            <span className="rounded-full border border-zinc-900 bg-[#FAF9F5] px-3 py-0.5 font-mono text-xs font-bold">
              Admin ({user.email})
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-zinc-900 bg-[#BEF264] px-4 py-1.5 text-xs font-extrabold shadow-[3px_3px_0px_#18181B] transition-all hover:bg-lime-300"
            >
              <Globe className="h-3.5 w-3.5" />
              Lihat Web Publik
            </Link>

            <form action={handleSignOut}>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-zinc-900 bg-white px-4 py-1.5 text-xs font-bold shadow-[3px_3px_0px_#18181B] transition-all hover:bg-zinc-100"
              >
                <LogOut className="h-3.5 w-3.5" />
                Keluar
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-8">
        <div className="mb-6">
          <h1 className="text-2xl font-extrabold text-zinc-900 sm:text-3xl">
            Dashboard Kurasi Tempat
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Kelola daftar cafe, taman, dan ruang publik Jakarta yang tampil di katalog publik.
          </p>
        </div>

        <AdminPlacesTable initialPlaces={(places as Place[]) || []} />
      </main>
    </>
  );
}

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F5] pb-16">
      <Suspense
        fallback={
          <div className="mx-auto max-w-6xl px-4 pt-12">
            <div className="rounded-2xl border-2 border-zinc-900 bg-white p-8 text-center font-bold shadow-[4px_4px_0px_#18181B]">
              Memuat Dashboard Kurator...
            </div>
          </div>
        }
      >
        <AdminDashboardContent />
      </Suspense>
    </div>
  );
}