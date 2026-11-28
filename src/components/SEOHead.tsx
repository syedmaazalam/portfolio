import { createContext, useContext, useEffect } from 'react';
import { IDENTITY, SITE_URL } from '../lib/seoConfig';
import { buildPersonSchema } from '../lib/structuredData';

export interface HeadSnapshot {
  title: string;
  description: string;
  canonical: string;
  ogType: string;
  image: string;
  noindex?: boolean;
  schemas: Record<string, unknown>[];
}

export const SEOCollectorContext = createContext<{
  collect: (snapshot: HeadSnapshot) => void;
} | null>(null);

export interface SEOHeadProps {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article' | 'profile';
  image?: string;
  noindex?: boolean;
  schemas?: Record<string, unknown>[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SEOHead({
  title,
  description,
  path,
  ogType = 'website',
  image = IDENTITY.ogImageUrl,
  noindex = false,
  schemas = [],
}: SEOHeadProps) {
  const collector = useContext(SEOCollectorContext);
  const canonical = `${SITE_URL}${path === '/' ? '' : path}`;
  const allSchemas = [buildPersonSchema(), ...schemas];

  if (collector) {
    collector.collect({
      title,
      description,
      canonical,
      ogType,
      image,
      noindex,
      schemas: allSchemas,
    });
  }

  useEffect(() => {
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta(
      'name',
      'robots',
      noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1'
    );
    upsertLink('canonical', canonical);

    // Open Graph
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:image', image);
    upsertMeta('property', 'og:image:width', '1200');
    upsertMeta('property', 'og:image:height', '630');
    upsertMeta('property', 'og:site_name', 'Syed Maaz Alam');
    upsertMeta('property', 'og:locale', 'en_US');

    // Twitter
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', image);

    // Clean previous dynamic JSON-LD scripts and write current ones
    document.head.querySelectorAll('script[data-seo-ld="true"]').forEach((n) => n.remove());
    allSchemas.forEach((schema) => {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.setAttribute('data-seo-ld', 'true');
      s.textContent = JSON.stringify(schema);
      document.head.appendChild(s);
    });
  }, [title, description, canonical, ogType, image, noindex, JSON.stringify(allSchemas)]);

  return null;
}

export function renderHeadTagsToHtml(snapshot: HeadSnapshot): string {
  const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const robots = snapshot.noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1';

  const ldScripts = snapshot.schemas
    .map((s) => `<script type="application/ld+json" data-seo-ld="true">${JSON.stringify(s)}</script>`)
    .join('\n    ');

  return [
    `<title>${esc(snapshot.title)}</title>`,
    `<meta name="description" content="${esc(snapshot.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<link rel="canonical" href="${esc(snapshot.canonical)}" />`,
    `<meta property="og:title" content="${esc(snapshot.title)}" />`,
    `<meta property="og:description" content="${esc(snapshot.description)}" />`,
    `<meta property="og:type" content="${esc(snapshot.ogType)}" />`,
    `<meta property="og:url" content="${esc(snapshot.canonical)}" />`,
    `<meta property="og:image" content="${esc(snapshot.image)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:site_name" content="Syed Maaz Alam" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(snapshot.title)}" />`,
    `<meta name="twitter:description" content="${esc(snapshot.description)}" />`,
    `<meta name="twitter:image" content="${esc(snapshot.image)}" />`,
    ldScripts,
  ].join('\n    ');
}
