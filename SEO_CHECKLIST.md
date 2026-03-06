# SEO Configuration Checklist

Quick reference for SEO setup before deployment.

## ⚠️ Critical - Before Deployment

### 1. Replace Domain URLs
Search and replace `https://your-domain.com` with your actual domain in:
- [ ] `index.html`
- [ ] `public/sitemap.xml`
- [ ] `public/robots.txt`
- [ ] `src/pages/Index.tsx`
- [ ] `src/pages/Projects.tsx`
- [ ] `src/lib/seo.ts`
- [ ] `src/components/SEO.tsx`

### 2. Update Social Media Links
In `index.html` and `src/lib/seo.ts`, replace:
- [ ] LinkedIn URL
- [ ] Twitter/X handle and URL
- [ ] Behance URL
- [ ] Dribbble URL

### 3. Create Required Images
Add to `/public/` folder:
- [ ] `og-image.jpg` (1200x630px) - For social sharing
- [ ] `favicon.svg` - Scalable favicon
- [ ] `apple-touch-icon.png` (180x180px) - iOS icon

## 📝 After Deployment

### Search Engine Submission
- [ ] Submit sitemap to [Google Search Console](https://search.google.com/search-console)
- [ ] Submit sitemap to [Bing Webmaster Tools](https://www.bing.com/webmasters)
- [ ] Verify robots.txt is accessible at `your-domain.com/robots.txt`
- [ ] Verify sitemap is accessible at `your-domain.com/sitemap.xml`

### Testing
- [ ] Test with [Google Rich Results Test](https://search.google.com/test/rich-results)
- [ ] Check mobile-friendliness with [Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)
- [ ] Test page speed with [PageSpeed Insights](https://pagespeed.web.dev/)
- [ ] Validate Open Graph tags with [OpenGraph.xyz](https://www.opengraph.xyz/)
- [ ] Validate Twitter Cards with [Twitter Card Validator](https://cards-dev.twitter.com/validator)

## 🎯 Optional Enhancements

- [ ] Set up Google Analytics
- [ ] Configure Google Tag Manager
- [ ] Set up Microsoft Clarity for heatmaps
- [ ] Add schema markup for reviews/testimonials
- [ ] Create blog section for content marketing

## 📚 Documentation

See [SEO_GUIDE.md](SEO_GUIDE.md) for detailed instructions on all SEO features.
