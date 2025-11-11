'use server';

import { createClient } from '@/lib/supabase/server';
import type { Question, QuizAttempt } from '@/types';

export async function getQuizQuestions(unitId: string, limit = 10): Promise<Question[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('questions')
    .select('*')
    .eq('unit_id', unitId)
    .limit(limit);

  if (error) {
    console.error('Error fetching quiz questions:', error);
    return [];
  }

  // Shuffle questions
  return (data || []).sort(() => Math.random() - 0.5);
}

export async function saveQuizAttempt(
  userId: string,
  unitId: string,
  questionsAnswered: number,
  correctAnswers: number,
  totalScore: number
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient();

  // Check if user profile exists, create if missing
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('id')
    .eq('id', userId)
    .single();

  if (profileError && profileError.code === 'PGRST116') {
    // Profile doesn't exist, try to create it
    const { data: authUser } = await supabase.auth.getUser();
    if (authUser?.user) {
      const { error: insertError } = await supabase.from('profiles').insert({
        id: userId,
        username: authUser.user.email?.split('@')[0] || `user_${userId.slice(0, 8)}`,
        full_name: authUser.user.user_metadata?.full_name || authUser.user.email?.split('@')[0] || 'User',
        avatar_url: authUser.user.user_metadata?.avatar_url || null,
        total_score: 0,
      });

      if (insertError) {
        console.error('Error creating profile:', insertError);
        return {
          success: false,
          error: 'Kullanıcı profili oluşturulamadı. Lütfen docs/fix-missing-profiles.sql dosyasını çalıştırın.',
        };
      }
    } else {
      return {
        success: false,
        error: 'Kullanıcı profili bulunamadı. Lütfen docs/fix-missing-profiles.sql dosyasını çalıştırın.',
      };
    }
  } else if (profileError) {
    console.error('Error checking profile:', profileError);
    return {
      success: false,
      error: 'Kullanıcı profili kontrol edilemedi. Lütfen docs/fix-missing-profiles.sql dosyasını çalıştırın.',
    };
  }

  const { error } = await supabase.from('quiz_attempts').insert({
    user_id: userId,
    unit_id: unitId,
    questions_answered: questionsAnswered,
    correct_answers: correctAnswers,
    total_score: totalScore,
  });

  if (error) {
    console.error('Error saving quiz attempt:', {
      message: error.message,
      details: error.details,
      hint: error.hint,
      code: error.code,
    });
    
    // Provide user-friendly error message
    let errorMessage = error.message;
    if (error.code === 'PGRST205' || error.message.includes('does not exist')) {
      errorMessage = 'quiz_attempts tablosu bulunamadı. Lütfen database-schema.sql dosyasını çalıştırın.';
    } else if (error.code === '42501' || error.message.includes('permission denied')) {
      errorMessage = 'İzin hatası. RLS politikalarını kontrol edin.';
    } else if (error.code === '23503' || error.message.includes('foreign key constraint')) {
      errorMessage = 'Kullanıcı profili bulunamadı. Lütfen docs/fix-missing-profiles.sql dosyasını çalıştırın.';
    }
    
    return { success: false, error: errorMessage };
  }

  return { success: true };
}

export async function updateUserProgress(
  userId: string,
  unitId: string,
  score: number,
  completed: boolean
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient();

  const { error } = await supabase.from('user_progress').upsert({
    user_id: userId,
    unit_id: unitId,
    score,
    completed,
    lesson_id: null,
  }, {
    onConflict: 'user_id,unit_id,lesson_id',
  });

  if (error) {
    console.error('Error updating user progress:', error);
    return { success: false, error: error.message };
  }

  return { success: true };
}

export async function getUserQuizAttempts(userId: string, unitId?: string): Promise<QuizAttempt[]> {
  const supabase = await createClient();

  let query = supabase
    .from('quiz_attempts')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (unitId) {
    query = query.eq('unit_id', unitId);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching quiz attempts:', {
      message: error.message,
      details: error.details,
      hint: error.hint,
      code: error.code,
    });
    
    // If table doesn't exist, return empty array (don't crash the page)
    if (error.code === 'PGRST205' || error.message.includes('does not exist')) {
      console.warn('quiz_attempts table does not exist. Please run database-schema.sql');
      return [];
    }
    
    return [];
  }

  return data || [];
}
