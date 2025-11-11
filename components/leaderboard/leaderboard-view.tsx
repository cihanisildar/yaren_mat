'use client';

import { Trophy, Medal, Award, Crown } from 'lucide-react';
import type { LeaderboardEntry } from '@/types';

interface LeaderboardViewProps {
  leaderboard: LeaderboardEntry[];
  userId: string;
  userRank: number;
}

export default function LeaderboardView({ leaderboard, userId, userRank }: LeaderboardViewProps) {
  const getRankDisplay = (rank: number) => {
    if (rank === 1) return { icon: Crown, color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-200' };
    if (rank === 2) return { icon: Medal, color: 'text-gray-500', bg: 'bg-gray-50', border: 'border-gray-200' };
    if (rank === 3) return { icon: Award, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200' };
    return null;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-gray-200 pb-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Lider Tablosu</h1>
            <p className="text-lg text-gray-600 mt-1">En başarılı öğrenciler</p>
          </div>
        </div>

        {userRank > 0 && (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 inline-block">
            <p className="text-sm text-gray-600 mb-1">Senin Sıralaman</p>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-gray-900">#{userRank}</span>
              <span className="text-sm text-gray-600">
                {leaderboard.find(e => e.id === userId)?.total_score || 0} puan
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Top 3 Podium */}
      {leaderboard.length >= 3 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* 2nd Place */}
          <div className={`bg-white border-2 rounded-lg p-6 text-center ${leaderboard[1]?.id === userId ? 'border-blue-600 ring-2 ring-blue-100' : 'border-gray-200'}`}>
            <div className="mb-4">
              <Medal className="w-10 h-10 text-gray-500 mx-auto" />
            </div>
            <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-3 flex items-center justify-center text-gray-700 font-bold text-xl">
              {leaderboard[1]?.username.charAt(0).toUpperCase()}
            </div>
            <h3 className="font-bold text-gray-900 truncate mb-1">{leaderboard[1]?.username}</h3>
            <p className="text-sm text-gray-600 mb-3">{leaderboard[1]?.full_name}</p>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full">
              <span className="text-sm font-semibold text-gray-700">2.</span>
              <span className="text-sm font-bold text-gray-900">{leaderboard[1]?.total_score} puan</span>
            </div>
          </div>

          {/* 1st Place */}
          <div className={`bg-white border-2 rounded-lg p-6 text-center ${leaderboard[0]?.id === userId ? 'border-blue-600 ring-2 ring-blue-100' : 'border-yellow-300'}`}>
            <div className="mb-4">
              <Crown className="w-12 h-12 text-yellow-600 mx-auto" />
            </div>
            <div className="w-20 h-20 bg-yellow-100 rounded-full mx-auto mb-3 flex items-center justify-center text-yellow-700 font-bold text-2xl">
              {leaderboard[0]?.username.charAt(0).toUpperCase()}
            </div>
            <h3 className="font-bold text-gray-900 truncate mb-1 text-lg">{leaderboard[0]?.username}</h3>
            <p className="text-sm text-gray-600 mb-3">{leaderboard[0]?.full_name}</p>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-100 rounded-full">
              <span className="text-sm font-semibold text-yellow-700">1.</span>
              <span className="text-sm font-bold text-gray-900">{leaderboard[0]?.total_score} puan</span>
            </div>
          </div>

          {/* 3rd Place */}
          <div className={`bg-white border-2 rounded-lg p-6 text-center ${leaderboard[2]?.id === userId ? 'border-blue-600 ring-2 ring-blue-100' : 'border-gray-200'}`}>
            <div className="mb-4">
              <Award className="w-10 h-10 text-orange-600 mx-auto" />
            </div>
            <div className="w-16 h-16 bg-orange-100 rounded-full mx-auto mb-3 flex items-center justify-center text-orange-700 font-bold text-xl">
              {leaderboard[2]?.username.charAt(0).toUpperCase()}
            </div>
            <h3 className="font-bold text-gray-900 truncate mb-1">{leaderboard[2]?.username}</h3>
            <p className="text-sm text-gray-600 mb-3">{leaderboard[2]?.full_name}</p>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-100 rounded-full">
              <span className="text-sm font-semibold text-orange-700">3.</span>
              <span className="text-sm font-bold text-gray-900">{leaderboard[2]?.total_score} puan</span>
            </div>
          </div>
        </div>
      )}

      {/* Full Leaderboard */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Tüm Sıralama</h2>
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="divide-y divide-gray-200">
            {leaderboard.map((entry) => {
              const isUser = entry.id === userId;
              const rankInfo = getRankDisplay(entry.rank);
              const RankIcon = rankInfo?.icon;

              return (
                <div
                  key={entry.id}
                  className={`flex items-center gap-4 p-4 transition-colors ${
                    isUser
                      ? 'bg-blue-50 border-l-4 border-l-blue-600'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex-shrink-0 w-12 flex items-center justify-center">
                    {RankIcon ? (
                      <RankIcon className={`w-6 h-6 ${rankInfo.color}`} />
                    ) : (
                      <span className="text-lg font-bold text-gray-600">#{entry.rank}</span>
                    )}
                  </div>

                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 ${
                    entry.rank === 1 ? 'bg-yellow-100 text-yellow-700' :
                    entry.rank === 2 ? 'bg-gray-200 text-gray-700' :
                    entry.rank === 3 ? 'bg-orange-100 text-orange-700' :
                    'bg-gray-200 text-gray-700'
                  }`}>
                    {entry.username.charAt(0).toUpperCase()}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className={`font-semibold truncate ${isUser ? 'text-blue-900' : 'text-gray-900'}`}>
                      {entry.username}
                    </p>
                    <p className="text-sm text-gray-600 truncate">{entry.full_name}</p>
                  </div>

                  <div className="flex-shrink-0 text-right">
                    <p className={`text-xl font-bold ${isUser ? 'text-blue-600' : 'text-gray-900'}`}>
                      {entry.total_score}
                    </p>
                    <p className="text-xs text-gray-500">puan</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
