import { getUser } from '@/lib/actions/auth';
import { getLeaderboard, getUserRank } from '@/lib/actions/leaderboard';
import { redirect } from 'next/navigation';
import LeaderboardView from '@/components/leaderboard/leaderboard-view';

export default async function LeaderboardPage() {
  const user = await getUser();
  if (!user) {
    redirect('/login');
  }

  const leaderboard = await getLeaderboard(50);
  const userRank = await getUserRank(user.id);

  return <LeaderboardView leaderboard={leaderboard} userId={user.id} userRank={userRank} />;
}
