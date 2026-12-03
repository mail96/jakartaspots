import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
import { Place } from '@/types/place';
import PlaceForm from '@/components/admin/PlaceForm';

export default async function EditPlacePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await requireAdmin();
  const { id } = await params;

  const supabase = await createClient();
  const { data: place } = await supabase
    .from('places')
    .select('*')
    .eq('id', id)
    .single();

  if (!place) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#FAF9F5] px-4 py-8 pb-20">
      <div className="mx-auto max-w-4xl">
        <PlaceForm userId={user.id} initialData={place as Place} />
      </div>
    </main>
  );
}