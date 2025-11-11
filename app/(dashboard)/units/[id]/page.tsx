import { getUnitById, getUnitLessons } from '@/lib/actions/units';
import { getUser } from '@/lib/actions/auth';
import { redirect } from 'next/navigation';
import { notFound } from 'next/navigation';
import UnitDetail from '@/components/units/unit-detail';

interface UnitPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function UnitPage({ params }: UnitPageProps) {
  const user = await getUser();
  if (!user) {
    redirect('/login');
  }

  const { id } = await params;
  const unit = await getUnitById(id);

  if (!unit) {
    notFound();
  }

  const lessons = await getUnitLessons(id);

  return <UnitDetail unit={unit} lessons={lessons} />;
}
