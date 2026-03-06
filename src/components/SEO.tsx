import { Helmet } from 'react-helmet-async';
import { SEOConfig } from '@/lib/seo';

interface SEOProps extends SEOConfig {
  children?: React.ReactNode;
  structuredData?: object | object[];
  noindex?: boolean;
}

/**
 * SEO Component
 * A reusable wrapper around React Helmet for consistent SEO meta tags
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
  const baseUrl = 'https://abconnectportfolio.vercel.app';
  const defaultImage = `${baseUrl}/og-image.jpg`;
  const fullUrl = url || baseUrl;
  const metaImage = image || defaultImage;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      {author && <meta name="author" content={author} />}
      <link rel="canonical" href={fullUrl} />
      
      {/* Robots */}
      {noindex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow" />
      )}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:site_name" content="Emeku Abel Portfolio" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={metaImage} />

      {/* Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(
            Array.isArray(structuredData) ? structuredData : structuredData,
            null,
            2
          )}
        </script>
      )}

      {/* Additional custom meta tags */}
      {children}
    </Helmet>
  );
};

export default SEO;
