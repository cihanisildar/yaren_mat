'use server';

import { createClient } from '@/lib/supabase/server';
import type { LeaderboardEntry } from '@/types';

export async function getLeaderboard(limit = 10): Promise<LeaderboardEntry[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('profiles')
    .select('id, username, full_name, avatar_url, total_score')
    .order('total_score', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching leaderboard:', error);
    return [];
  }

  return (data || []).map((profile, index) => ({
    ...profile,
    rank: index + 1,
  }));
}

export async function getUserRank(userId: string): Promise<number> {
  const supabase = await createClient();

  const { data: user, error: userError } = await supabase
    .from('profiles')
    .select('total_score')
    .eq('id', userId)
    .single();

  if (userError || !user) {
    return 0;
  }

  const { count, error } = await supabase
    .from('profiles')
    .select('*', { count: 'exact', head: true })
    .gt('total_score', user.total_score);

  if (error) {
    console.error('Error calculating user rank:', error);
    return 0;
  }

  return (count || 0) + 1;
}
