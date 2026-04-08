# Business Loans Direct

A production-grade Astro website for business loan lead generation, fully optimized for SEO/AEO and pay-per-call affiliate marketing.

## Features

### Design & UX
- **Editorial Authority Aesthetic**: Deep navy (#0a1628) + warm gold (#c9a227) + cream (#faf8f5)
- **Typography**: Playfair Display (headings) + Crimson Pro (body) + JetBrains Mono (numbers)
- **Animations**: CSS scroll-triggered animations, staggered reveals
- **Mobile-First**: Responsive design with touch-friendly interactions

### SEO & AEO Optimization
- **Structured Data**: Organization, LocalBusiness, FAQPage, BreadcrumbList schemas
- **AEO-Optimized FAQ**: Direct answers to common questions for featured snippets
- **Local SEO**: City-specific pages with LocalBusiness schema
- **Technical SEO**: Sitemap, robots.txt, canonical URLs, meta tags

### Pay-Per-Call Tracking
- **Phone Click Tracking**: Google Analytics 4, GTM data layer
- **Form Submission Tracking**: Conversion events
- **Engagement Metrics**: Scroll depth, time on page
- **Ringba/Invoca Integration**: Ready for pay-per-call platforms
- **Facebook Pixel**: Retargeting setup

## Tech Stack

- **Framework**: Astro 5.x (Static Site Generation)
- **Styling**: Custom CSS with CSS variables
- **Hosting**: Cloudflare Pages
- **Analytics**: Google Analytics 4, Google Tag Manager, Cloudflare Web Analytics
- **Build**: GitHub Actions → Cloudflare Pages

## Getting Started

### Prerequisites
- Node.js 20+
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd business-loans-broker

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Environment Variables

Create a `.env` file for local development:

```env
# Google Analytics
PUBLIC_GA4_ID=G-XXXXXXXXXX
PUBLIC_GTM_ID=GTM-XXXXXX

# Cloudflare
CLOUDFLARE_API_TOKEN=your_token
CLOUDFLARE_ACCOUNT_ID=your_account_id

# Pay-per-call (Ringba/Invoca)
PUBLIC_RINGBA_CAMPAIGN_ID=your_campaign_id
PUBLIC_INVOCA_ID=your_invoca_id
```

## Deployment

### Cloudflare Pages (Recommended)

1. **Connect GitHub Repository**
   - Go to Cloudflare Dashboard → Pages
   - Connect to your GitHub repo
   - Framework preset: Astro
   - Build command: `npm run build`
   - Output directory: `dist`

2. **Set Environment Variables**
   - Add secrets in Cloudflare Dashboard
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`

3. **Deploy**
   - Push to `main` branch triggers automatic deployment
   - Or run manually: `npm run deploy`

### GitHub Actions

The workflow is configured in `.github/workflows/deploy.yml`:
- Triggers on push to `main`
- Builds the site
- Deploys to Cloudflare Pages using Wrangler

## Project Structure

```
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── FAQ.astro
│   │   ├── Analytics.astro
│   │   └── ...
│   ├── layouts/          # Page layouts
│   │   └── BaseLayout.astro
│   ├── pages/            # Route pages
│   │   ├── index.astro
│   │   ├── sba-loans/
│   │   ├── houston.astro
│   │   └── ...
│   ├── styles/           # Global CSS
│   │   └── global.css
│   └── content/          # Content collections
├── public/               # Static assets
├── dist/                 # Build output
├── astro.config.mjs
├── wrangler.toml
└── package.json
```

## Key Pages

### Homepage (`/`)
- Hero with value proposition
- Loan type comparison cards
- How it works section
- FAQ section (AEO-optimized)
- Location links

### Loan Type Pages
- `/sba-loans/` - SBA 7(a) and 504 comparison
- `/sba-loans/7a/` - Detailed 7(a) information
- `/sba-loans/504/` - Detailed 504 information
- `/business-line-of-credit/`
- `/equipment-financing/`

### Location Pages
- `/houston/` - Houston, TX
- `/dallas/` - Dallas, TX
- `/austin/` - Austin, TX
- `/san-antonio/` - San Antonio, TX

## Pay-Per-Call Setup

### 1. Update Phone Numbers

Edit phone numbers in:
- `src/components/Header.astro`
- `src/components/Footer.astro`
- `src/components/Hero.astro`
- All location pages

### 2. Configure Analytics IDs

Update in `src/components/Analytics.astro`:
- `gtmId` - Google Tag Manager container ID
- `ga4Id` - Google Analytics 4 measurement ID
- `ringbaCampaignId` - Ringba campaign ID
- `invocaId` - Invoca ID
- `googleAdsConversionLabel` - Google Ads conversion label

### 3. Test Tracking

1. Open browser DevTools
2. Check `window.dataLayer` for events
3. Verify phone clicks fire `phone_call_click` events
4. Check GA4 Real-Time reports

## SEO Checklist

- [ ] Update site URL in `astro.config.mjs`
- [ ] Add actual Google Fonts preload URL
- [ ] Upload favicon files to `/public/`
- [ ] Create Open Graph images
- [ ] Submit sitemap to Google Search Console
- [ ] Set up Bing Webmaster Tools
- [ ] Verify structured data in Google's Rich Results Test
- [ ] Test page speed with PageSpeed Insights
- [ ] Check mobile-friendliness
- [ ] Set up Google Business Profile

## Performance Optimization

- **Images**: Use WebP format, lazy loading
- **Fonts**: Preload critical fonts, use font-display: swap
- **CSS**: Critical CSS inlined, rest loaded async
- **JavaScript**: Minimal JS, loaded async/defer
- **Caching**: Aggressive caching for static assets

## Security Headers

Configured in `wrangler.toml`:
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy for various APIs

## Legal & Compliance

- Update privacy policy (`/privacy/`)
- Update terms of service (`/terms/`)
- Add accessibility statement (`/accessibility/`)
- Include SBA disclosure on loan pages
- Add state licensing information if required

## Monitoring

- **Uptime**: Cloudflare Analytics
- **Performance**: Cloudflare Web Analytics
- **User Behavior**: Microsoft Clarity (heatmaps)
- **Search Performance**: Google Search Console
- **Conversions**: Google Analytics 4

## Support

For issues or questions:
- Check Astro documentation: https://docs.astro.build
- Cloudflare Pages docs: https://developers.cloudflare.com/pages/
- Google Analytics 4: https://support.google.com/analytics

---

**Business Loans Direct** - Connecting small business owners with trusted lenders.
