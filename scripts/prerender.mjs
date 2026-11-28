import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const serverEntryPath = path.join(rootDir, 'dist-server/entry-server.js');

const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const { render } = await import(pathToFileURL(serverEntryPath).href);

// Collect dynamic routes from blogPosts & caseStudies
const blogSrc = fs.readFileSync(path.join(rootDir, 'src/data/blogPosts.ts'), 'utf8');
const blogSlugs = [...blogSrc.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);

const caseSrc = fs.readFileSync(path.join(rootDir, 'src/data/caseStudies.ts'), 'utf8');
const caseSlugs = [...caseSrc.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);

const routes = [
  '/',
  '/about',
  '/services',
  '/projects',
  '/blog',
  '/contact',
  '/404',
  ...caseSlugs.map((s) => `/projects/${s}`),
  ...blogSlugs.map((s) => `/blog/${s}`),
];

for (const route of routes) {
  const { html, headHtml } = render(route);
  const pageHtml = templateHtml
    .replace('<!--SEO_HEAD-->', headHtml)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

  let outPath;
  if (route === '/') {
    outPath = path.join(distDir, 'index.html');
  } else if (route === '/404') {
    outPath = path.join(distDir, '404.html');
  } else {
    const cleanDir = path.join(distDir, route.replace(/^\//, ''));
    fs.mkdirSync(cleanDir, { recursive: true });
    outPath = path.join(cleanDir, 'index.html');
  }

  fs.writeFileSync(outPath, pageHtml, 'utf8');
  console.log(`Pre-rendered ${route} -> ${path.relative(rootDir, outPath)}`);
}

// Clean up temporary SSR bundle directory
fs.rmSync(path.join(rootDir, 'dist-server'), { recursive: true, force: true });
console.log(`Static pre-rendering complete (${routes.length} routes).`);
