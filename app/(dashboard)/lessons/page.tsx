import { getUser } from '@/lib/actions/auth';
import { getUnitsWithProgress } from '@/lib/actions/units';
import { redirect } from 'next/navigation';
import LessonsOverview from '@/components/lessons/lessons-overview';

export default async function LessonsPage() {
  const user = await getUser();
  if (!user) {
    redirect('/login');
  }

  const units = await getUnitsWithProgress(user.id);

  return <LessonsOverview units={units} />;
}
