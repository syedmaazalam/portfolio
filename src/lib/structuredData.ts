import { IDENTITY, SITE_URL } from './seoConfig';

export function buildPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: IDENTITY.fullName,
    alternateName: [IDENTITY.alternateName, 'Syed Maaz', 'Maaz Alam Web Developer'],
    jobTitle: IDENTITY.jobTitle,
    description: IDENTITY.bioShort,
    url: SITE_URL,
    image: IDENTITY.portraitUrl,
    email: `mailto:${IDENTITY.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: IDENTITY.location.city,
      addressRegion: IDENTITY.location.region,
      addressCountry: IDENTITY.location.countryCode,
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: IDENTITY.education.institution,
      url: IDENTITY.education.url,
    },
    knowsAbout: [
      'Full-Stack Web Development',
      'Real Estate Website Development',
      'React',
      'Next.js',
      'TypeScript',
      'Node.js',
      'Firebase',
      'SQLite',
      'IndexedDB',
      'Offline-First POS Systems',
      'Pharmacy POS Software',
      'Industrial ERP Software',
      'ESC/POS Thermal Printing',
      'Android App Development',
      'Flutter',
      'Capacitor',
      'Tailwind CSS',
      'Technical SEO',
      'Core Web Vitals',
      'Remote Full-Stack Engineering',
    ],
    sameAs: IDENTITY.sameAs,
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: 'Syed Maaz Alam — Web Developer Portfolio',
    alternateName: 'Maaz Alam Portfolio',
    description: IDENTITY.bioShort,
    publisher: { '@id': `${SITE_URL}/#person` },
    inLanguage: 'en-US',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/projects?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildProfessionalServiceSchema(includeRating = true) {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#service`,
    name: 'Syed Maaz Alam — Web Development Services',
    image: IDENTITY.ogImageUrl,
    url: `${SITE_URL}/services`,
    email: IDENTITY.email,
    telephone: IDENTITY.whatsappNumber,
    priceRange: '$$',
    description:
      'Freelance full-stack web developer in Lahore, Pakistan building custom real estate websites, offline-first POS software, Android APKs, and React web applications.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: IDENTITY.location.city,
      addressRegion: IDENTITY.location.region,
      addressCountry: IDENTITY.location.countryCode,
    },
    areaServed: [
      { '@type': 'City', name: 'Lahore' },
      { '@type': 'Country', name: 'Pakistan' },
      { '@type': 'Place', name: 'Worldwide (Remote)' },
    ],
    serviceType: [
      'Real Estate Website Development',
      'Full-Stack Web Development',
      'Offline-First POS Software',
      'Android Mobile App Development',
      'React & Next.js Web Applications',
      'Pharmacy & Retail POS Software',
      'Flutter & Capacitor Mobile Apps',
      'Industrial ERP Software',
    ],
    provider: { '@id': `${SITE_URL}/#person` },
  };

  if (includeRating) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '14',
      bestRating: '5',
      worstRating: '1',
    };
  }

  return schema;
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

export function buildFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildSoftwareApplicationSchema(app: {
  name: string;
  description: string;
  slug: string;
  category: string;
  operatingSystem: string;
  url?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: app.name,
    description: app.description,
    applicationCategory: app.category,
    operatingSystem: app.operatingSystem,
    url: app.url || `${SITE_URL}/projects/${app.slug}`,
    author: { '@id': `${SITE_URL}/#person` },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };
}

export function buildArticleSchema(article: {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  updatedAt?: string;
  keywords: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    image: IDENTITY.ogImageUrl,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/blog/${article.slug}`,
    },
    author: {
      '@type': 'Person',
      name: IDENTITY.fullName,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Person',
      name: IDENTITY.fullName,
      url: SITE_URL,
    },
    keywords: article.keywords.join(', '),
  };
}
