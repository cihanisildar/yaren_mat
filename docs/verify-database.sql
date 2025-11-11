-- Verify Database Tables Exist
-- Run this in Supabase SQL Editor to check if all tables are created

-- Check if quiz_attempts table exists
SELECT 
  CASE 
    WHEN EXISTS (
      SELECT FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name = 'quiz_attempts'
    ) 
    THEN '✅ quiz_attempts table exists'
    ELSE '❌ quiz_attempts table MISSING - Run database-schema.sql'
  END AS quiz_attempts_status;

-- Check if profiles table exists
SELECT 
  CASE 
    WHEN EXISTS (
      SELECT FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name = 'profiles'
    ) 
    THEN '✅ profiles table exists'
    ELSE '❌ profiles table MISSING - Run database-schema.sql'
  END AS profiles_status;

-- Check if units table exists
SELECT 
  CASE 
    WHEN EXISTS (
      SELECT FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name = 'units'
    ) 
    THEN '✅ units table exists'
    ELSE '❌ units table MISSING - Run database-schema.sql'
  END AS units_status;

-- Check if questions table exists
SELECT 
  CASE 
    WHEN EXISTS (
      SELECT FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name = 'questions'
    ) 
    THEN '✅ questions table exists'
    ELSE '❌ questions table MISSING - Run database-schema.sql'
  END AS questions_status;

-- Check if user_progress table exists
SELECT 
  CASE 
    WHEN EXISTS (
      SELECT FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name = 'user_progress'
    ) 
    THEN '✅ user_progress table exists'
    ELSE '❌ user_progress table MISSING - Run database-schema.sql'
  END AS user_progress_status;

-- Count existing quiz attempts
SELECT 
  COUNT(*) as total_quiz_attempts,
  COUNT(DISTINCT user_id) as unique_users,
  COUNT(DISTINCT unit_id) as unique_units
FROM public.quiz_attempts;

