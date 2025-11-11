export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          username: string;
          full_name: string;
          avatar_url: string | null;
          total_score: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          username: string;
          full_name: string;
          avatar_url?: string | null;
          total_score?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          username?: string;
          full_name?: string;
          avatar_url?: string | null;
          total_score?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      units: {
        Row: {
          id: string;
          unit_number: number;
          title: string;
          description: string;
          icon: string;
          color: string;
          order_index: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          unit_number: number;
          title: string;
          description: string;
          icon: string;
          color: string;
          order_index: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          unit_number?: number;
          title?: string;
          description?: string;
          icon?: string;
          color?: string;
          order_index?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      lessons: {
        Row: {
          id: string;
          unit_id: string;
          title: string;
          content: string;
          order_index: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          unit_id: string;
          title: string;
          content: string;
          order_index: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          unit_id?: string;
          title?: string;
          content?: string;
          order_index?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      questions: {
        Row: {
          id: string;
          unit_id: string;
          lesson_id: string | null;
          question_type: 'multiple_choice' | 'true_false' | 'fill_blank';
          question_text: string;
          options: string[] | null;
          correct_answer: string;
          explanation: string | null;
          difficulty: 'easy' | 'medium' | 'hard';
          points: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          unit_id: string;
          lesson_id?: string | null;
          question_type: 'multiple_choice' | 'true_false' | 'fill_blank';
          question_text: string;
          options?: string[] | null;
          correct_answer: string;
          explanation?: string | null;
          difficulty?: 'easy' | 'medium' | 'hard';
          points?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          unit_id?: string;
          lesson_id?: string | null;
          question_type?: 'multiple_choice' | 'true_false' | 'fill_blank';
          question_text?: string;
          options?: string[] | null;
          correct_answer?: string;
          explanation?: string | null;
          difficulty?: 'easy' | 'medium' | 'hard';
          points?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      user_progress: {
        Row: {
          id: string;
          user_id: string;
          unit_id: string;
          lesson_id: string | null;
          completed: boolean;
          score: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          unit_id: string;
          lesson_id?: string | null;
          completed?: boolean;
          score?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          unit_id?: string;
          lesson_id?: string | null;
          completed?: boolean;
          score?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      quiz_attempts: {
        Row: {
          id: string;
          user_id: string;
          unit_id: string;
          questions_answered: number;
          correct_answers: number;
          total_score: number;
          completed_at: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          unit_id: string;
          questions_answered: number;
          correct_answers: number;
          total_score: number;
          completed_at?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          unit_id?: string;
          questions_answered?: number;
          correct_answers?: number;
          total_score?: number;
          completed_at?: string;
          created_at?: string;
        };
      };
      submitted_questions: {
        Row: {
          id: string;
          user_id: string;
          unit_id: string | null;
          question_text: string;
          notes: string | null;
          status: 'pending' | 'reviewed' | 'approved';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          unit_id?: string | null;
          question_text: string;
          notes?: string | null;
          status?: 'pending' | 'reviewed' | 'approved';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          unit_id?: string | null;
          question_text?: string;
          notes?: string | null;
          status?: 'pending' | 'reviewed' | 'approved';
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
}
