'use client';

import { useState, useMemo } from 'react';
import {
  Search,
  Coffee,
  Trees,
  MapPin,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import {
  Place,
  PlaceCategory,
  PlaceArea,
  PlaceActivity,
  CATEGORY_LABELS,
  AREA_LABELS,
  ACTIVITY_LABELS,
} from '@/types/place';
import PlaceCard from './PlaceCard';

const CATEGORY_OPTIONS: PlaceCategory[] = ['cafe', 'taman', 'ruang-publik'];
const AREA_OPTIONS: PlaceArea[] = ['jaksel', 'jakpus', 'jaktim', 'jakbar', 'jakut'];
const ACTIVITY_OPTIONS: PlaceActivity[] = ['wfc', 'nongkrong', 'me-time', 'belajar'];

const MARQUEE_TEXT =
  'KURASI JUJUR JAKARTA • NO ENDORSE • UPDATE TIAP MINGGU • KURASI JUJUR JAKARTA • NO ENDORSE • UPDATE TIAP MINGGU • ';

export default function PublicCatalog({ initialPlaces }: { initialPlaces: Place[] }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | PlaceCategory>('all');
  const [selectedArea, setSelectedArea] = useState<'all' | PlaceArea>('all');
  const [selectedActivities, setSelectedActivities] = useState<PlaceActivity[]>([]);
  const [fastWifiOnly, setFastWifiOnly] = useState(false);
  const [budgetFriendlyOnly, setBudgetFriendlyOnly] = useState(false);

  function toggleActivity(act: PlaceActivity) {
    setSelectedActivities((prev) =>
      prev.includes(act) ? prev.filter((item) => item !== act) : [...prev, act]
    );
  }

  function resetAllFilters() {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedArea('all');
    setSelectedActivities([]);
    setFastWifiOnly(false);
    setBudgetFriendlyOnly(false);
  }

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedArea !== 'all' ||
    selectedActivities.length > 0 ||
    fastWifiOnly ||
    budgetFriendlyOnly;

  const filteredPlaces = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return initialPlaces.filter((place) => {
      if (selectedCategory !== 'all' && place.category !== selectedCategory) {
        return false;
      }

      if (selectedArea !== 'all' && place.area !== selectedArea) {
        return false;
      }

      if (
        selectedActivities.length > 0 &&
        !selectedActivities.every((act) => place.activities.includes(act))
      ) {
        return false;
      }

      if (fastWifiOnly && Number(place.score_wifi) < 4) {
        return false;
      }

      if (
        budgetFriendlyOnly &&
        place.price_range !== 'gratis' &&
        place.price_range !== 'hemat'
      ) {
        return false;
      }

      if (q) {
        const searchableText = [
          place.name,
          place.address,
          place.description,
          place.curator_note,
          place.wifi_note,
          place.note_comfort,
          place.note_aesthetic,
          place.note_ambiance,
          ...(place.signature_items || []),
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();

        if (!searchableText.includes(q)) {
          return false;
        }
      }

      return true;
    });
  }, [
    initialPlaces,
    searchQuery,
    selectedCategory,
    selectedArea,
    selectedActivities,
    fastWifiOnly,
    budgetFriendlyOnly,
  ]);

  return (
    <div>
      {/* HERO & SEARCH SECTION */}
      <section className="mx-auto max-w-4xl px-4 pb-8 pt-6 text-center sm:px-6 sm:pt-10">
        <div className="relative mx-auto max-w-2xl py-2">
          {/* Stiker Kiri Atas (Kopi) */}
          <div
            aria-hidden="true"
            className="hidden -rotate-12 items-center justify-center rounded-2xl border-2 border-zinc-900 bg-[#BEF264] p-3 shadow-[4px_4px_0px_#18181B] sm:absolute sm:-left-16 sm:-top-3 sm:flex"
          >
            <Coffee className="h-7 w-7 text-zinc-900" />
          </div>

          {/* Stiker Kanan Atas (Taman / Alam) */}
          <div
            aria-hidden="true"
            className="hidden rotate-12 items-center justify-center rounded-2xl border-2 border-zinc-900 bg-[#FDA4AF] p-3 shadow-[4px_4px_0px_#18181B] sm:absolute sm:-right-14 sm:-top-4 sm:flex"
          >
            <Trees className="h-7 w-7 text-zinc-900" />
          </div>

          {/* Stiker Kanan Bawah (Pin Lokasi) */}
          <div
            aria-hidden="true"
            className="hidden rotate-6 items-center justify-center rounded-2xl border-2 border-zinc-900 bg-[#FDE047] p-2.5 shadow-[4px_4px_0px_#18181B] md:absolute md:-bottom-14 md:-right-16 md:flex"
          >
            <MapPin className="h-6 w-6 fill-rose-500 text-zinc-900" />
          </div>

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-zinc-900 sm:text-5xl sm:leading-[1.15]">
            Mau nongkrong, WFC, atau me-time di Jakarta?{' '}
            <span className="inline-block">✨</span>
          </h1>
        </div>

        {/* Search Bar Kapsul */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="mx-auto mt-7 flex max-w-xl items-center justify-between gap-2 rounded-full border-2 border-zinc-900 bg-white p-1.5 pl-4 shadow-[4px_4px_0px_#18181B] sm:pl-5"
        >
          <div className="flex flex-1 items-center gap-2.5">
            <Search className="h-4 w-4 shrink-0 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama tempat, 'colokan', 'outdoor', 'tenang'..."
              className="w-full bg-transparent text-xs font-medium text-zinc-900 placeholder:text-zinc-400 focus:outline-none sm:text-sm"
            />
          </div>

          <button
            type="submit"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 border-zinc-900 bg-[#BEF264] px-4 py-2 text-xs font-extrabold text-zinc-900 shadow-[2px_2px_0px_#18181B] transition-all hover:bg-lime-300 active:translate-x-[1px] active:translate-y-[1px] active:shadow-none sm:px-5 sm:text-sm"
          >
            <Search className="h-3.5 w-3.5" />
            Cari
          </button>
        </form>
      </section>

      {/* KOTAK FILTER TERPADU 2 BARIS */}
      <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
        <div className="rounded-2xl border-2 border-zinc-900 bg-white p-4 shadow-[4px_4px_0px_#18181B] sm:p-5">
          {/* Baris 1: Kategori (Kiri) & Wilayah Jakarta (Kanan) */}
          <div className="flex flex-col justify-between gap-3.5 lg:flex-row lg:items-center">
            {/* Grup Kategori */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`rounded-full border-[1.5px] border-zinc-900 px-3.5 py-1 text-xs font-extrabold transition-all ${
                  selectedCategory === 'all'
                    ? 'bg-zinc-900 text-white'
                    : 'bg-white text-zinc-900 hover:bg-zinc-100'
                }`}
              >
                Semua
              </button>

              {CATEGORY_OPTIONS.map((cat) => {
                const info = CATEGORY_LABELS[cat];
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(isActive ? 'all' : cat)}
                    className={`inline-flex items-center gap-1 rounded-full border-[1.5px] border-zinc-900 px-3.5 py-1 text-xs font-extrabold transition-all ${
                      isActive
                        ? `${info.badgeBg} text-zinc-900 shadow-[2px_2px_0px_#18181B]`
                        : `${info.badgeBg}/70 text-zinc-900 hover:${info.badgeBg}`
                    }`}
                  >
                    <span>{info.emoji}</span>
                    <span>{info.label}</span>
                  </button>
                );
              })}

              <span className="inline-flex cursor-default items-center gap-1 rounded-full border-[1.5px] border-dashed border-zinc-400 bg-[#FAF9F5] px-3.5 py-1 text-xs font-bold text-zinc-500">
                <Sparkles className="h-3 w-3 text-amber-400" />
                Segera Hadir
              </span>
            </div>

            {/* Grup Wilayah Jakarta */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedArea('all')}
                className={`rounded-full border-[1.5px] border-zinc-900 px-3 py-1 text-xs font-extrabold transition-all ${
                  selectedArea === 'all'
                    ? 'bg-zinc-900 text-white'
                    : 'bg-white text-zinc-900 hover:bg-zinc-100'
                }`}
              >
                Semua
              </button>

              {AREA_OPTIONS.map((areaKey) => {
                const isActive = selectedArea === areaKey;
                return (
                  <button
                    key={areaKey}
                    type="button"
                    onClick={() => setSelectedArea(isActive ? 'all' : areaKey)}
                    className={`rounded-full border-[1.5px] border-zinc-900 px-3 py-1 text-xs font-bold transition-all ${
                      isActive
                        ? 'bg-zinc-900 text-white'
                        : 'bg-white text-zinc-900 hover:bg-zinc-100'
                    }`}
                  >
                    {AREA_LABELS[areaKey].short}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Garis Pemisah */}
          <div className="my-3.5 border-t border-zinc-200" />

          {/* Baris 2: Aktivitas (Kiri) & Toggle Praktis (Kanan) */}
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            {/* Grup Aktivitas */}
            <div className="flex flex-wrap items-center gap-2">
              {ACTIVITY_OPTIONS.map((act) => {
                const isActive = selectedActivities.includes(act);
                return (
                  <button
                    key={act}
                    type="button"
                    onClick={() => toggleActivity(act)}
                    className={`rounded-full border-[1.5px] border-zinc-900 px-3.5 py-1 text-xs font-bold transition-all ${
                      isActive
                        ? 'bg-[#FDE047] text-zinc-900 shadow-[2px_2px_0px_#18181B]'
                        : 'bg-white text-zinc-900 hover:bg-zinc-100'
                    }`}
                  >
                    {ACTIVITY_LABELS[act]}
                  </button>
                );
              })}
            </div>

            {/* Grup Toggle Cepat */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setFastWifiOnly((prev) => !prev)}
                className={`inline-flex items-center gap-2 rounded-full border-[1.5px] border-zinc-900 px-3.5 py-1 text-xs font-bold transition-all ${
                  fastWifiOnly
                    ? 'bg-[#7DD3FC] text-zinc-900 shadow-[2px_2px_0px_#18181B]'
                    : 'bg-white text-zinc-900 hover:bg-zinc-100'
                }`}
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full border border-zinc-900 ${
                    fastWifiOnly ? 'bg-zinc-900' : 'bg-white'
                  }`}
                />
                Wi-Fi Kencang
              </button>

              <button
                type="button"
                onClick={() => setBudgetFriendlyOnly((prev) => !prev)}
                className={`inline-flex items-center gap-2 rounded-full border-[1.5px] border-zinc-900 px-3.5 py-1 text-xs font-bold transition-all ${
                  budgetFriendlyOnly
                    ? 'bg-[#BEF264] text-zinc-900 shadow-[2px_2px_0px_#18181B]'
                    : 'bg-white text-zinc-900 hover:bg-zinc-100'
                }`}
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full border border-zinc-900 ${
                    budgetFriendlyOnly ? 'bg-zinc-900' : 'bg-white'
                  }`}
                />
                💸 Ramah Kantong
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PITA MARQUEE KUNING PENUH */}
      <div className="w-full overflow-hidden border-y-2 border-zinc-900 bg-[#FDE047] py-2.5">
        <div className="animate-marquee">
          <span className="whitespace-nowrap font-mono text-xs font-extrabold uppercase tracking-wider text-zinc-900 sm:text-sm">
            {MARQUEE_TEXT}
          </span>
          <span
            aria-hidden="true"
            className="whitespace-nowrap font-mono text-xs font-extrabold uppercase tracking-wider text-zinc-900 sm:text-sm"
          >
            {MARQUEE_TEXT}
          </span>
        </div>
      </div>

      {/* GRID KATALOG TEMPAT 3 KOLOM */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-bold text-zinc-700">
            Menampilkan{' '}
            <span className="font-mono font-extrabold text-zinc-900">
              {filteredPlaces.length}
            </span>{' '}
            rekomendasi tempat
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-zinc-900 bg-white px-3.5 py-1 text-xs font-extrabold text-zinc-900 shadow-[2px_2px_0px_#18181B] hover:bg-zinc-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Filter
            </button>
          )}
        </div>

        {filteredPlaces.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-zinc-900 bg-white p-12 text-center">
            <p className="text-lg font-extrabold text-zinc-900">
              Belum ada tempat yang cocok dengan filter ini
            </p>
            <p className="mx-auto mt-1 max-w-md text-sm text-zinc-600">
              Coba kurangi pilihan filter atau gunakan kata kunci pencarian yang lebih umum.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-zinc-900 bg-[#FDE047] px-5 py-2 text-xs font-extrabold text-zinc-900 shadow-[3px_3px_0px_#18181B]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Tampilkan Semua Tempat
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPlaces.map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}