-- Create portfolio_items table
CREATE TABLE IF NOT EXISTS public.portfolio_items (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  tags TEXT[] NOT NULL DEFAULT '{}',
  image TEXT NOT NULL,
  images TEXT[] NOT NULL DEFAULT '{}',
  description TEXT NOT NULL,
  full_description TEXT NOT NULL,
  client TEXT NOT NULL,
  year TEXT NOT NULL,
  duration TEXT NOT NULL,
  tools TEXT[] NOT NULL DEFAULT '{}',
  live_url TEXT,
  case_study_url TEXT,
  challenge TEXT NOT NULL,
  solution TEXT NOT NULL,
  results TEXT[] NOT NULL DEFAULT '{}',
  testimonial_text TEXT,
  testimonial_author TEXT,
  testimonial_position TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  published BOOLEAN DEFAULT true,
  order_index INTEGER DEFAULT 0
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_portfolio_category ON public.portfolio_items(category);
CREATE INDEX IF NOT EXISTS idx_portfolio_published ON public.portfolio_items(published);
CREATE INDEX IF NOT EXISTS idx_portfolio_order ON public.portfolio_items(order_index);

-- Enable Row Level Security
ALTER TABLE public.portfolio_items ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public read access
CREATE POLICY "Allow public read access" ON public.portfolio_items
  FOR SELECT USING (published = true);

-- Create policy to allow authenticated users full access
CREATE POLICY "Allow authenticated full access" ON public.portfolio_items
  FOR ALL USING (auth.role() = 'authenticated');

-- TEMPORARY: Allow anonymous inserts for initial data migration
-- You can delete this policy after running the migration
CREATE POLICY "Allow anonymous insert for migration" ON public.portfolio_items
  FOR INSERT WITH CHECK (true);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON public.portfolio_items
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();
