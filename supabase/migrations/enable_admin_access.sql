-- Run this SQL in Supabase Dashboard → SQL Editor
-- This allows the admin panel to create/update/delete portfolio items
-- IMPORTANT: Add authentication to your admin panel for production use

-- Drop existing policies to recreate them
DROP POLICY IF EXISTS "Allow public read access" ON public.portfolio_items;
DROP POLICY IF EXISTS "Allow authenticated full access" ON public.portfolio_items;
DROP POLICY IF EXISTS "Allow anonymous insert for migration" ON public.portfolio_items;

-- Allow public read access for published items
CREATE POLICY "Allow public read access" ON public.portfolio_items
  FOR SELECT USING (published = true);

-- Allow all operations for now (TEMPORARY - add authentication later!)
CREATE POLICY "Allow all operations temporarily" ON public.portfolio_items
  FOR ALL USING (true) WITH CHECK (true);
