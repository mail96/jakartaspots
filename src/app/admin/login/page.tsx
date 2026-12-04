'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { MapPin, Lock, ArrowLeft, Loader2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    const supabase = createClient();
    setErrorMsg(null);
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setErrorMsg('Email atau password kurator tidak sesuai. Silakan periksa kembali.');
      setLoading(false);
      return;
    }

    router.push('/admin');
    router.refresh();
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-zinc-900 bg-white px-4 py-1.5 text-sm font-bold shadow-[3px_3px_0px_#18181B] transition-all hover:bg-zinc-100 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            <ArrowLeft className="h-4 w-4" />
            Ke Beranda
          </Link>

          <span className="inline-flex items-center gap-1 rounded-full border-2 border-zinc-900 bg-[#FDE047] px-3.5 py-1 text-sm font-extrabold tracking-tight shadow-[3px_3px_0px_#18181B]">
            JKT.SPOT <MapPin className="h-3.5 w-3.5 fill-rose-500 text-zinc-900" />
          </span>
        </div>

        <div className="rounded-2xl border-2 border-zinc-900 bg-white p-6 shadow-[4px_4px_0px_#18181B] sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-zinc-900 bg-[#BEF264] shadow-[2px_2px_0px_#18181B]">
              <Lock className="h-5 w-5 text-zinc-900" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-zinc-900">Mode Kurator</h1>
              <p className="text-xs font-medium text-zinc-600">
                Masuk untuk mengelola daftar rekomendasi tempat
              </p>
            </div>
          </div>

          {errorMsg && (
            <div className="mb-5 rounded-xl border-2 border-zinc-900 bg-[#FDA4AF] px-4 py-3 text-sm font-semibold text-zinc-900 shadow-[2px_2px_0px_#18181B]">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-bold text-zinc-900">
                Email Admin
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email-kamu@gmail.com"
                className="w-full rounded-xl border-2 border-zinc-900 bg-[#FAF9F5] px-4 py-2.5 text-sm font-medium text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FDE047]"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-bold text-zinc-900">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border-2 border-zinc-900 bg-[#FAF9F5] px-4 py-2.5 text-sm font-medium text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FDE047]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border-2 border-zinc-900 bg-[#FDE047] px-5 py-3 text-sm font-extrabold text-zinc-900 shadow-[4px_4px_0px_#18181B] transition-all hover:bg-yellow-300 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Memverifikasi...
                </>
              ) : (
                'Masuk ke Dashboard Kurator'
              )}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}