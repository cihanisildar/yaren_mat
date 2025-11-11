-- Fix Missing Profiles
-- This script creates profiles for users that exist in auth.users but don't have a profile
-- Run this in Supabase SQL Editor if you get foreign key constraint errors

-- Insert missing profiles for existing users
INSERT INTO public.profiles (id, username, full_name, avatar_url, total_score)
SELECT 
  u.id,
  COALESCE(
    u.raw_user_meta_data->>'username',
    split_part(u.email, '@', 1)
  ) as username,
  COALESCE(
    u.raw_user_meta_data->>'full_name',
    split_part(u.email, '@', 1)
  ) as full_name,
  u.raw_user_meta_data->>'avatar_url' as avatar_url,
  0 as total_score
FROM auth.users u
LEFT JOIN public.profiles p ON u.id = p.id
WHERE p.id IS NULL
ON CONFLICT (id) DO NOTHING;

-- Verify the fix
SELECT 
  COUNT(*) as total_auth_users,
  (SELECT COUNT(*) FROM public.profiles) as total_profiles,
  COUNT(*) - (SELECT COUNT(*) FROM public.profiles) as missing_profiles
FROM auth.users;

-- Show users without profiles (should be 0 after running the fix)
SELECT 
  u.id,
  u.email,
  u.created_at
FROM auth.users u
LEFT JOIN public.profiles p ON u.id = p.id
WHERE p.id IS NULL;

