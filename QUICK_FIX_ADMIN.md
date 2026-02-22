# Quick Fix: Admin Panel Permission Error

## Problem
Getting error: "Failed to save item" or "row-level security policy violation"

## Solution (2 minutes)

### Step 1: Open Supabase Dashboard
Go to: https://supabase.com/dashboard

### Step 2: Select Your Project
Click on your project: `wmtucbenobkaovgpjsmk`

### Step 3: Open SQL Editor
Left sidebar → Click **SQL Editor**

### Step 4: Copy & Run This SQL

```sql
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
```

### Step 5: Click "Run"
Bottom right corner → Click **Run** button

### Step 6: Test Admin Panel
Go back to `http://localhost:5173/admin` and try saving again.

## Done! ✅

Your admin panel should now work. The blue alert banner at the top of the admin page will disappear once you can save successfully.

## Security Note

⚠️ This SQL allows anyone to edit portfolio items. For production:
1. Enable Supabase Authentication
2. Add login page
3. Protect admin route with auth check

See ADMIN_GUIDE.md for full authentication setup.
