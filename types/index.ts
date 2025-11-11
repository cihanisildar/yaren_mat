import { Database } from './database.types';

export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row'];
export type Inserts<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Insert'];
export type Updates<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Update'];

// Application Types
export type Profile = Tables<'profiles'>;
export type Unit = Tables<'units'>;
export type Lesson = Tables<'lessons'>;
export type Question = Tables<'questions'>;
export type UserProgress = Tables<'user_progress'>;
export type QuizAttempt = Tables<'quiz_attempts'>;
export type SubmittedQuestion = Tables<'submitted_questions'>;

// Extended Types with Relations
export interface UnitWithProgress extends Unit {
  progress?: number;
  lessons?: Lesson[];
}

export interface LessonWithProgress extends Lesson {
  completed?: boolean;
  score?: number;
}

export interface QuestionWithAnswer extends Question {
  userAnswer?: string;
  isCorrect?: boolean;
}

export interface LeaderboardEntry {
  id: string;
  username: string;
  full_name: string;
  avatar_url: string | null;
  total_score: number;
  rank: number;
}

export interface QuizResult {
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  percentage: number;
}

// Form Types
export interface LoginForm {
  email: string;
  password: string;
}

export interface SignupForm {
  email: string;
  password: string;
  username: string;
  full_name: string;
}

export interface SubmitQuestionForm {
  unit_id: string | null;
  question_text: string;
  notes: string | null;
}

// Question Types
export type QuestionType = 'multiple_choice' | 'true_false' | 'fill_blank';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type SubmissionStatus = 'pending' | 'reviewed' | 'approved';
