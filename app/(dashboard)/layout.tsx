import { redirect } from 'next/navigation';
import { getUser, getProfile } from '@/lib/actions/auth';
import Navbar from '@/components/layout/navbar';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUser();

  if (!user) {
    redirect('/login');
  }

  const profile = await getProfile(user.id);

  return (
    <div className="min-h-screen bg-white">
      <Navbar profile={profile} />
      <main className="container mx-auto px-6 py-8 max-w-7xl">
        {children}
      </main>
    </div>
  );
}
