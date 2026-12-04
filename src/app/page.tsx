import { Suspense } from 'react';
import { createClient } from '@/lib/supabase/server';
import { Place } from '@/types/place';
import Navbar from '@/components/public/Navbar';
import PublicCatalog from '@/components/public/PublicCatalog';
import Footer from '@/components/public/Footer';

async function HomeCatalogLoader() {
  const supabase = await createClient();

  const { data: places } = await supabase
    .from('places')
    .select('*')
    .eq('status', 'published')
    .order('created_at', { ascending: false });

  return <PublicCatalog initialPlaces={(places as Place[]) || []} />;
}

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F5]">
      <Navbar />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
              <div className="rounded-2xl border-2 border-zinc-900 bg-white p-10 text-center font-bold shadow-[4px_4px_0px_#18181B]">
                Memuat rekomendasi tempat di Jakarta...
              </div>
            </div>
          }
        >
          <HomeCatalogLoader />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}