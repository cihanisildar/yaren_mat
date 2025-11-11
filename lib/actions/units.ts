'use server';

import { createClient } from '@/lib/supabase/server';
import type { Unit, Lesson, UnitWithProgress } from '@/types';

export async function getUnits(): Promise<Unit[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('units')
      .select('*')
      .order('order_index', { ascending: true });

    if (error) {
      console.error('Error fetching units:', {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code,
      });
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Unexpected error in getUnits:', error);
    return [];
  }
}

export async function getUnitById(id: string): Promise<Unit | null> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('units')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching unit:', {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code,
      });
      return null;
    }

    return data;
  } catch (error) {
    console.error('Unexpected error in getUnitById:', error);
    return null;
  }
}

export async function getUnitLessons(unitId: string): Promise<Lesson[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('lessons')
      .select('*')
      .eq('unit_id', unitId)
      .order('order_index', { ascending: true });

    if (error) {
      console.error('Error fetching lessons:', {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code,
      });
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Unexpected error in getUnitLessons:', error);
    return [];
  }
}

export async function getUnitsWithProgress(userId: string): Promise<UnitWithProgress[]> {
  try {
    const supabase = await createClient();

    const { data: units, error: unitsError } = await supabase
      .from('units')
      .select('*')
      .order('order_index', { ascending: true });

    if (unitsError) {
      // PGRST205 means table doesn't exist - user needs to run database schema
      if (unitsError.code === 'PGRST205') {
        console.error(
          '❌ Database tables not found!\n' +
          'Please run the database schema SQL file in Supabase:\n' +
          '1. Go to Supabase Dashboard > SQL Editor\n' +
          '2. Copy contents of docs/database-schema.sql\n' +
          '3. Paste and run it\n' +
          '4. See DATABASE_SETUP.md for detailed instructions'
        );
      } else {
        console.error('Error fetching units:', {
          message: unitsError.message,
          details: unitsError.details,
          hint: unitsError.hint,
          code: unitsError.code,
        });
      }
      return [];
    }

    if (!units || units.length === 0) {
      console.warn('No units found in database');
      return [];
    }

    const { data: progress, error: progressError } = await supabase
      .from('user_progress')
      .select('unit_id, completed, score')
      .eq('user_id', userId);

    if (progressError) {
      console.error('Error fetching progress:', {
        message: progressError.message,
        details: progressError.details,
        hint: progressError.hint,
        code: progressError.code,
      });
      // Return units without progress if progress fetch fails
      return (units || []).map((unit) => ({
        ...unit,
        progress: 0,
      }));
    }

    return (units || []).map((unit) => {
      const unitProgress = progress?.filter((p) => p.unit_id === unit.id) || [];
      const completedLessons = unitProgress.filter((p) => p.completed).length;
      const totalScore = unitProgress.reduce((acc, p) => acc + p.score, 0);

      return {
        ...unit,
        progress: unitProgress.length > 0 ? (completedLessons / unitProgress.length) * 100 : 0,
      };
    });
  } catch (error) {
    console.error('Unexpected error in getUnitsWithProgress:', error);
    return [];
  }
}
