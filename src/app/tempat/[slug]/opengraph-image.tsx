import { ImageResponse } from 'next/og';
import sharp from 'sharp';
import { createClient } from '@/lib/supabase/server';
import {
  AREA_LABELS,
  calculateAverageScore,
  type Place,
} from '@/types/place';

export const alt = 'JKT.SPOT - Rekomendasi tempat terkurasi di Jakarta';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

type ImageProps = {
  params: Promise<{ slug: string }>;
};

export default async function OpenGraphImage({ params }: ImageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: place } = await supabase
    .from('places')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle();

  if (!place) {
    return new ImageResponse(
      (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#FDE047',
            color: '#18181B',
            fontSize: 64,
            fontWeight: 800,
          }}
        >
          JKT.SPOT
        </div>
      ),
      { ...size }
    );
  }

  const item = place as Place;
  const avgScore = calculateAverageScore(item);
  const areaLabel = AREA_LABELS[item.area]?.full ?? 'Jakarta';

  let coverImage: string | null = item.cover_image;
  if (coverImage) {
    try {
      const response = await fetch(coverImage);
      if (!response.ok) {
        coverImage = null;
      } else {
        const mime =
          response.headers.get('content-type')?.toLowerCase() || 'image/jpeg';
        if (mime.startsWith('image/')) {
          const source = Buffer.from(await response.arrayBuffer());
          const png = await sharp(source)
            .resize(1200, 630, { fit: 'cover' })
            .png()
            .toBuffer();
          coverImage = `data:image/png;base64,${png.toString('base64')}`;
        }
      }
    } catch {
      coverImage = null;
    }
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          overflow: 'hidden',
          background: '#18181B',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        {coverImage && (
          <img
            src={coverImage}
            width={1200}
            height={630}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        )}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, rgba(24,24,27,0.94) 0%, rgba(24,24,27,0.72) 52%, rgba(24,24,27,0.12) 100%)',
          }}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 1,
            width: '68%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: 64,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div
              style={{
                display: 'flex',
                border: '3px solid #18181B',
                borderRadius: 999,
                background: '#FDE047',
                color: '#18181B',
                padding: '12px 22px',
                fontSize: 25,
                fontWeight: 800,
              }}
            >
              {areaLabel}
            </div>
            <div
              style={{
                display: 'flex',
                border: '3px solid #18181B',
                borderRadius: 999,
                background: '#BEF264',
                color: '#18181B',
                padding: '12px 22px',
                fontSize: 25,
                fontWeight: 800,
              }}
            >
              Skor {avgScore}/5.0
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div
              style={{
                display: 'flex',
                fontSize: 66,
                lineHeight: 1.02,
                fontWeight: 900,
                letterSpacing: -2,
              }}
            >
              {item.name}
            </div>
            <div
              style={{
                display: 'flex',
                fontSize: 26,
                fontWeight: 700,
                color: '#FEF08A',
              }}
            >
              JKT.SPOT - Kurasi Jujur Jakarta
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
