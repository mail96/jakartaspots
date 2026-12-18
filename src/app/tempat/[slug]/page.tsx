import { Suspense, cache } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  MapPin,
  Star,
  Pin,
  Coffee,
  ExternalLink,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import {
  Place,
  CATEGORY_LABELS,
  AREA_LABELS,
  ACTIVITY_LABELS,
  PRICE_RANGE_LABELS,
  calculateAverageScore,
} from '@/types/place';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import BentoGallery from '@/components/public/BentoGallery';
import ShareWhatsAppButton from '@/components/public/ShareWhatsAppButton';

type PageProps = {
  params: Promise<{ slug: string }>;
};

const getPlaceBySlug = cache(async (slug: string): Promise<Place | null> => {
  const supabase = await createClient();

  const { data: place } = await supabase
    .from('places')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle();

  if (!place) {
    return null;
  }

  return place as Place;
});

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const place = await getPlaceBySlug(slug);

  if (!place) {
    return {
      title: 'Tempat Tidak Ditemukan',
      robots: { index: false, follow: false },
    };
  }

  const areaInfo = AREA_LABELS[place.area];
  const areaLabel = areaInfo?.full ?? 'Jakarta';
  const title = place.name;
  const summary =
    place.description ||
    place.curator_note ||
    'Rekomendasi tempat terkurasi di Jakarta.';
  const avgScore = calculateAverageScore(place);
  const description = `${areaLabel} — Skor kurasi ${avgScore}/5.0. ${summary}`;
  const socialImage = `https://jakartaspots.vercel.app/tempat/${slug}/opengraph-image`;
  const coverImages = [{ url: socialImage, alt: title }];

  return {
    title,
    description,
    alternates: {
      canonical: `/tempat/${slug}`,
    },
    openGraph: {
      title: `${title} — Skor ${avgScore}/5.0 | JKT.SPOT`,
      description,
      url: `/tempat/${slug}`,
      siteName: 'JKT.SPOT',
      locale: 'id_ID',
      type: 'website',
      images: coverImages,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} — Skor ${avgScore}/5.0 | JKT.SPOT`,
      description,
      images: [socialImage],
    },
  };
}

async function PlaceDetailContent({ params }: PageProps) {
  const { slug } = await params;
  const item = await getPlaceBySlug(slug);

  if (!item) {
    notFound();
  }

  const categoryInfo = CATEGORY_LABELS[item.category];
  const areaInfo = AREA_LABELS[item.area];
  const areaLabel = areaInfo?.full ?? 'Jakarta';
  const avgScore = calculateAverageScore(item);
  const priceLabel = item.price_detail || PRICE_RANGE_LABELS[item.price_range];
  const allImages = [item.cover_image, ...(item.gallery_images || [])].filter(
    (img): img is string => Boolean(img)
  );

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': item.category === 'cafe' ? 'CafeOrCoffeeShop' : 'LocalBusiness',
    name: item.name,
    description:
      item.description ||
      item.curator_note ||
      `${areaLabel} — Rekomendasi tempat terkurasi di Jakarta.`,
    url: `https://jakartaspots.vercel.app/tempat/${slug}`,
    image: allImages.length > 0 ? allImages : undefined,
    priceRange: priceLabel || undefined,
    address: {
      '@type': 'PostalAddress',
      streetAddress: item.address || undefined,
      addressLocality: areaLabel,
      addressRegion: 'DKI Jakarta',
      addressCountry: 'ID',
    },
    hasMap: item.gmaps_url || undefined,
    sameAs: item.instagram
      ? [`https://instagram.com/${item.instagram}`]
      : undefined,
  };

  const scoreItems = [
    {
      label: 'Kenyamanan',
      score: Number(item.score_comfort),
      barColor: 'bg-[#BEF264]',
      note: item.note_comfort || 'Area duduk nyaman untuk bersantai maupun bekerja.',
    },
    {
      label: 'Estetik',
      score: Number(item.score_aesthetic),
      barColor: 'bg-[#FDA4AF]',
      note: item.note_aesthetic || 'Tata ruang dan pencahayaan menarik.',
    },
    {
      label: 'Harga',
      score: Number(item.score_price),
      barColor: 'bg-[#FDE047]',
      note: priceLabel,
    },
    {
      label: 'Suasana',
      score: Number(item.score_ambiance),
      barColor: 'bg-[#BEF264]',
      note: item.note_ambiance || 'Suasana mendukung untuk aktivitas pilihan.',
    },
    {
      label: 'Wi-Fi',
      score: Number(item.score_wifi),
      barColor: 'bg-[#7DD3FC]',
      note:
        item.wifi_note ||
        (Number(item.score_wifi) === 0
          ? 'Tidak tersedia Wi-Fi (gunakan tethering pribadi)'
          : 'Koneksi internet memadai.'),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <div className="mb-5">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border-2 border-zinc-900 bg-white px-4 py-1.5 text-xs font-extrabold text-zinc-900 shadow-[3px_3px_0px_#18181B] transition-all hover:bg-zinc-100 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Katalog
        </Link>
      </div>

      <BentoGallery
        placeName={item.name}
        coverImage={item.cover_image}
        galleryImages={item.gallery_images || []}
      />

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <section className="rounded-2xl border-2 border-zinc-900 bg-white p-5 shadow-[4px_4px_0px_#18181B] sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-full border-[1.5px] border-zinc-900 px-3 py-1 text-xs font-extrabold text-zinc-900 ${categoryInfo.badgeBg}`}
                >
                  <span>{categoryInfo.emoji}</span>
                  <span>{categoryInfo.label}</span>
                </span>

                <span className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-zinc-900 bg-white px-3 py-1 text-xs font-bold text-zinc-900">
                  <MapPin className="h-3.5 w-3.5 fill-rose-500 text-zinc-900" />
                  {areaInfo.full}
                </span>

                <span className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-zinc-900 bg-[#FEF08A] px-3 py-1 font-mono text-xs font-bold text-zinc-900">
                  💸 {priceLabel}
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full border-2 border-zinc-900 bg-[#FDE047] px-3.5 py-1 font-mono text-xs font-extrabold text-zinc-900 shadow-[2px_2px_0px_#18181B] sm:text-sm">
                <Star className="h-3.5 w-3.5 fill-zinc-900 text-zinc-900" />
                {avgScore} / 5.0
              </div>
            </div>

            <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
              {item.name}
            </h1>

            <p className="mt-1.5 text-sm font-medium text-zinc-600">{item.address}</p>

            {item.activities.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {item.activities.map((act) => (
                  <span
                    key={act}
                    className="rounded-lg border-[1.5px] border-zinc-900 bg-[#FAF9F5] px-2.5 py-1 text-xs font-bold text-zinc-800"
                  >
                    {ACTIVITY_LABELS[act] ?? act}
                  </span>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-2xl border-2 border-zinc-900 bg-white p-5 shadow-[4px_4px_0px_#18181B] sm:p-7">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-zinc-900 sm:text-xl">
                Rincian Skor Kurasi
              </h2>
              <span className="font-mono text-xs font-bold text-zinc-500">Skala 1 - 5</span>
            </div>

            <div className="space-y-5">
              {scoreItems.map((metric) => {
                const percentage = Math.min(100, Math.max(0, (metric.score / 5) * 100));
                return (
                  <div key={metric.label}>
                    <div className="mb-1.5 flex items-center justify-between text-xs font-extrabold text-zinc-900 sm:text-sm">
                      <span>{metric.label}</span>
                      <span className="font-mono">
                        {metric.score === 0 && metric.label === 'Wi-Fi'
                          ? 'N/A (0 / 5)'
                          : `${metric.score.toFixed(1)} / 5`}
                      </span>
                    </div>

                    <div className="h-3 w-full overflow-hidden rounded-full border-[1.5px] border-zinc-900 bg-[#FAF9F5]">
                      <div
                        className={`h-full border-zinc-900 transition-all duration-300 ${metric.barColor}`}
                        style={{
                          width: `${percentage}%`,
                          borderRightWidth: percentage > 0 && percentage < 100 ? '1.5px' : '0px',
                        }}
                      />
                    </div>

                    <p className="mt-1.5 text-xs font-medium text-zinc-600">{metric.note}</p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <aside className="space-y-6 lg:col-span-4">
          {item.curator_note && (
            <section className="rounded-2xl border-2 border-zinc-900 bg-[#FEF08A] p-5 shadow-[4px_4px_0px_#18181B]">
              <div className="mb-3 flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-zinc-900 bg-[#FDA4AF]">
                  <Pin className="h-4 w-4 text-zinc-900" />
                </span>
                <h2 className="text-base font-extrabold text-zinc-900">
                  Catatan Jujur Kurator
                </h2>
              </div>
              <p className="text-sm font-medium leading-relaxed text-zinc-900">
                “{item.curator_note}”
              </p>
            </section>
          )}

          <section className="rounded-2xl border-2 border-zinc-900 bg-white p-5 shadow-[4px_4px_0px_#18181B]">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-zinc-900 bg-[#BEF264]">
                <Coffee className="h-4 w-4 text-zinc-900" />
              </span>
              <h2 className="text-base font-extrabold text-zinc-900">Tentang Tempat Ini</h2>
            </div>

            {item.description && (
              <p className="text-xs leading-relaxed text-zinc-700 sm:text-sm">
                {item.description}
              </p>
            )}

            {item.signature_items && item.signature_items.length > 0 && (
              <div className="mt-4">
                <p className="mb-1.5 text-xs font-extrabold text-zinc-900">
                  {item.category === 'cafe' ? 'Menu Signature' : 'Highlight Tempat'}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {item.signature_items.map((sig, idx) => (
                    <span
                      key={idx}
                      className={`rounded-full border border-zinc-900 px-3 py-0.5 text-xs font-bold text-zinc-900 ${
                        idx % 2 === 0 ? 'bg-[#FDE047]' : 'bg-[#FAF9F5]'
                      }`}
                    >
                      {sig}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {item.opening_hours && (
              <div className="mt-4">
                <p className="mb-1 text-xs font-extrabold text-zinc-900">Info Umum</p>
                <p className="text-xs leading-relaxed text-zinc-600">{item.opening_hours}</p>
              </div>
            )}

            {item.instagram && (
              <div className="mt-4">
                <p className="mb-1.5 text-xs font-extrabold text-zinc-900">Instagram</p>
                <a
                  href={`https://instagram.com/${item.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-zinc-900 bg-[#FDA4AF] px-3.5 py-1 text-xs font-extrabold text-zinc-900 shadow-[2px_2px_0px_#18181B] transition-all hover:bg-rose-300"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  @{item.instagram}
                </a>
              </div>
            )}
          </section>

          <section className="space-y-3 rounded-2xl border-2 border-zinc-900 bg-white p-4 shadow-[4px_4px_0px_#18181B]">
            <a
              href={item.gmaps_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-zinc-900 bg-[#A3E635] px-5 py-3 text-xs font-extrabold text-zinc-900 shadow-[3px_3px_0px_#18181B] transition-all hover:bg-lime-400 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none sm:text-sm"
            >
              <MapPin className="h-4 w-4 fill-rose-500 text-zinc-900" />
              Buka di Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <ShareWhatsAppButton
              placeName={item.name}
              areaFull={areaInfo.full}
              avgScore={avgScore}
              curatorNote={item.curator_note}
            />
          </section>
        </aside>
      </div>
    </>
  );
}

export default function PlaceDetailPage({ params }: PageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F5]">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-16 pt-2 sm:px-6">
        <Suspense
          fallback={
            <div className="rounded-2xl border-2 border-zinc-900 bg-white p-10 text-center font-bold shadow-[4px_4px_0px_#18181B]">
              Memuat detail tempat...
            </div>
          }
        >
          <PlaceDetailContent params={params} />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}