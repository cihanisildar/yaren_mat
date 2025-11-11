# Database Setup Guide

## Quick Fix for "Could not find the table 'public.units'" Error

This error means your database tables haven't been created yet. Follow these steps:

### Step 1: Open Supabase SQL Editor

1. Go to your [Supabase Dashboard](https://app.supabase.com)
2. Select your project
3. Click on **"SQL Editor"** in the left sidebar
4. Click **"New Query"**

### Step 2: Create Database Tables

1. Open the file `docs/database-schema.sql` in your project
2. Copy **ALL** the contents of that file
3. Paste it into the Supabase SQL Editor
4. Click **"Run"** (or press `Ctrl+Enter` / `Cmd+Enter`)

You should see a success message like "Success. No rows returned"

### Step 3: Add Sample Data (Optional but Recommended)

1. Still in the SQL Editor, click **"New Query"** again
2. Open the file `docs/sample-data.sql` in your project
3. Copy **ALL** the contents of that file
4. Paste it into the Supabase SQL Editor
5. Click **"Run"**

This will add sample units, lessons, and questions so you can test the application.

### Step 4: Verify Tables Were Created

Run this query in the SQL Editor to verify:

```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;
```

You should see these tables:
- profiles
- units
- lessons
- questions
- user_progress
- quiz_attempts
- submitted_questions

### Step 5: Refresh Your Application

1. Go back to your application
2. Refresh the page (or restart your dev server if needed)
3. The error should be gone!

## Troubleshooting

### If you get permission errors:
- Make sure you're logged into Supabase with the correct account
- Ensure you have the right project selected

### If tables still don't appear:
- Check the SQL Editor for any error messages
- Make sure you copied the ENTIRE `database-schema.sql` file
- Try running the queries one section at a time

### If you need to start over:
You can drop all tables (⚠️ This will delete all data):

```sql
DROP TABLE IF EXISTS public.submitted_questions CASCADE;
DROP TABLE IF EXISTS public.quiz_attempts CASCADE;
DROP TABLE IF EXISTS public.user_progress CASCADE;
DROP TABLE IF EXISTS public.questions CASCADE;
DROP TABLE IF EXISTS public.lessons CASCADE;
DROP TABLE IF EXISTS public.units CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;
```

Then run `database-schema.sql` again.

