import { supabase } from '@/integrations/supabase/client';
import { PortfolioItem } from '@/data/portfolioData';

type QueryResponse = {
  data: unknown;
  error: Error | null;
};

type QueryBuilder = {
  select: (columns?: string) => QueryBuilder;
  eq: (column: string, value: unknown) => QueryBuilder;
  order: (column: string, options: { ascending: boolean }) => QueryBuilder;
  insert: (values: unknown[]) => QueryBuilder;
  update: (values: unknown) => QueryBuilder;
  delete: () => QueryBuilder;
  single: () => Promise<QueryResponse>;
  then: <TResult1 = QueryResponse, TResult2 = never>(
    onfulfilled?: ((value: QueryResponse) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null,
  ) => Promise<TResult1 | TResult2>;
};

const db = supabase as unknown as {
  from: (table: string) => QueryBuilder;
};

export interface DatabasePortfolioItem {
  id: number;
  title: string;
  category: string;
  tags: string[];
  image: string;
  images: string[];
  description: string;
  full_description: string;
  client: string;
  year: string;
  duration: string;
  tools: string[];
  live_url?: string;
  case_study_url?: string;
  challenge: string;
  solution: string;
  results: string[];
  testimonial_text?: string;
  testimonial_author?: string;
  testimonial_position?: string;
  created_at?: string;
  updated_at?: string;
  published?: boolean;
  order_index?: number;
}

// Transform database item to app PortfolioItem format
const transformToPortfolioItem = (item: DatabasePortfolioItem): PortfolioItem => ({
  id: item.id,
  title: item.title,
  category: item.category,
  tags: item.tags,
  image: item.image,
  images: item.images,
  description: item.description,
  fullDescription: item.full_description,
  client: item.client,
  year: item.year,
  duration: item.duration,
  tools: item.tools,
  liveUrl: item.live_url,
  caseStudyUrl: item.case_study_url,
  challenge: item.challenge,
  solution: item.solution,
  results: item.results,
  testimonial: item.testimonial_text ? {
    text: item.testimonial_text,
    author: item.testimonial_author || '',
    position: item.testimonial_position || ''
  } : undefined
});

// Fetch all published portfolio items
export const getPortfolioItems = async (): Promise<PortfolioItem[]> => {
  const { data, error } = await db
    .from('portfolio_items')
    .select('*')
    .eq('published', true)
    .order('order_index', { ascending: true });

  if (error) {
    console.error('Error fetching portfolio items:', error);
    throw error;
  }

  return ((data as DatabasePortfolioItem[] | null) || []).map(transformToPortfolioItem);
};

// Fetch single portfolio item by ID
export const getPortfolioItemById = async (id: number): Promise<PortfolioItem | null> => {
  const { data, error } = await db
    .from('portfolio_items')
    .select('*')
    .eq('id', id)
    .eq('published', true)
    .single();

  if (error) {
    console.error('Error fetching portfolio item:', error);
    return null;
  }

  return data ? transformToPortfolioItem(data as DatabasePortfolioItem) : null;
};

// Fetch portfolio items by category
export const getPortfolioItemsByCategory = async (category: string): Promise<PortfolioItem[]> => {
  const { data, error } = await db
    .from('portfolio_items')
    .select('*')
    .eq('category', category)
    .eq('published', true)
    .order('order_index', { ascending: true });

  if (error) {
    console.error('Error fetching portfolio items by category:', error);
    throw error;
  }

  return ((data as DatabasePortfolioItem[] | null) || []).map(transformToPortfolioItem);
};

// Create new portfolio item (requires authentication)
export const createPortfolioItem = async (item: Omit<DatabasePortfolioItem, 'id' | 'created_at' | 'updated_at'>) => {
  const { data, error } = await db
    .from('portfolio_items')
    .insert([item])
    .select()
    .single();

  if (error) {
    console.error('Error creating portfolio item:', error);
    throw error;
  }

  return data ? transformToPortfolioItem(data as DatabasePortfolioItem) : null;
};

// Update portfolio item (requires authentication)
export const updatePortfolioItem = async (id: number, updates: Partial<DatabasePortfolioItem>) => {
  const { data, error } = await db
    .from('portfolio_items')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating portfolio item:', error);
    throw error;
  }

  return data ? transformToPortfolioItem(data as DatabasePortfolioItem) : null;
};

// Delete portfolio item (requires authentication)
export const deletePortfolioItem = async (id: number) => {
  const { error } = await db
    .from('portfolio_items')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting portfolio item:', error);
    throw error;
  }

  return true;
};
