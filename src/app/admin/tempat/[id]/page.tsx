import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
import { Place } from '@/types/place';
import PlaceForm from '@/components/admin/PlaceForm';

async function EditPlaceContent({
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

  return <PlaceForm userId={user.id} initialData={place as Place} />;
}

export default function EditPlacePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="min-h-screen bg-[#FAF9F5] px-4 py-8 pb-20">
      <div className="mx-auto max-w-4xl">
        <Suspense
          fallback={
            <div className="rounded-2xl border-2 border-zinc-900 bg-white p-8 text-center font-bold shadow-[4px_4px_0px_#18181B]">
              Memuat data tempat...
            </div>
          }
        >
          <EditPlaceContent params={params} />
        </Suspense>
      </div>
    </main>
  );
}