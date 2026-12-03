import { requireAdmin } from '@/lib/auth';
import PlaceForm from '@/components/admin/PlaceForm';

export default async function NewPlacePage() {
  const user = await requireAdmin();

  return (
    <main className="min-h-screen bg-[#FAF9F5] px-4 py-8 pb-20">
      <div className="mx-auto max-w-4xl">
        <PlaceForm userId={user.id} />
      </div>
    </main>
  );
}