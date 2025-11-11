'use client';

import { Clock, CheckCircle2, XCircle, Trophy, Calendar } from 'lucide-react';
import type { QuizAttempt, Unit } from '@/types';
import Link from 'next/link';

interface QuizHistoryViewProps {
  quizAttempts: QuizAttempt[];
  units: Unit[];
}

export default function QuizHistoryView({ quizAttempts, units }: QuizHistoryViewProps) {
  const getUnitTitle = (unitId: string) => {
    const unit = units.find(u => u.id === unitId);
    return unit?.title || 'Bilinmeyen Ünite';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const getPercentage = (correct: number, total: number) => {
    return Math.round((correct / total) * 100);
  };

  const getScoreColor = (percentage: number) => {
    if (percentage >= 80) return 'text-green-600 bg-green-50 border-green-200';
    if (percentage >= 60) return 'text-blue-600 bg-blue-50 border-blue-200';
    if (percentage >= 40) return 'text-orange-600 bg-orange-50 border-orange-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  if (quizAttempts.length === 0) {
    return (
      <div className="space-y-8">
        {/* Header */}
        <div className="border-b border-gray-200 pb-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Test Geçmişi</h1>
              <p className="text-lg text-gray-600 mt-1">Geçmiş test sonuçlarını görüntüle</p>
            </div>
          </div>
        </div>

        {/* Empty State */}
        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="text-center max-w-md">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-xl mb-6">
              <Clock className="w-8 h-8 text-gray-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Henüz Test Yok
            </h2>
            <p className="text-gray-600 mb-6">
              Henüz hiç test tamamlamamışsın. Bir teste başlamak için ünitelere göz at!
            </p>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Ünitelere Git
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-gray-200 pb-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
            <Clock className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Test Geçmişi</h1>
            <p className="text-lg text-gray-600 mt-1">
              {quizAttempts.length} test tamamlandı
            </p>
          </div>
        </div>
      </div>

      {/* Quiz Attempts List */}
      <div className="space-y-4">
        {quizAttempts.map((attempt) => {
          const percentage = getPercentage(attempt.correct_answers, attempt.questions_answered);
          const scoreColor = getScoreColor(percentage);

          return (
            <div
              key={attempt.id}
              className="bg-white border border-gray-200 rounded-lg p-6 hover:border-blue-600 hover:shadow-md transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                {/* Left: Unit Info */}
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {getUnitTitle(attempt.unit_id)}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(attempt.created_at)}</span>
                    </div>
                  </div>
                </div>

                {/* Right: Score Info */}
                <div className="flex items-center gap-6">
                  {/* Score Details */}
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <div className="flex items-center gap-2 mb-1">
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                        <span className="text-lg font-semibold text-gray-900">
                          {attempt.correct_answers}/{attempt.questions_answered}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600">Doğru Cevap</p>
                    </div>

                    <div className="text-center">
                      <div className="flex items-center gap-2 mb-1">
                        <Trophy className="w-5 h-5 text-blue-600" />
                        <span className="text-lg font-semibold text-gray-900">
                          {attempt.total_score}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600">Puan</p>
                    </div>
                  </div>

                  {/* Percentage Badge */}
                  <div
                    className={`px-4 py-2 rounded-lg border-2 ${scoreColor} min-w-[80px] text-center`}
                  >
                    <p className="text-2xl font-bold">{percentage}%</p>
                    <p className="text-xs mt-1">Başarı</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

