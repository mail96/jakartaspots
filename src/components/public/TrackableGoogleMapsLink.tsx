'use client';

import { track } from '@vercel/analytics';
import { ExternalLink, MapPin } from 'lucide-react';

type TrackableGoogleMapsLinkProps = {
  href: string;
  placeName: string;
  placeSlug: string;
  areaFull: string;
};

export default function TrackableGoogleMapsLink({
  href,
  placeName,
  placeSlug,
  areaFull,
}: TrackableGoogleMapsLinkProps) {
  function handleClick() {
    track('google_maps_click', {
      place_slug: placeSlug,
      place_name: placeName,
      area: areaFull,
    });
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-zinc-900 bg-[#A3E635] px-5 py-3 text-xs font-extrabold text-zinc-900 shadow-[3px_3px_0px_#18181B] transition-all hover:bg-lime-400 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none sm:text-sm"
    >
      <MapPin className="h-4 w-4 fill-rose-500 text-zinc-900" />
      Buka di Google Maps
      <ExternalLink className="h-3.5 w-3.5" />
    </a>
  );
}
