'use client';

import { useState } from 'react';
import { Share2, Check } from 'lucide-react';

interface ShareWhatsAppButtonProps {
  placeName: string;
  areaFull: string;
  avgScore: string;
  curatorNote: string | null;
}

export default function ShareWhatsAppButton({
  placeName,
  areaFull,
  avgScore,
  curatorNote,
}: ShareWhatsAppButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopyRecommendation() {
    const currentUrl = window.location.href;
    const summaryLine = curatorNote
      ? `\nCatatan kurator: "${curatorNote}"`
      : '';

    const shareText = `Rekomendasi spot di ${areaFull}: *${placeName}* (Skor ★ ${avgScore}/5.0)${summaryLine}\n\nLihat detail & foto lengkapnya di JKT.SPOT:\n${currentUrl}`;

    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      alert('Salin link ini untuk dibagikan: ' + currentUrl);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopyRecommendation}
      className={`flex w-full items-center justify-center gap-2 rounded-full border-2 border-zinc-900 px-5 py-3 text-xs font-extrabold text-zinc-900 shadow-[3px_3px_0px_#18181B] transition-all active:translate-x-[2px] active:translate-y-[2px] active:shadow-none sm:text-sm ${
        copied ? 'bg-[#FDE047]' : 'bg-white hover:bg-zinc-100'
      }`}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 stroke-[2.5]" />
          Teks & Link Tersalin (Siap Paste ke WA!)
        </>
      ) : (
        <>
          <Share2 className="h-4 w-4" />
          Salin Link Rekomendasi (WA)
        </>
      )}
    </button>
  );
}