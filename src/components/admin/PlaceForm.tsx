'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import imageCompression from 'browser-image-compression';
import {
  ArrowLeft,
  ImagePlus,
  X,
  Loader2,
  Save,
  Send,
  Sparkles,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import {
  Place,
  PlaceCategory,
  PlaceArea,
  PriceRange,
  PlaceActivity,
  PlaceStatus,
  CATEGORY_LABELS,
  AREA_LABELS,
  ACTIVITY_LABELS,
  PRICE_RANGE_LABELS,
} from '@/types/place';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

interface PlaceFormProps {
  userId: string;
  initialData?: Place;
}

export default function PlaceForm({ userId, initialData }: PlaceFormProps) {
  const router = useRouter();
  const supabase = createClient();
  const isEdit = Boolean(initialData);

  // Identitas Dasar
  const [name, setName] = useState(initialData?.name ?? '');
  const [slug, setSlug] = useState(initialData?.slug ?? '');
  const [slugManual, setSlugManual] = useState(Boolean(initialData));
  const [category, setCategory] = useState<PlaceCategory>(initialData?.category ?? 'cafe');
  const [area, setArea] = useState<PlaceArea>(initialData?.area ?? 'jaksel');
  const [address, setAddress] = useState(initialData?.address ?? '');
  const [gmapsUrl, setGmapsUrl] = useState(initialData?.gmaps_url ?? '');
  const [priceRange, setPriceRange] = useState<PriceRange>(initialData?.price_range ?? 'hemat');
  const [priceDetail, setPriceDetail] = useState(initialData?.price_detail ?? '');
  const [activities, setActivities] = useState<PlaceActivity[]>(
    initialData?.activities ?? ['wfc']
  );

  // 5 Skor Kurasi & Catatan Per Kriteria
  const [scoreComfort, setScoreComfort] = useState<number>(initialData?.score_comfort ?? 4.5);
  const [noteComfort, setNoteComfort] = useState(initialData?.note_comfort ?? '');

  const [scoreAesthetic, setScoreAesthetic] = useState<number>(initialData?.score_aesthetic ?? 4.5);
  const [noteAesthetic, setNoteAesthetic] = useState(initialData?.note_aesthetic ?? '');

  const [scorePrice, setScorePrice] = useState<number>(initialData?.score_price ?? 4.5);

  const [scoreAmbiance, setScoreAmbiance] = useState<number>(initialData?.score_ambiance ?? 4.5);
  const [noteAmbiance, setNoteAmbiance] = useState(initialData?.note_ambiance ?? '');

  const [scoreWifi, setScoreWifi] = useState<number>(initialData?.score_wifi ?? 4.5);
  const [wifiNote, setWifiNote] = useState(initialData?.wifi_note ?? '');

  // Ulasan Kurator & Kartu "Tentang Tempat Ini"
  const [curatorNote, setCuratorNote] = useState(initialData?.curator_note ?? '');
  const [description, setDescription] = useState(initialData?.description ?? '');
  const [signatureInput, setSignatureInput] = useState(
    initialData?.signature_items?.join(', ') ?? ''
  );
  const [openingHours, setOpeningHours] = useState(initialData?.opening_hours ?? '');
  const [instagram, setInstagram] = useState(initialData?.instagram ?? '');

  // Foto (1 Cover + Maksimal 3 Galeri Bento)
  const [coverImage, setCoverImage] = useState<string | null>(initialData?.cover_image ?? null);
  const [galleryImages, setGalleryImages] = useState<string[]>(initialData?.gallery_images ?? []);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);

  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  function handleNameChange(value: string) {
    setName(value);
    if (!slugManual) {
      setSlug(slugify(value));
    }
  }

  function toggleActivity(act: PlaceActivity) {
    setActivities((prev) =>
      prev.includes(act) ? prev.filter((item) => item !== act) : [...prev, act]
    );
  }

  async function compressAndUpload(file: File): Promise<string> {
    const compressedFile = await imageCompression(file, {
      maxSizeMB: 0.2,
      maxWidthOrHeight: 1600,
      useWebWorker: true,
      fileType: 'image/webp',
    });

    const folder = slug || 'spot';
    const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.webp`;

    const { error: uploadError } = await supabase.storage
      .from('place-images')
      .upload(fileName, compressedFile, {
        contentType: 'image/webp',
        upsert: true,
      });

    if (uploadError) {
      throw new Error(uploadError.message);
    }

    const { data } = supabase.storage.from('place-images').getPublicUrl(fileName);
    return data.publicUrl;
  }

  async function handleCoverUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMsg(null);
    setUploadingCover(true);
    try {
      const publicUrl = await compressAndUpload(file);
      setCoverImage(publicUrl);
    } catch (err) {
      setErrorMsg('Gagal mengunggah foto utama: ' + (err as Error).message);
    } finally {
      setUploadingCover(false);
      e.target.value = '';
    }
  }

  async function handleGalleryUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    const remainingSlots = 3 - galleryImages.length;
    if (remainingSlots <= 0) {
      setErrorMsg('Maksimal 3 foto tambahan untuk galeri Bento.');
      return;
    }

    const selectedFiles = files.slice(0, remainingSlots);
    setErrorMsg(null);
    setUploadingGallery(true);

    try {
      const uploadedUrls: string[] = [];
      for (const file of selectedFiles) {
        const url = await compressAndUpload(file);
        uploadedUrls.push(url);
      }
      setGalleryImages((prev) => [...prev, ...uploadedUrls]);
    } catch (err) {
      setErrorMsg('Gagal mengunggah foto galeri: ' + (err as Error).message);
    } finally {
      setUploadingGallery(false);
      e.target.value = '';
    }
  }

  async function handleSave(targetStatus: PlaceStatus) {
    setErrorMsg(null);

    if (!name.trim() || !slug.trim() || !address.trim() || !gmapsUrl.trim()) {
      setErrorMsg('Nama tempat, slug, alamat, dan link Google Maps wajib diisi.');
      return;
    }

    if (activities.length === 0) {
      setErrorMsg('Pilih minimal 1 tag aktivitas (WFC, Nongkrong, Me-Time, atau Belajar).');
      return;
    }

    setSaving(true);

    const parsedSignatures = signatureInput
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    const payload = {
      name: name.trim(),
      slug: slugify(slug),
      category,
      area,
      address: address.trim(),
      gmaps_url: gmapsUrl.trim(),
      price_range: priceRange,
      price_detail: priceDetail.trim() || null,
      activities,
      score_comfort: Number(scoreComfort),
      note_comfort: noteComfort.trim() || null,
      score_aesthetic: Number(scoreAesthetic),
      note_aesthetic: noteAesthetic.trim() || null,
      score_price: Number(scorePrice),
      score_ambiance: Number(scoreAmbiance),
      note_ambiance: noteAmbiance.trim() || null,
      score_wifi: Number(scoreWifi),
      wifi_note: wifiNote.trim() || null,
      curator_note: curatorNote.trim() || null,
      description: description.trim() || null,
      signature_items: parsedSignatures,
      opening_hours: openingHours.trim() || null,
      instagram: instagram.trim() ? instagram.trim().replace(/^@/, '') : null,
      cover_image: coverImage,
      gallery_images: galleryImages,
      status: targetStatus,
    };

    const { error } = isEdit
      ? await supabase.from('places').update(payload).eq('id', initialData!.id)
      : await supabase.from('places').insert({ ...payload, created_by: userId });

    if (error) {
      setErrorMsg(
        error.code === '23505'
          ? 'Slug URL sudah dipakai tempat lain. Ubah slug agar unik.'
          : 'Gagal menyimpan data: ' + error.message
      );
      setSaving(false);
      return;
    }

    window.location.href = '/admin';
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/admin"
          className="inline-flex items-center gap-1.5 rounded-full border-2 border-zinc-900 bg-white px-4 py-1.5 text-sm font-bold shadow-[3px_3px_0px_#18181B] transition-all hover:bg-zinc-100"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Dashboard
        </Link>

        <span className="rounded-full border-2 border-zinc-900 bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold">
          {isEdit ? `Edit: ${initialData?.name}` : 'Kurasi Tempat Baru'}
        </span>
      </div>

      {errorMsg && (
        <div className="rounded-2xl border-2 border-zinc-900 bg-[#FDA4AF] px-4 py-3 text-sm font-bold text-zinc-900 shadow-[3px_3px_0px_#18181B]">
          {errorMsg}
        </div>
      )}

      {/* BAGIAN 1: IDENTITAS & LOKASI */}
      <section className="rounded-2xl border-2 border-zinc-900 bg-white p-6 shadow-[4px_4px_0px_#18181B]">
        <h2 className="mb-4 text-lg font-extrabold text-zinc-900">1. Identitas & Lokasi Tempat</h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-zinc-700">
              Nama Tempat *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="Contoh: Kopi Tuku Cipete"
              className="w-full rounded-xl border-2 border-zinc-900 bg-[#FAF9F5] px-3.5 py-2 text-sm font-medium focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-zinc-700">
              Slug URL *
            </label>
            <input
              type="text"
              value={slug}
              onChange={(e) => {
                setSlugManual(true);
                setSlug(slugify(e.target.value));
              }}
              placeholder="kopi-tuku-cipete"
              className="w-full rounded-xl border-2 border-zinc-900 bg-[#FAF9F5] px-3.5 py-2 font-mono text-sm focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-zinc-700">
              Kategori *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as PlaceCategory)}
              className="w-full rounded-xl border-2 border-zinc-900 bg-[#FAF9F5] px-3.5 py-2 text-sm font-semibold focus:bg-white focus:outline-none"
            >
              {(Object.keys(CATEGORY_LABELS) as PlaceCategory[]).map((key) => (
                <option key={key} value={key}>
                  {CATEGORY_LABELS[key].emoji} {CATEGORY_LABELS[key].label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-zinc-700">
              Wilayah Jakarta *
            </label>
            <select
              value={area}
              onChange={(e) => setArea(e.target.value as PlaceArea)}
              className="w-full rounded-xl border-2 border-zinc-900 bg-[#FAF9F5] px-3.5 py-2 text-sm font-semibold focus:bg-white focus:outline-none"
            >
              {(Object.keys(AREA_LABELS) as PlaceArea[]).map((key) => (
                <option key={key} value={key}>
                  {AREA_LABELS[key].full} ({AREA_LABELS[key].short})
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-bold uppercase text-zinc-700">
              Alamat Lengkap / Patokan *
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Jl. Cipete Raya No. 7, Cilandak, Jakarta Selatan"
              className="w-full rounded-xl border-2 border-zinc-900 bg-[#FAF9F5] px-3.5 py-2 text-sm font-medium focus:bg-white focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-bold uppercase text-zinc-700">
              Link Google Maps *
            </label>
            <input
              type="url"
              value={gmapsUrl}
              onChange={(e) => setGmapsUrl(e.target.value)}
              placeholder="https://maps.app.goo.gl/..."
              className="w-full rounded-xl border-2 border-zinc-900 bg-[#FAF9F5] px-3.5 py-2 text-sm font-medium focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-zinc-700">
              Kategori Harga *
            </label>
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value as PriceRange)}
              className="w-full rounded-xl border-2 border-zinc-900 bg-[#FAF9F5] px-3.5 py-2 text-sm font-semibold focus:bg-white focus:outline-none"
            >
              {(Object.keys(PRICE_RANGE_LABELS) as PriceRange[]).map((key) => (
                <option key={key} value={key}>
                  {PRICE_RANGE_LABELS[key]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-zinc-700">
              Label Harga di Kartu
            </label>
            <input
              type="text"
              value={priceDetail}
              onChange={(e) => setPriceDetail(e.target.value)}
              placeholder="Contoh: Rp 25rb - 50rb atau Gratis Masuk"
              className="w-full rounded-xl border-2 border-zinc-900 bg-[#FAF9F5] px-3.5 py-2 font-mono text-sm focus:bg-white focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-xs font-bold uppercase text-zinc-700">
              Cocok untuk Aktivitas *
            </label>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(ACTIVITY_LABELS) as PlaceActivity[]).map((act) => {
                const active = activities.includes(act);
                return (
                  <button
                    key={act}
                    type="button"
                    onClick={() => toggleActivity(act)}
                    className={`rounded-full border-2 border-zinc-900 px-4 py-1.5 text-xs font-extrabold transition-all ${
                      active
                        ? 'bg-[#BEF264] text-zinc-900 shadow-[2px_2px_0px_#18181B]'
                        : 'bg-white text-zinc-700 hover:bg-zinc-100'
                    }`}
                  >
                    {active ? '✓ ' : '+ '}
                    {ACTIVITY_LABELS[act]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* BAGIAN 2: FOTO BENTO GALLERY */}
      <section className="rounded-2xl border-2 border-zinc-900 bg-white p-6 shadow-[4px_4px_0px_#18181B]">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-extrabold text-zinc-900">2. Galeri Foto (Otomatis .webp)</h2>
            <p className="text-xs text-zinc-600">
              1 Foto Utama (kiri) + maksimal 3 Foto Pendukung (kanan) untuk tampilan Bento Gallery.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-zinc-900 bg-[#FAF9F5] px-3 py-1 font-mono text-xs font-bold">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />Auto-Kompres &lt;200KB
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Foto Utama */}
          <div>
            <label className="mb-2 block text-xs font-bold uppercase text-zinc-700">
              Foto Utama (Cover)
            </label>
            {coverImage ? (
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border-2 border-zinc-900">
                <img
                  src={coverImage}
                  alt="Cover preview"
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setCoverImage(null)}
                  className="absolute right-2 top-2 rounded-full border-2 border-zinc-900 bg-[#FDA4AF] p-1.5 shadow-[2px_2px_0px_#18181B]"
                  title="Hapus foto utama"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <label className="flex aspect-[4/3] w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-900 bg-[#FAF9F5] p-4 text-center hover:bg-zinc-100">
                {uploadingCover ? (
                  <Loader2 className="h-7 w-7 animate-spin text-zinc-900" />
                ) : (
                  <>
                    <ImagePlus className="h-7 w-7 text-zinc-700" />
                    <span className="mt-2 text-xs font-extrabold text-zinc-900">
                      Pilih Foto Utama
                    </span>
                    <span className="mt-0.5 text-[11px] text-zinc-500">JPG, PNG, atau WEBP</span>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  disabled={uploadingCover}
                  onChange={handleCoverUpload}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {/* Foto Tambahan (Maks 3) */}
          <div>
            <label className="mb-2 block text-xs font-bold uppercase text-zinc-700">
              Foto Tambahan ({galleryImages.length}/3)
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {galleryImages.map((imgUrl, idx) => (
                <div
                  key={idx}
                  className="relative aspect-square overflow-hidden rounded-xl border-2 border-zinc-900"
                >
                  <img
                    src={imgUrl}
                    alt={`Galeri ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setGalleryImages((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="absolute right-1 top-1 rounded-full border border-zinc-900 bg-[#FDA4AF] p-1"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}

              {galleryImages.length < 3 && (
                <label className="flex aspect-square cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-900 bg-[#FAF9F5] p-2 text-center hover:bg-zinc-100">
                  {uploadingGallery ? (
                    <Loader2 className="h-5 w-5 animate-spin text-zinc-900" />
                  ) : (
                    <>
                      <ImagePlus className="h-5 w-5 text-zinc-700" />
                      <span className="mt-1 text-[11px] font-bold text-zinc-900">+ Foto</span>
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    disabled={uploadingGallery}
                    onChange={handleGalleryUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* BAGIAN 3: 5 SKOR KURASI */}
      <section className="rounded-2xl border-2 border-zinc-900 bg-white p-6 shadow-[4px_4px_0px_#18181B]">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-zinc-900">3. Rincian Skor Kurasi (1.0 – 5.0)</h2>
          <span className="font-mono text-xs font-bold text-zinc-500">Mendukung Desimal</span>
        </div>

        <div className="space-y-4">
          {/* Kenyamanan */}
          <div className="grid grid-cols-1 gap-3 rounded-xl border border-zinc-300 bg-[#FAF9F5] p-3.5 sm:grid-cols-12">
            <div className="sm:col-span-3">
              <label className="mb-1 block text-xs font-extrabold text-zinc-900">
                Kenyamanan (1–5)
              </label>
              <input
                type="number"
                step="0.1"
                min="1"
                max="5"
                value={scoreComfort}
                onChange={(e) => setScoreComfort(parseFloat(e.target.value) || 0)}
                className="w-full rounded-lg border-2 border-zinc-900 bg-white px-3 py-1.5 font-mono text-sm font-bold"
              />
            </div>
            <div className="sm:col-span-9">
              <label className="mb-1 block text-xs font-bold text-zinc-700">
                Catatan Singkat Kenyamanan
              </label>
              <input
                type="text"
                value={noteComfort}
                onChange={(e) => setNoteComfort(e.target.value)}
                placeholder="Kursi kayu nyaman, stopkontak tersedia di pojok"
                className="w-full rounded-lg border-2 border-zinc-900 bg-white px-3 py-1.5 text-sm"
              />
            </div>
          </div>

          {/* Estetik */}
          <div className="grid grid-cols-1 gap-3 rounded-xl border border-zinc-300 bg-[#FAF9F5] p-3.5 sm:grid-cols-12">
            <div className="sm:col-span-3">
              <label className="mb-1 block text-xs font-extrabold text-zinc-900">
                Estetik (1–5)
              </label>
              <input
                type="number"
                step="0.1"
                min="1"
                max="5"
                value={scoreAesthetic}
                onChange={(e) => setScoreAesthetic(parseFloat(e.target.value) || 0)}
                className="w-full rounded-lg border-2 border-zinc-900 bg-white px-3 py-1.5 font-mono text-sm font-bold"
              />
            </div>
            <div className="sm:col-span-9">
              <label className="mb-1 block text-xs font-bold text-zinc-700">
                Catatan Singkat Estetik
              </label>
              <input
                type="text"
                value={noteAesthetic}
                onChange={(e) => setNoteAesthetic(e.target.value)}
                placeholder="Warm industrial, pencahayaan pagi cakep"
                className="w-full rounded-lg border-2 border-zinc-900 bg-white px-3 py-1.5 text-sm"
              />
            </div>
          </div>

          {/* Harga */}
          <div className="grid grid-cols-1 gap-3 rounded-xl border border-zinc-300 bg-[#FAF9F5] p-3.5 sm:grid-cols-12">
            <div className="sm:col-span-3">
              <label className="mb-1 block text-xs font-extrabold text-zinc-900">
                Value Harga (1–5)
              </label>
              <input
                type="number"
                step="0.1"
                min="1"
                max="5"
                value={scorePrice}
                onChange={(e) => setScorePrice(parseFloat(e.target.value) || 0)}
                className="w-full rounded-lg border-2 border-zinc-900 bg-white px-3 py-1.5 font-mono text-sm font-bold"
              />
            </div>
            <div className="flex items-center text-xs text-zinc-600 sm:col-span-9">
              Catatan harga di kartu detail otomatis mengambil dari kolom “Label Harga di Kartu” di Bagian 1.
            </div>
          </div>

          {/* Suasana */}
          <div className="grid grid-cols-1 gap-3 rounded-xl border border-zinc-300 bg-[#FAF9F5] p-3.5 sm:grid-cols-12">
            <div className="sm:col-span-3">
              <label className="mb-1 block text-xs font-extrabold text-zinc-900">
                Suasana (1–5)
              </label>
              <input
                type="number"
                step="0.1"
                min="1"
                max="5"
                value={scoreAmbiance}
                onChange={(e) => setScoreAmbiance(parseFloat(e.target.value) || 0)}
                className="w-full rounded-lg border-2 border-zinc-900 bg-white px-3 py-1.5 font-mono text-sm font-bold"
              />
            </div>
            <div className="sm:col-span-9">
              <label className="mb-1 block text-xs font-bold text-zinc-700">
                Catatan Singkat Suasana
              </label>
              <input
                type="text"
                value={noteAmbiance}
                onChange={(e) => setNoteAmbiance(e.target.value)}
                placeholder="Ramai pas jam makan siang, pagi tenang"
                className="w-full rounded-lg border-2 border-zinc-900 bg-white px-3 py-1.5 text-sm"
              />
            </div>
          </div>

          {/* Wi-Fi */}
          <div className="grid grid-cols-1 gap-3 rounded-xl border border-zinc-300 bg-[#FAF9F5] p-3.5 sm:grid-cols-12">
            <div className="sm:col-span-3">
              <div className="mb-1 flex items-center justify-between">
                <label className="text-xs font-extrabold text-zinc-900">Wi-Fi (0–5)</label>
                <button
                  type="button"
                  onClick={() => {
                    setScoreWifi(0);
                    setWifiNote('Tidak tersedia Wi-Fi (gunakan tethering pribadi)');
                  }}
                  className="text-[10px] font-bold underline text-zinc-600 hover:text-zinc-900"
                >
                  Set 0
                </button>
              </div>
              <input
                type="number"
                step="0.1"
                min="0"
                max="5"
                value={scoreWifi}
                onChange={(e) => setScoreWifi(parseFloat(e.target.value) || 0)}
                className="w-full rounded-lg border-2 border-zinc-900 bg-white px-3 py-1.5 font-mono text-sm font-bold"
              />
            </div>
            <div className="sm:col-span-9">
              <label className="mb-1 block text-xs font-bold text-zinc-700">
                Catatan Wi-Fi / Sinyal (Isi skor 0 jika taman tanpa Wi-Fi)
              </label>
              <input
                type="text"
                value={wifiNote}
                onChange={(e) => setWifiNote(e.target.value)}
                placeholder="Stabil 50 Mbps, aman buat meeting"
                className="w-full rounded-lg border-2 border-zinc-900 bg-white px-3 py-1.5 text-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* BAGIAN 4: CATATAN KURATOR & TENTANG TEMPAT INI */}
      <section className="rounded-2xl border-2 border-zinc-900 bg-white p-6 shadow-[4px_4px_0px_#18181B]">
        <h2 className="mb-4 text-lg font-extrabold text-zinc-900">
          4. Catatan Jujur Kurator & Tentang Tempat Ini
        </h2>

        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-zinc-700">
              Catatan Jujur Kurator (Kotak Kuning Highlight)
            </label>
            <textarea
              rows={3}
              value={curatorNote}
              onChange={(e) => setCuratorNote(e.target.value)}
              placeholder="Paling enak datang jam 9–11 pagi sebelum jam makan siang. Colokan paling aman ada di meja pojok kiri."
              className="w-full rounded-xl border-2 border-zinc-900 bg-[#FEF08A]/50 px-3.5 py-2.5 text-sm font-medium focus:bg-[#FEF08A]/80 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-zinc-700">
              Deskripsi Singkat (Kartu “Tentang Tempat Ini”)
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Kedai kopi legendaris di Cipete dengan suasana hangat bergaya industrial..."
              className="w-full rounded-xl border-2 border-zinc-900 bg-[#FAF9F5] px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-zinc-700">
                Menu Signature / Highlight
              </label>
              <input
                type="text"
                value={signatureInput}
                onChange={(e) => setSignatureInput(e.target.value)}
                placeholder="Es Kopi Susu Tetangga, Donat Kampung"
                className="w-full rounded-xl border-2 border-zinc-900 bg-[#FAF9F5] px-3.5 py-2 text-sm focus:bg-white focus:outline-none"
              />
              <span className="mt-1 block text-[11px] text-zinc-500">Pisahkan dengan tanda koma</span>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-zinc-700">
                Info Umum / Jam Buka
              </label>
              <input
                type="text"
                value={openingHours}
                onChange={(e) => setOpeningHours(e.target.value)}
                placeholder="Indoor ber-AC • Buka 07.00 – 21.00 WIB"
                className="w-full rounded-xl border-2 border-zinc-900 bg-[#FAF9F5] px-3.5 py-2 text-sm focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-zinc-700">
                Username Instagram
              </label>
              <input
                type="text"
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
                placeholder="tokokopituku"
                className="w-full rounded-xl border-2 border-zinc-900 bg-[#FAF9F5] px-3.5 py-2 text-sm focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TOMBOL SIMPAN */}
      <div className="flex flex-col justify-end gap-3 sm:flex-row">
        <button
          type="button"
          disabled={saving || uploadingCover || uploadingGallery}
          onClick={() => handleSave('draft')}
          className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-zinc-900 bg-white px-6 py-3 text-sm font-extrabold text-zinc-900 shadow-[4px_4px_0px_#18181B] transition-all hover:bg-zinc-100 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-50"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Simpan sebagai Draft
        </button>

        <button
          type="button"
          disabled={saving || uploadingCover || uploadingGallery}
          onClick={() => handleSave('published')}
          className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-zinc-900 bg-[#BEF264] px-6 py-3 text-sm font-extrabold text-zinc-900 shadow-[4px_4px_0px_#18181B] transition-all hover:bg-lime-300 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-50"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          Simpan & Tayangkan (Published)
        </button>
      </div>
    </div>
  );
}