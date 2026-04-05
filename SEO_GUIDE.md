# SEO Configuration Guide

This document provides instructions for configuring SEO settings across your portfolio website.

## 📝 Quick Setup Checklist

### 1. Update Domain URLs

Use your current domain `https://abconnecttech.com` in the following files:

- [ ] `index.html` - Update canonical URLs, Open Graph URLs, and structured data
- [ ] `public/sitemap.xml` - Update all URL locations
- [ ] `public/robots.txt` - Update sitemap URL
- [ ] `src/pages/Index.tsx` - Update canonical and Open Graph URLs
- [ ] `src/pages/Projects.tsx` - Update canonical and Open Graph URLs
- [ ] `src/lib/seo.ts` - Update baseUrl constant
- [ ] `src/components/SEO.tsx` - Update baseUrl constant

### 2. Add Social Media Links

Update your social media profiles in:

- [ ] `index.html` - Update `sameAs` array in structured data
- [ ] `src/lib/seo.ts` - Update `generatePersonSchema()` function

Current placeholders to replace:
- `https://www.linkedin.com/in/emeku-abel`
- `https://x.com/abconnect__?s=21`
- `@abconnect__` (Twitter/X handle)

### 3. Create Open Graph Images

Create and add the following images:

- [ ] `/public/og-image.jpg` - 1200x630px - Main Open Graph image
- [ ] `/public/profile-image.jpg` - Profile image used in structured data
- [ ] `/public/favicon.ico` - Site icon used for favicon and Apple touch icon

**Recommended specs:**
- Format: JPG or PNG
- Size: < 1MB
- Dimensions: 1200x630px (Open Graph)
- Content: Your portfolio preview or professional photo with branding

### 4. Configure Favicons

Ensure these favicon files exist in `/public/`:

- [ ] `favicon.ico` - 16x16, 32x32, 48x48px multi-size ICO

Optional (if you decide to use dedicated assets later):
- [ ] `favicon.svg` - Scalable SVG version
- [ ] `apple-touch-icon.png` - 180x180px for iOS

### 5. Submit Sitemap to Search Engines

Once deployed, submit your sitemap:

**Google Search Console:**
1. Go to https://search.google.com/search-console
2. Add your property
3. Submit `https://abconnecttech.com/sitemap.xml`

**Bing Webmaster Tools:**
1. Go to https://www.bing.com/webmasters
2. Add your site
3. Submit sitemap

### 6. Verify robots.txt

After deployment, verify robots.txt is accessible:
- Visit: `https://abconnecttech.com/robots.txt`
- Ensure it's not blocked by hosting provider

## 🚀 Advanced SEO Features

### Meta Tags Included

✅ **Basic Meta Tags**
- Title, description, keywords
- Author, language, charset
- Viewport configuration

✅ **Open Graph (Facebook, LinkedIn)**
- og:title, og:description
- og:image, og:url, og:type
- og:site_name, og:locale

✅ **Twitter Cards**
- twitter:card, twitter:title
- twitter:description, twitter:image
- twitter:creator

✅ **Structured Data (JSON-LD)**
- Person schema (portfolio owner)
- ProfessionalService schema
- CreativeWork schema (for projects)
- BreadcrumbList schema

### Page-Specific SEO

Each page has optimized meta tags:

- **Home (`/`)**: Full portfolio overview
- **Projects (`/projects`)**: Project gallery and case studies
- **Admin (`/admin`)**: Marked as `noindex, nofollow`
- **404 Page**: Marked as `noindex, nofollow`

### Using the SEO Component

Import and use the reusable SEO component:

```tsx
import SEO from '@/components/SEO';
import { generateProjectSchema } from '@/lib/seo';

function MyPage() {
  const structuredData = generateProjectSchema({
    title: 'Project Name',
    description: 'Project description',
    image: '/images/project.jpg',
    category: 'Branding',
  });

  return (
    <>
      <SEO
        title="Page Title | Emeku Abel"
        description="Page description for search engines"
        keywords="keyword1, keyword2, keyword3"
        image="https://abconnecttech.com/page-image.jpg"
        url="https://abconnecttech.com/page-url"
        structuredData={structuredData}
      />
      {/* Your page content */}
    </>
  );
}
```

## 📊 SEO Monitoring

### Recommended Tools

1. **Google Search Console** - Monitor search performance
2. **Google Analytics** - Track user behavior
3. **Bing Webmaster Tools** - Bing search visibility
4. **PageSpeed Insights** - Performance metrics
5. **Mobile-Friendly Test** - Mobile optimization

### Performance Optimizations

✅ Font loading optimization (preconnect, media swap)
✅ Lazy loading for routes
✅ Code splitting (React.lazy)
✅ Image optimization needed (WebP format recommended)

## 🔍 SEO Best Practices Implemented

- ✅ Semantic HTML structure
- ✅ Unique title and meta description per page
- ✅ Canonical URLs to prevent duplicate content
- ✅ robots.txt with sitemap reference
- ✅ XML sitemap for search engines
- ✅ Structured data (Schema.org)
- ✅ Open Graph and Twitter Card support
- ✅ Mobile-responsive viewport settings
- ✅ Fast font loading strategy
- ✅ Admin pages blocked from indexing

## 📝 Regular Maintenance

### Monthly Tasks
- [ ] Update sitemap with new content
- [ ] Check for broken links
- [ ] Review Search Console for issues
- [ ] Monitor page speed performance

### Quarterly Tasks
- [ ] Review and update meta descriptions
- [ ] Analyze and optimize keywords
- [ ] Update structured data if needed
- [ ] Review competitor SEO strategies

## 🎯 Next Steps

1. Verify all canonical, Open Graph, and sitemap URLs use `https://abconnecttech.com`
2. Create and upload Open Graph images
3. Deploy the site
4. Submit sitemap to Google and Bing
5. Set up Google Analytics (optional)
6. Monitor performance in Search Console

## 📚 Resources

- [Google SEO Starter Guide](https://developers.google.com/search/docs/beginner/seo-starter-guide)
- [Schema.org Structured Data](https://schema.org/)
- [Open Graph Protocol](https://ogp.me/)
- [Twitter Card Documentation](https://developer.twitter.com/en/docs/twitter-for-websites/cards)
