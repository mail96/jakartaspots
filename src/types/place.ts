export type PlaceCategory = 'cafe' | 'taman' | 'ruang-publik' | 'lainnya';
export type PlaceArea = 'jaksel' | 'jakpus' | 'jaktim' | 'jakbar' | 'jakut';
export type PriceRange = 'gratis' | 'hemat' | 'menengah' | 'premium';
export type PlaceActivity = 'wfc' | 'belajar' | 'nongkrong' | 'me-time';
export type PlaceStatus = 'draft' | 'published';

export interface Place {
  id: string;
  slug: string;
  name: string;
  category: PlaceCategory;
  area: PlaceArea;
  address: string;
  gmaps_url: string;
  price_range: PriceRange;
  price_detail: string | null;
  activities: PlaceActivity[];

  // 5 Parameter Skor Kurasi (0.0 - 5.0)
  score_comfort: number;
  note_comfort: string | null;
  score_aesthetic: number;
  note_aesthetic: string | null;
  score_price: number;
  score_ambiance: number;
  note_ambiance: string | null;
  score_wifi: number;
  wifi_note: string | null;

  // Catatan Kurator & Kartu "Tentang Tempat Ini"
  curator_note: string | null;
  description: string | null;
  signature_items: string[];
  opening_hours: string | null;
  instagram: string | null;

  // Media & Status
  cover_image: string | null;
  gallery_images: string[];
  status: PlaceStatus;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export const CATEGORY_LABELS: Record<PlaceCategory, { label: string; emoji: string; badgeBg: string }> = {
  cafe: { label: 'Cafe', emoji: '☕', badgeBg: 'bg-[#BEF264]' },
  taman: { label: 'Taman', emoji: '🌳', badgeBg: 'bg-[#86EFAC]' },
  'ruang-publik': { label: 'Ruang Publik', emoji: '📚', badgeBg: 'bg-[#FDA4AF]' },
  lainnya: { label: 'Lainnya', emoji: '✨', badgeBg: 'bg-[#FDE047]' },
};

export const AREA_LABELS: Record<PlaceArea, { short: string; full: string }> = {
  jaksel: { short: 'Jaksel', full: 'Jakarta Selatan' },
  jakpus: { short: 'Jakpus', full: 'Jakarta Pusat' },
  jaktim: { short: 'Jaktim', full: 'Jakarta Timur' },
  jakbar: { short: 'Jakbar', full: 'Jakarta Barat' },
  jakut: { short: 'Jakut', full: 'Jakarta Utara' },
};

export const ACTIVITY_LABELS: Record<PlaceActivity, string> = {
  wfc: 'WFC',
  nongkrong: 'Nongkrong',
  'me-time': 'Me-Time',
  belajar: 'Belajar',
};

export const PRICE_RANGE_LABELS: Record<PriceRange, string> = {
  gratis: 'Gratis Masuk',
  hemat: 'Hemat (< Rp 50rb)',
  menengah: 'Menengah (Rp 50rb–100rb)',
  premium: 'Premium (> Rp 100rb)',
};

/**
 * Menghitung rata-rata skor kurasi (1 desimal).
 * Jika score_wifi = 0 (misal taman tanpa Wi-Fi), hanya 4 kriteria lain yang dirata-ratakan.
 */
export function calculateAverageScore(place: Pick<
  Place,
  'score_comfort' | 'score_aesthetic' | 'score_price' | 'score_ambiance' | 'score_wifi'
>): string {
  const baseScores = [
    Number(place.score_comfort),
    Number(place.score_aesthetic),
    Number(place.score_price),
    Number(place.score_ambiance),
  ];

  if (Number(place.score_wifi) > 0) {
    baseScores.push(Number(place.score_wifi));
  }

  const total = baseScores.reduce((acc, val) => acc + val, 0);
  return (total / baseScores.length).toFixed(1);
}