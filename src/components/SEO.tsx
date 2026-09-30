import Head from 'next/head';
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  SEOConfig,
} from '@/lib/seo';

interface SEOProps extends SEOConfig {
  children?: React.ReactNode;
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
  noindex?: boolean;
}

/**
 * SEO Component
 * A reusable wrapper around Next Head for consistent SEO meta tags
 */
export const SEO = ({
  title,
  description,
  keywords,
  image,
  url,
  type = 'website',
  author,
  structuredData,
  noindex = false,
  children,
}: SEOProps) => {
  const normalizeUrl = (inputUrl: string): string => {
    try {
      const parsed = new URL(inputUrl, SITE_URL);

      parsed.hash = '';
      parsed.search = '';

      if (parsed.pathname !== '/' && parsed.pathname.endsWith('/')) {
        parsed.pathname = parsed.pathname.replace(/\/+$/, '');
      }

      return parsed.toString();
    } catch {
      return SITE_URL;
    }
  };

  const fullUrl = normalizeUrl(url || SITE_URL);
  const metaImage = image || DEFAULT_OG_IMAGE;
  const imageAlt = `${SITE_NAME} preview image`;
  const robotsContent = noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  return (
    <Head>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      {author && <meta name="author" content={author} />}
      <link rel="canonical" href={fullUrl} />
      <meta name="theme-color" content="#0f172a" />
      
      {/* Robots */}
      <meta name="robots" content={robotsContent} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:image:alt" content={imageAlt} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content="Emeku Abel Portfolio" />
      <meta property="og:locale" content="en_US" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={metaImage} />
      <meta name="twitter:image:alt" content={imageAlt} />
      <meta name="twitter:creator" content="@abconnect__" />
      <meta name="twitter:site" content="@abconnect__" />

      {/* Structured Data */}
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
          }}
        />
      )}

      {/* Additional custom meta tags */}
      {children}
    </Head>
  );
};

export default SEO;
