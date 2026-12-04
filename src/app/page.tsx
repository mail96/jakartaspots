import { createClient } from '@/lib/supabase/server';
import { Place } from '@/types/place';
import Navbar from '@/components/public/Navbar';
import PublicCatalog from '@/components/public/PublicCatalog';
import Footer from '@/components/public/Footer';

export default async function HomePage() {
  const supabase = await createClient();

  const { data: places } = await supabase
    .from('places')
    .select('*')
    .eq('status', 'published')
    .order('created_at', { ascending: false });

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F5]">
      <Navbar />
      <main className="flex-1">
        <PublicCatalog initialPlaces={(places as Place[]) || []} />
      </main>
      <Footer />
    </div>
  );
}