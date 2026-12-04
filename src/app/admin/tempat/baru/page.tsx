import { Suspense } from 'react';
import { requireAdmin } from '@/lib/auth';
import PlaceForm from '@/components/admin/PlaceForm';

async function NewPlaceContent() {
  const user = await requireAdmin();
  return <PlaceForm userId={user.id} />;
}

export default function NewPlacePage() {
  return (
    <main className="min-h-screen bg-[#FAF9F5] px-4 py-8 pb-20">
      <div className="mx-auto max-w-4xl">
        <Suspense
          fallback={
            <div className="rounded-2xl border-2 border-zinc-900 bg-white p-8 text-center font-bold shadow-[4px_4px_0px_#18181B]">
              Menyiapkan form kurasi tempat...
            </div>
          }
        >
          <NewPlaceContent />
        </Suspense>
      </div>
    </main>
  );
}