import { useQuery } from '@tanstack/react-query';
import { getPortfolioItems, getPortfolioItemById, getPortfolioItemsByCategory } from '@/services/portfolioService';

// Hook to fetch all portfolio items
export const usePortfolioItems = () => {
  return useQuery({
    queryKey: ['portfolio-items'],
    queryFn: getPortfolioItems,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Hook to fetch single portfolio item
export const usePortfolioItem = (id: number) => {
  return useQuery({
    queryKey: ['portfolio-item', id],
    queryFn: () => getPortfolioItemById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

// Hook to fetch portfolio items by category
export const usePortfolioByCategory = (category: string) => {
  return useQuery({
    queryKey: ['portfolio-items', category],
    queryFn: () => getPortfolioItemsByCategory(category),
    enabled: !!category,
    staleTime: 5 * 60 * 1000,
  });
};
