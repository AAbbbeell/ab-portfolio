# Emeku Abel - Portfolio Website

A modern, responsive portfolio website showcasing creative graphic design work, built with React, TypeScript, and Tailwind CSS.

## ✨ Features

- 🎨 Modern, responsive design with dark/light theme support
- 📱 Fully responsive across all devices
- ⚡ Fast and optimized with Vite
- 🎭 Smooth animations and transitions
- 📊 Admin panel for portfolio management
- 🖼️ Dynamic project gallery
- 📝 Contact form integration
- 🔒 Supabase backend integration
- 🔍 **SEO Optimized** - Comprehensive meta tags, structured data, and sitemaps

## 🚀 Tech Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS, Framer Motion
- **UI Components**: Radix UI, shadcn/ui
- **Build Tool**: Vite
- **Backend**: Supabase
- **Routing**: React Router v6
- **Forms**: React Hook Form, Zod validation
- **State Management**: TanStack Query
- **SEO**: React Helmet Async, Structured Data (JSON-LD)

## 📦 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or bun package manager

### Installation

1. Clone the repository:
```sh
git clone <YOUR_GIT_URL>
cd ab-portfolio
```

2. Install dependencies:
```sh
npm install
# or
bun install
```

3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Add your Supabase credentials

4. Start the development server:
```sh
npm run dev
# or
bun dev
```

5. Open your browser and navigate to `http://localhost:8080`

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
ab-portfolio/
├── public/              # Static assets
│   ├── robots.txt      # SEO robots file
│   ├── sitemap.xml     # SEO sitemap
│   ├── _redirects      # Netlify redirects
│   └── images/         # Image assets
├── src/
│   ├── components/      # React components
│   │   └── SEO.tsx     # Reusable SEO component
│   ├── data/           # Static data and configurations
│   ├── hooks/          # Custom React hooks
│   ├── integrations/   # Third-party integrations
│   ├── lib/            # Utility functions
│   │   └── seo.ts      # SEO utilities
│   ├── pages/          # Page components
│   └── services/       # API services
├── supabase/           # Supabase migrations and config
├── SEO_GUIDE.md        # Complete SEO configuration guide
└── ...config files
```

## 🔍 SEO Features

This portfolio is fully optimized for search engines with:

✅ **Meta Tags**
- Comprehensive title, description, and keywords
- Open Graph tags for social media sharing
- Twitter Card support
- Canonical URLs

✅ **Structured Data (Schema.org)**
- Person schema for portfolio owner
- CreativeWork schema for projects
- ProfessionalService schema
- BreadcrumbList support

✅ **Technical SEO**
- XML sitemap (`/sitemap.xml`)
- Optimized robots.txt
- Mobile-friendly viewport
- Fast loading with code splitting
- Semantic HTML structure

✅ **Page-Specific Optimization**
- Unique meta tags for each page
- Dynamic SEO for project pages
- Admin pages blocked from indexing (noindex)

### SEO Configuration

Before deploying, update your domain URLs in:
- `index.html` - Base meta tags and structured data
- `public/sitemap.xml` - Sitemap URLs
- `public/robots.txt` - Sitemap reference
- All page components - Canonical URLs
- `src/lib/seo.ts` - Base URL constant

**📖 For detailed SEO setup instructions, see [SEO_GUIDE.md](SEO_GUIDE.md)**

## 🎨 Admin Panel

Access the admin panel at `/admin` to manage:
- Portfolio projects
- Images and media
- Contact form submissions
- Site content

Refer to `ADMIN_GUIDE.md` for detailed admin instructions.

## 🚀 Deployment

The project can be deployed to any static hosting service:

### Netlify
- Includes `_redirects` file for SPA routing
- Automatic HTTPS and CDN
- Built-in form handling

### Vercel
- Includes `vercel.json` configuration
- Automatic deployments from Git
- Edge network optimization

### Other Platforms
- GitHub Pages
- Cloudflare Pages
- Firebase Hosting

Build the project first:
```sh
npm run build
```

The build output will be in the `dist/` directory.

## 📊 Performance

- ⚡ Fast initial load with code splitting
- 🎯 Optimized font loading (preconnect)
- 📦 Lazy loading for routes
- 🖼️ Efficient asset bundling
- 💾 Smart caching strategies

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is private and proprietary.

## 📧 Contact

**Emeku Abel** - Creative Graphic Designer

For inquiries, please use the contact form on the website.

---

**Note**: Don't forget to configure your SEO settings before deployment. See [SEO_GUIDE.md](SEO_GUIDE.md) for the complete checklist.