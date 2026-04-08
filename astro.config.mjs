import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://businessloansdirect.com',
  output: 'static',
  adapter: undefined,
  integrations: [
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
      customPages: [
        'https://businessloansdirect.com/sba-loans',
        'https://businessloansdirect.com/business-line-of-credit',
        'https://businessloansdirect.com/equipment-financing',
        'https://businessloansdirect.com/houston',
        'https://businessloansdirect.com/dallas',
        'https://businessloansdirect.com/austin',
        'https://businessloansdirect.com/san-antonio',
      ],
    }),
  ],
  build: {
    format: 'directory',
  },
  vite: {
    build: {
      cssMinify: true,
    },
  },
});
