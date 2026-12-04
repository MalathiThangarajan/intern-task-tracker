-- 1. Grant table & sequence permissions to logged-in users
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON TABLE public.tasks TO authenticated;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO authenticated;

-- 2. Ensure Row Level Security (RLS) is enabled
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;

-- 3. Auto-fill user_id with the logged-in user's ID on insert
ALTER TABLE public.tasks ALTER COLUMN user_id SET DEFAULT auth.uid();

-- 4. Clean up any existing policies before recreating
DROP POLICY IF EXISTS "Allow all access for initial development" ON public.tasks;
DROP POLICY IF EXISTS "Users can view their own tasks" ON public.tasks;
DROP POLICY IF EXISTS "Users can insert their own tasks" ON public.tasks;
DROP POLICY IF EXISTS "Users can update their own tasks" ON public.tasks;
DROP POLICY IF EXISTS "Users can delete their own tasks" ON public.tasks;

-- 5. Recreate user-specific CRUD policies
CREATE POLICY "Users can view their own tasks"
ON public.tasks FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own tasks"
ON public.tasks FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own tasks"
ON public.tasks FOR UPDATE
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own tasks"
ON public.tasks FOR DELETE
USING (auth.uid() = user_id);
