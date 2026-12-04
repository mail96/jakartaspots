'use client';

import { useState } from 'react';
import { ImageOff, X, Expand } from 'lucide-react';

interface BentoGalleryProps {
  placeName: string;
  coverImage: string | null;
  galleryImages: string[];
}

export default function BentoGallery({
  placeName,
  coverImage,
  galleryImages,
}: BentoGalleryProps) {
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  // Pastikan selalu tersedia 3 slot kanan untuk menjaga proporsi grid Bento
  const sideSlots = [0, 1, 2].map((index) => galleryImages[index] ?? null);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Foto Utama Kiri (8 Kolom) */}
        <div className="lg:col-span-8">
          <div
            onClick={() => coverImage && setLightboxUrl(coverImage)}
            className={`group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 border-zinc-900 bg-white shadow-[4px_4px_0px_#18181B] lg:h-[460px] lg:aspect-auto ${
              coverImage ? 'cursor-pointer' : ''
            }`}
          >
            {coverImage ? (
              <>
                <img
                  src={coverImage}
                  alt={placeName}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border-2 border-zinc-900 bg-white/95 px-3 py-1 text-xs font-extrabold text-zinc-900 opacity-0 shadow-[2px_2px_0px_#18181B] transition-opacity group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                  Perbesar Foto
                </span>
              </>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center text-zinc-400">
                <ImageOff className="h-10 w-10" />
                <span className="mt-2 text-xs font-bold">Belum ada foto utama</span>
              </div>
            )}
          </div>
        </div>

        {/* 3 Foto Pendukung Kanan (4 Kolom) */}
        <div className="grid grid-cols-3 gap-3 lg:col-span-4 lg:grid-cols-1 lg:grid-rows-3 lg:gap-4 lg:h-[460px]">
          {sideSlots.map((imgUrl, idx) => (
            <div
              key={idx}
              onClick={() => imgUrl && setLightboxUrl(imgUrl)}
              className={`group relative aspect-square overflow-hidden rounded-2xl border-2 border-zinc-900 bg-[#EFECE4] shadow-[4px_4px_0px_#18181B] lg:aspect-auto lg:h-full ${
                imgUrl ? 'cursor-pointer bg-white' : ''
              }`}
            >
              {imgUrl ? (
                <>
                  <img
                    src={imgUrl}
                    alt={`${placeName} suasana ${idx + 1}`}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2 right-2 rounded-full border border-zinc-900 bg-white/90 p-1.5 opacity-0 transition-opacity group-hover:opacity-100">
                    <Expand className="h-3 w-3 text-zinc-900" />
                  </span>
                </>
              ) : (
                <div className="flex h-full w-full items-center justify-center text-zinc-400/70">
                  <ImageOff className="h-5 w-5" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Modal Preview Foto Layar Penuh */}
      {lightboxUrl && (
        <div
          onClick={() => setLightboxUrl(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl border-2 border-zinc-900 bg-white p-2 shadow-[6px_6px_0px_#FDE047]"
          >
            <button
              type="button"
              onClick={() => setLightboxUrl(null)}
              className="absolute right-4 top-4 z-10 rounded-full border-2 border-zinc-900 bg-[#FDA4AF] p-2 text-zinc-900 shadow-[2px_2px_0px_#18181B] hover:bg-rose-300"
              aria-label="Tutup preview foto"
            >
              <X className="h-4 w-4 stroke-[2.5]" />
            </button>
            <img
              src={lightboxUrl}
              alt={placeName}
              className="max-h-[84vh] w-auto rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}