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

export const SITE_URL = 'https://abconnecttech.com';
export const SITE_NAME = 'Emeku Abel Portfolio';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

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
 * Generate structured data for the services offered on the portfolio site
 */
export const generateProfessionalServiceSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Emeku Abel Design Services',
    description: 'Professional graphic design services including brand identity, UI/UX design, and digital illustrations',
    provider: {
      '@type': 'Person',
      name: 'Emeku Abel',
    },
    areaServed: 'Worldwide',
    serviceType: ['Graphic Design', 'Brand Identity', 'UI/UX Design', 'Digital Illustration', 'Web Design'],
    url: SITE_URL,
  };
};

/**
 * Generate structured data for the website itself
 */
export const generateWebsiteSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    description: 'Creative graphic design portfolio showcasing branding, UI/UX design, and digital illustration work',
    inLanguage: 'en',
  };
};

/**
 * Generate Organization schema for stronger brand entity signals
 */
export const generateOrganizationSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'ABCONNECT',
    url: SITE_URL,
    founder: {
      '@type': 'Person',
      name: 'Emeku Abel',
    },
    sameAs: [
      'https://www.linkedin.com/in/emeku-abel',
      'https://x.com/abconnect__?s=21',
    ],
  };
};

/**
 * Generate SiteNavigationElement schema for primary site sections
 */
export const generateSiteNavigationSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'SiteNavigationElement',
    name: ['Projects', 'About', 'Services', 'FAQ', 'Contact'],
    url: [
      `${SITE_URL}/projects`,
      `${SITE_URL}/about`,
      `${SITE_URL}/services`,
      `${SITE_URL}/faq`,
      `${SITE_URL}/contact`,
    ],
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
    url: SITE_URL,
    sameAs: [
      'https://www.linkedin.com/in/emeku-abel',
      'https://x.com/abconnect__?s=21',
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
  const baseUrl = SITE_URL;
  const defaultImage = DEFAULT_OG_IMAGE;
  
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
