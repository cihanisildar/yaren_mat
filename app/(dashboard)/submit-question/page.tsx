import { getUser } from '@/lib/actions/auth';
import { getUnits } from '@/lib/actions/units';
import { getUserSubmittedQuestions } from '@/lib/actions/questions';
import { redirect } from 'next/navigation';
import QuestionSubmitForm from '@/components/questions/question-submit-form';

export default async function SubmitQuestionPage() {
  const user = await getUser();
  if (!user) {
    redirect('/login');
  }

  const units = await getUnits();
  const submittedQuestions = await getUserSubmittedQuestions(user.id);

  return <QuestionSubmitForm units={units} submittedQuestions={submittedQuestions} userId={user.id} />;
}
