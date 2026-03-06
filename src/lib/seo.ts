/**
 * SEO Utilities and Helpers
 * Provides reusable SEO functions and structured data generators
 */

export interface SEOConfig {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'profile';
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
}

/**
 * Generate structured data for a portfolio project
 */
export const generateProjectSchema = (project: {
  title: string;
  description: string;
  image: string;
  category: string;
  dateCreated?: string;
  author?: string;
}) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.description,
    image: project.image,
    creator: {
      '@type': 'Person',
      name: project.author || 'Emeku Abel',
    },
    dateCreated: project.dateCreated || new Date().toISOString(),
    genre: project.category,
  };
};

/**
 * Generate Person schema for the portfolio owner
 */
export const generatePersonSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Emeku Abel',
    jobTitle: 'Creative Graphic Designer',
    description: 'Creative graphic designer specializing in brand identity, UI/UX design, and digital illustrations',
    url: 'https://abconnectportfolio.vercel.app',
    sameAs: [
      'https://www.linkedin.com/in/yourprofile',
      'https://twitter.com/yourusername',
      'https://www.behance.net/yourprofile',
      'https://dribbble.com/yourprofile',
    ],
    knowsAbout: [
      'Graphic Design',
      'Brand Identity',
      'UI/UX Design',
      'Digital Illustration',
      'Web Design',
      'Logo Design',
    ],
  };
};

/**
 * Generate BreadcrumbList schema
 */
export const generateBreadcrumbSchema = (items: Array<{ name: string; url: string }>) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
};

/**
 * Generate default meta tags for a page
 */
export const generateMetaTags = (config: SEOConfig) => {
  const baseUrl = 'https://abconnectportfolio.vercel.app';
  const defaultImage = `${baseUrl}/og-image.jpg`;
  
  return {
    title: config.title,
    description: config.description,
    canonical: config.url || baseUrl,
    openGraph: {
      title: config.title,
      description: config.description,
      url: config.url || baseUrl,
      type: config.type || 'website',
      image: config.image || defaultImage,
    },
    twitter: {
      card: 'summary_large_image',
      title: config.title,
      description: config.description,
      image: config.image || defaultImage,
    },
  };
};

/**
 * Truncate text to a specific length for meta descriptions
 */
export const truncateText = (text: string, maxLength: number = 160): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - 3).trim() + '...';
};

/**
 * Generate keywords string from array
 */
export const generateKeywords = (keywords: string[]): string => {
  return keywords.join(', ');
};

/**
 * Create a slug from a title
 */
export const createSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
};
