'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export async function submitQuestion(
  userId: string,
  unitId: string | null,
  questionText: string,
  notes: string | null
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient();

  const { error } = await supabase.from('submitted_questions').insert({
    user_id: userId,
    unit_id: unitId,
    question_text: questionText,
    notes,
    status: 'pending',
  });

  if (error) {
    console.error('Error submitting question:', error);
    return { success: false, error: error.message };
  }

  revalidatePath('/submit-question');
  return { success: true };
}

export async function getUserSubmittedQuestions(userId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('submitted_questions')
    .select('*, units(title)')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching submitted questions:', error);
    return [];
  }

  return data || [];
}
