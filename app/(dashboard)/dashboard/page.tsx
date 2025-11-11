import { getUser } from '@/lib/actions/auth';
import { getUnitsWithProgress } from '@/lib/actions/units';
import { redirect } from 'next/navigation';
import UnitGrid from '@/components/dashboard/unit-grid';
import WelcomeHero from '@/components/dashboard/welcome-hero';

export default async function DashboardPage() {
  const user = await getUser();

  if (!user) {
    redirect('/login');
  }

  const units = await getUnitsWithProgress(user.id);

  return (
    <div className="space-y-8">
      <WelcomeHero />
      <UnitGrid units={units} />
    </div>
  );
}
