import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const SITE_URL = 'https://syedmaazalam.firebaseapp.com';
const TODAY = new Date().toISOString().split('T')[0];

// Extract slugs directly from data files so sitemap stays 100% synced
const blogSrc = fs.readFileSync(path.join(rootDir, 'src/data/blogPosts.ts'), 'utf8');
const blogSlugs = [...blogSrc.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);

const caseSrc = fs.readFileSync(path.join(rootDir, 'src/data/caseStudies.ts'), 'utf8');
const caseSlugs = [...caseSrc.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);

const routes = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/about', changefreq: 'monthly', priority: '0.9' },
  { path: '/services', changefreq: 'monthly', priority: '0.9' },
  { path: '/projects', changefreq: 'weekly', priority: '0.9' },
  { path: '/blog', changefreq: 'weekly', priority: '0.8' },
  { path: '/contact', changefreq: 'monthly', priority: '0.9' },
  ...caseSlugs.map((slug) => ({
    path: `/projects/${slug}`,
    changefreq: 'monthly',
    priority: '0.8',
  })),
  ...blogSlugs.map((slug) => ({
    path: `/blog/${slug}`,
    changefreq: 'monthly',
    priority: '0.7',
  })),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.path === '/' ? '/' : r.path}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

const publicOut = path.join(rootDir, 'public/sitemap.xml');
fs.writeFileSync(publicOut, xml, 'utf8');
console.log(`Generated sitemap.xml with ${routes.length} URLs at ${publicOut}`);

const distDir = path.join(rootDir, 'dist');
if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml, 'utf8');
}
