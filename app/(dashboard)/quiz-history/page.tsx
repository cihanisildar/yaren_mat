import { getUser } from '@/lib/actions/auth';
import { getUserQuizAttempts } from '@/lib/actions/quiz';
import { getUnits } from '@/lib/actions/units';
import { redirect } from 'next/navigation';
import QuizHistoryView from '@/components/quiz/quiz-history-view';

export default async function QuizHistoryPage() {
  const user = await getUser();
  if (!user) {
    redirect('/login');
  }

  const quizAttempts = await getUserQuizAttempts(user.id);
  const units = await getUnits();

  return <QuizHistoryView quizAttempts={quizAttempts} units={units} />;
}

