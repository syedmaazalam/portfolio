export const SITE_URL = 'https://syedmaazalam.firebaseapp.com';

export const IDENTITY = {
  fullName: 'Syed Maaz Alam',
  alternateName: 'Maaz Alam',
  shortCode: 'SMA',
  jobTitle: 'Full-Stack Web Developer',
  roleHeadline: 'Web Developer in Lahore, Pakistan',
  email: 'imaazaalam@gmail.com',
  whatsappNumber: '+923158340889',
  whatsappDisplay: '+92 315 8340889',
  whatsappUrl: 'https://wa.me/923158340889?text=Hi%20Syed%20Maaz%20Alam%2C%20I%27d%20like%20to%20discuss%20a%20web%20development%20project.',
  location: {
    city: 'Lahore',
    region: 'Punjab',
    country: 'Pakistan',
    countryCode: 'PK',
    formatted: 'Lahore, Punjab, Pakistan',
  },
  education: {
    institution: 'University of Engineering and Technology (UET), Lahore',
    shortName: 'UET Lahore',
    degree: 'BS Computer Science',
    url: 'https://www.uet.edu.pk',
  },
  bioShort:
    'Syed Maaz Alam is a web developer and Computer Science student at UET Lahore, Pakistan, specializing in real estate websites, offline-first POS systems, and full-stack React applications.',
  portraitUrl: `${SITE_URL}/syed-maaz-alam.jpg`,
  ogImageUrl: `${SITE_URL}/og-image.jpg`,
  sameAs: [
    'https://github.com/syedmaazalam',
    'https://www.linkedin.com/in/syed-maaz-alam-3aa0173a3',
    'https://gitlab.com/syedmaazalam',
    'https://instagram.com/syedmaazalam',
  ],
  keywords: [
    'Syed Maaz Alam',
    'Maaz Alam web developer',
    'software engineer UET Lahore',
    'web developer in Lahore',
    'freelance web developer Pakistan',
    'full-stack developer Lahore',
    'React developer Lahore',
    'Next.js developer Pakistan',
    'TypeScript developer Pakistan',
    'Firebase developer Lahore',
    'technical SEO developer Pakistan',
    'real estate website developer',
    'real estate website developer Lahore',
    'POS software in Pakistan',
    'pharmacy POS software Lahore',
    'offline billing software Pakistan',
    'brick kiln software Pakistan',
    'Android app developer Lahore',
    'Flutter developer Lahore',
    'hire remote full-stack developer Pakistan',
  ],
} as const;

export interface PageMetaConfig {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article' | 'profile';
  image?: string;
}

export const PAGE_META: Record<string, PageMetaConfig> = {
  home: {
    title: 'Syed Maaz Alam | Full-Stack Web Developer in Lahore',
    description:
      'Syed Maaz Alam is a React, Next.js & Firebase web developer in Lahore, Pakistan building real estate portals, offline POS systems, and Android apps.',
    path: '/',
    ogType: 'website',
  },
  about: {
    title: 'About Syed Maaz Alam | Software Engineer, UET Lahore',
    description:
      'Meet Syed Maaz Alam, a Computer Science student at UET Lahore and full-stack TypeScript, React, and Flutter developer building reliable software in Pakistan.',
    path: '/about',
    ogType: 'profile',
  },
  services: {
    title: 'Web, POS & App Development Services | Syed Maaz Alam',
    description:
      'Hire Syed Maaz Alam in Lahore for custom React & Next.js websites, real estate portals, pharmacy POS software, industrial ERP, and Flutter or Android apps.',
    path: '/services',
    ogType: 'website',
  },
  projects: {
    title: 'Projects & Case Studies | Syed Maaz Alam Portfolio',
    description:
      'Explore production projects by Syed Maaz Alam: offline POS and brick kiln ERP, real estate property portals, SmartCricket, and Capacitor Android apps.',
    path: '/projects',
    ogType: 'website',
  },
  blog: {
    title: 'Engineering Blog | Syed Maaz Alam — Lahore Developer',
    description:
      'Technical guides by Syed Maaz Alam on React, Next.js, Firebase, pharmacy POS software, real estate portals, Flutter apps, and remote hiring in Pakistan.',
    path: '/blog',
    ogType: 'website',
  },
  contact: {
    title: 'Contact Syed Maaz Alam | Hire Full-Stack Developer',
    description:
      'Hire Syed Maaz Alam — freelance & remote full-stack developer in Lahore, Pakistan. Discuss React, Next.js, POS, or mobile app projects via WhatsApp.',
    path: '/contact',
    ogType: 'website',
  },
  notFound: {
    title: 'Page Not Found | Syed Maaz Alam',
    description:
      'The requested page could not be found on Syed Maaz Alam portfolio. Explore web development services, projects, blog, or contact Maaz Alam.',
    path: '/404',
    ogType: 'website',
  },
};
