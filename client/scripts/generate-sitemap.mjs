import fs from 'node:fs';
import path from 'node:path';
import { SERVICE_CATEGORIES } from '../src/data/categories.js';
import { SERVICES } from '../src/data/services.js';
import { BLOG_POSTS } from '../src/data/blogs.js';

const SITE_URL = (process.env.VITE_SITE_URL || 'https://www.vijaylaxmideepcleaning.com').replace(/\/+$/, '');
const today = new Date().toISOString().split('T')[0];

const staticRoutes = [
  { loc: '/', priority: '1.0', changefreq: 'weekly' },
  { loc: '/services', priority: '0.9', changefreq: 'weekly' },
  { loc: '/about-us', priority: '0.8', changefreq: 'monthly' },
  { loc: '/blog', priority: '0.8', changefreq: 'weekly' },
  { loc: '/contact-us', priority: '0.8', changefreq: 'monthly' },
  { loc: '/get-a-quote', priority: '0.9', changefreq: 'monthly' },
  { loc: '/privacy-policy', priority: '0.4', changefreq: 'yearly' },
  { loc: '/terms-and-conditions', priority: '0.4', changefreq: 'yearly' },
];

const categoryRoutes = SERVICE_CATEGORIES.map((c) => ({
  loc: `/services/${c.slug}`,
  priority: '0.85',
  changefreq: 'monthly',
}));

const serviceRoutes = SERVICES.map((s) => ({
  loc: `/services/${s.category}/${s.slug}`,
  priority: '0.8',
  changefreq: 'monthly',
}));

const blogRoutes = BLOG_POSTS.map((b) => ({
  loc: `/blog/${b.slug}`,
  lastmod: b.date || today,
  priority: '0.75',
  changefreq: 'monthly',
}));

const allUrls = [...staticRoutes, ...categoryRoutes, ...serviceRoutes, ...blogRoutes];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (entry) => `  <url>
    <loc>${SITE_URL}${entry.loc === '/' ? '' : entry.loc}</loc>
    <lastmod>${entry.lastmod || today}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

const outPath = path.resolve('public/sitemap.xml');
fs.writeFileSync(outPath, xml, 'utf8');
console.log(`Generated sitemap with ${allUrls.length} URLs at ${outPath}`);
