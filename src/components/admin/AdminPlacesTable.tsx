'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  ExternalLink,
  Search,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import {
  Place,
  PlaceStatus,
  CATEGORY_LABELS,
  AREA_LABELS,
  calculateAverageScore,
} from '@/types/place';

export default function AdminPlacesTable({ initialPlaces }: { initialPlaces: Place[] }) {
  const router = useRouter();
  const supabase = createClient();

  const [places, setPlaces] = useState<Place[]>(initialPlaces);
  const [statusFilter, setStatusFilter] = useState<'all' | PlaceStatus>('all');
  const [query, setQuery] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);

  const filteredPlaces = places.filter((place) => {
    const matchStatus = statusFilter === 'all' || place.status === statusFilter;
    const matchQuery =
      place.name.toLowerCase().includes(query.toLowerCase()) ||
      place.address.toLowerCase().includes(query.toLowerCase());
    return matchStatus && matchQuery;
  });

  const publishedCount = places.filter((p) => p.status === 'published').length;
  const draftCount = places.filter((p) => p.status === 'draft').length;

  async function handleToggleStatus(place: Place) {
    const nextStatus: PlaceStatus = place.status === 'published' ? 'draft' : 'published';
    setBusyId(place.id);

    const { error } = await supabase
      .from('places')
      .update({ status: nextStatus })
      .eq('id', place.id);

    if (!error) {
      setPlaces((prev) =>
        prev.map((item) => (item.id === place.id ? { ...item, status: nextStatus } : item))
      );
      router.refresh();
    } else {
      alert('Gagal mengubah status tempat: ' + error.message);
    }

    setBusyId(null);
  }

  async function handleDelete(place: Place) {
    const confirmed = window.confirm(
      `Hapus "${place.name}" secara permanen dari daftar rekomendasi?`
    );
    if (!confirmed) return;

    setBusyId(place.id);

    const { error } = await supabase.from('places').delete().eq('id', place.id);

    if (!error) {
      setPlaces((prev) => prev.filter((item) => item.id !== place.id));
      router.refresh();
    } else {
      alert('Gagal menghapus tempat: ' + error.message);
    }

    setBusyId(null);
  }

  return (
    <div className="space-y-6">
      {/* Ringkasan Statistik & Tombol Tambah */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border-2 border-zinc-900 bg-white p-4 shadow-[4px_4px_0px_#18181B]">
          <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">Total Kurasi</p>
          <p className="mt-1 font-mono text-2xl font-extrabold text-zinc-900">{places.length}</p>
        </div>

        <div className="rounded-2xl border-2 border-zinc-900 bg-[#BEF264] p-4 shadow-[4px_4px_0px_#18181B]">
          <p className="text-xs font-bold uppercase tracking-wider text-zinc-800">Tayang (Published)</p>
          <p className="mt-1 font-mono text-2xl font-extrabold text-zinc-900">{publishedCount}</p>
        </div>

        <div className="rounded-2xl border-2 border-zinc-900 bg-[#FEF08A] p-4 shadow-[4px_4px_0px_#18181B]">
          <p className="text-xs font-bold uppercase tracking-wider text-zinc-800">Konsep (Draft)</p>
          <p className="mt-1 font-mono text-2xl font-extrabold text-zinc-900">{draftCount}</p>
        </div>

        <Link
          href="/admin/tempat/baru"
          className="flex items-center justify-center gap-2 rounded-2xl border-2 border-zinc-900 bg-[#FDE047] p-4 text-center text-sm font-extrabold text-zinc-900 shadow-[4px_4px_0px_#18181B] transition-all hover:bg-yellow-300 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
        >
          <Plus className="h-5 w-5 stroke-[2.5]" />
          Tambah Tempat Baru
        </Link>
      </div>

      {/* Bar Filter Status & Pencarian */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border-2 border-zinc-900 bg-white p-4 shadow-[4px_4px_0px_#18181B] sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { key: 'all', label: `Semua (${places.length})` },
              { key: 'published', label: `Published (${publishedCount})` },
              { key: 'draft', label: `Draft (${draftCount})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setStatusFilter(tab.key)}
              className={`rounded-full border-2 border-zinc-900 px-3.5 py-1 text-xs font-bold transition-all ${
                statusFilter === tab.key
                  ? 'bg-zinc-900 text-white'
                  : 'bg-white text-zinc-900 hover:bg-zinc-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama atau alamat..."
            className="w-full rounded-full border-2 border-zinc-900 bg-[#FAF9F5] py-1.5 pl-9 pr-4 text-xs font-medium text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Daftar Tempat */}
      {filteredPlaces.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-zinc-900 bg-white p-10 text-center">
          <p className="text-base font-extrabold text-zinc-900">Belum ada data tempat di kategori ini</p>
          <p className="mt-1 text-sm text-zinc-600">
            Mulai tambahkan rekomendasi cafe atau taman favoritmu di Jakarta.
          </p>
          <Link
            href="/admin/tempat/baru"
            className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-zinc-900 bg-[#BEF264] px-5 py-2 text-sm font-extrabold text-zinc-900 shadow-[3px_3px_0px_#18181B]"
          >
            <Plus className="h-4 w-4" />
            Input Tempat Pertama
          </Link>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border-2 border-zinc-900 bg-white shadow-[4px_4px_0px_#18181B]">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-zinc-900 bg-[#FAF9F5] text-xs font-extrabold uppercase tracking-wider text-zinc-700">
                  <th className="px-4 py-3">Nama Tempat</th>
                  <th className="px-4 py-3">Kategori & Area</th>
                  <th className="px-4 py-3">Skor</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {filteredPlaces.map((place) => {
                  const cat = CATEGORY_LABELS[place.category];
                  const area = AREA_LABELS[place.area];
                  const avgScore = calculateAverageScore(place);
                  const isBusy = busyId === place.id;

                  return (
                    <tr key={place.id} className="hover:bg-[#FAF9F5]">
                      <td className="px-4 py-3.5">
                        <div className="font-bold text-zinc-900">{place.name}</div>
                        <div className="line-clamp-1 text-xs text-zinc-500">{place.address}</div>
                      </td>

                      <td className="px-4 py-3.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full border border-zinc-900 px-2.5 py-0.5 text-xs font-bold ${cat.badgeBg}`}
                          >
                            {cat.emoji} {cat.label}
                          </span>
                          <span className="rounded-full border border-zinc-900 bg-white px-2.5 py-0.5 text-xs font-semibold">
                            {area.short}
                          </span>
                        </div>
                      </td>

                      <td className="px-4 py-3.5 font-mono text-xs font-bold">
                        ★ {avgScore}
                      </td>

                      <td className="px-4 py-3.5">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleToggleStatus(place)}
                          title="Klik untuk ubah status tayang"
                          className={`inline-flex items-center gap-1.5 rounded-full border border-zinc-900 px-3 py-1 text-xs font-bold transition-all ${
                            place.status === 'published'
                              ? 'bg-[#BEF264] text-zinc-900'
                              : 'bg-zinc-200 text-zinc-700'
                          }`}
                        >
                          {place.status === 'published' ? (
                            <>
                              <Eye className="h-3.5 w-3.5" /> Published
                            </>
                          ) : (
                            <>
                              <EyeOff className="h-3.5 w-3.5" /> Draft
                            </>
                          )}
                        </button>
                      </td>

                      <td className="px-4 py-3.5 text-right">
                        <div className="inline-flex items-center justify-end gap-1.5">
                          {place.status === 'published' && (
                            <Link
                              href={`/tempat/${place.slug}`}
                              target="_blank"
                              title="Lihat halaman publik"
                              className="rounded-lg border-2 border-zinc-900 bg-white p-1.5 text-zinc-900 hover:bg-zinc-100"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </Link>
                          )}
                          <Link
                            href={`/admin/tempat/${place.id}`}
                            title="Edit data tempat"
                            className="rounded-lg border-2 border-zinc-900 bg-[#FDE047] p-1.5 text-zinc-900 hover:bg-yellow-300"
                          >
                            <Pencil className="h-4 w-4" />
                          </Link>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleDelete(place)}
                            title="Hapus tempat"
                            className="rounded-lg border-2 border-zinc-900 bg-[#FDA4AF] p-1.5 text-zinc-900 hover:bg-rose-300 disabled:opacity-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}