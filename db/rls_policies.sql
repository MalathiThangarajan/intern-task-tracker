-- 1. Remove the temporary open policy
DROP POLICY IF EXISTS "Allow all access for initial development" ON public.tasks;

-- 2. Make sure RLS is enabled on the tasks table
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;

-- 3. Automatically set user_id to the logged-in user on INSERT if omitted
ALTER TABLE public.tasks ALTER COLUMN user_id SET DEFAULT auth.uid();

-- 4. Policy: Users can view only their own tasks
CREATE POLICY "Users can view their own tasks"
ON public.tasks
FOR SELECT
USING (auth.uid() = user_id);

-- 5. Policy: Users can insert tasks only for themselves
CREATE POLICY "Users can insert their own tasks"
ON public.tasks
FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- 6. Policy: Users can update only their own tasks
CREATE POLICY "Users can update their own tasks"
ON public.tasks
FOR UPDATE
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- 7. Policy: Users can delete only their own tasks
CREATE POLICY "Users can delete their own tasks"
ON public.tasks
FOR DELETE
USING (auth.uid() = user_id);
