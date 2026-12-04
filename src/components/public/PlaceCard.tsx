import Link from 'next/link';
import { MapPin, Star, ImageOff } from 'lucide-react';
import {
  Place,
  CATEGORY_LABELS,
  AREA_LABELS,
  ACTIVITY_LABELS,
  PRICE_RANGE_LABELS,
  calculateAverageScore,
} from '@/types/place';

export default function PlaceCard({ place }: { place: Place }) {
  const categoryInfo = CATEGORY_LABELS[place.category];
  const areaInfo = AREA_LABELS[place.area];
  const avgScore = calculateAverageScore(place);
  const displayPrice = place.price_detail || PRICE_RANGE_LABELS[place.price_range];

  return (
    <Link
      href={`/tempat/${place.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border-2 border-zinc-900 bg-white shadow-[4px_4px_0px_#18181B] transition-all duration-150 hover:-translate-y-1 hover:shadow-[6px_6px_0px_#18181B] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
    >
      {/* Bingkai Foto Berjarak (Padded Photo Frame) */}
      <div className="p-3 pb-0">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-zinc-900 bg-[#FAF9F5]">
          {place.cover_image ? (
            <img
              src={place.cover_image}
              alt={place.name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center text-zinc-400">
              <ImageOff className="h-8 w-8" />
              <span className="mt-1 text-xs font-semibold">Belum ada foto</span>
            </div>
          )}

          {/* Badge Rating di Pojok Kanan Atas Foto */}
          <div className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border-[1.5px] border-zinc-900 bg-[#FDE047] px-2.5 py-0.5 font-mono text-xs font-extrabold text-zinc-900 shadow-[2px_2px_0px_#18181B]">
            <Star className="h-3 w-3 fill-zinc-900 text-zinc-900" />
            {avgScore}
          </div>
        </div>
      </div>

      {/* Konten Kartu */}
      <div className="flex flex-1 flex-col justify-between p-4 pt-3.5">
        <div>
          {/* Baris Kategori & Wilayah */}
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded-full border-[1.5px] border-zinc-900 px-2.5 py-0.5 text-xs font-extrabold text-zinc-900 ${categoryInfo.badgeBg}`}
            >
              <span>{categoryInfo.emoji}</span>
              <span>{categoryInfo.label}</span>
            </span>

            <span className="inline-flex items-center gap-1 text-xs font-bold text-zinc-600">
              <MapPin className="h-3.5 w-3.5 fill-rose-500 text-zinc-900" />
              {areaInfo.short}
            </span>
          </div>

          {/* Nama Tempat */}
          <h2 className="mt-2.5 line-clamp-1 text-lg font-extrabold tracking-tight text-zinc-900 group-hover:underline">
            {place.name}
          </h2>

          {/* Tag Aktivitas */}
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {place.activities.slice(0, 3).map((act) => (
              <span
                key={act}
                className="rounded-md border-[1.5px] border-zinc-900 bg-white px-2 py-0.5 text-[11px] font-bold text-zinc-800"
              >
                {ACTIVITY_LABELS[act] ?? act}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Harga */}
        <div className="mt-4 border-t border-zinc-200 pt-2.5">
          <p className="font-mono text-xs font-bold text-zinc-800">{displayPrice}</p>
        </div>
      </div>
    </Link>
  );
}