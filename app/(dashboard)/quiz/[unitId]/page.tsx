import { getUser } from '@/lib/actions/auth';
import { getUnitById } from '@/lib/actions/units';
import { getQuizQuestions } from '@/lib/actions/quiz';
import { redirect } from 'next/navigation';
import { notFound } from 'next/navigation';
import QuizInterface from '@/components/quiz/quiz-interface';
import { BookOpen } from 'lucide-react';

interface QuizPageProps {
  params: Promise<{
    unitId: string;
  }>;
}

export default async function QuizPage({ params }: QuizPageProps) {
  const user = await getUser();
  if (!user) {
    redirect('/login');
  }

  const { unitId } = await params;
  const unit = await getUnitById(unitId);

  if (!unit) {
    notFound();
  }

  const questions = await getQuizQuestions(unitId, 10);

  if (questions.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="text-center max-w-md">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-xl mb-6">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Henüz Soru Yok
          </h2>
          <p className="text-gray-600">
            Bu ünite için henüz soru eklenmemiş.
          </p>
        </div>
      </div>
    );
  }

  return <QuizInterface unit={unit} questions={questions} userId={user.id} />;
}
