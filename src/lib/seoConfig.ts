export const SITE_URL = 'https://syedmaazalam.firebaseapp.com';

export const IDENTITY = {
  fullName: 'Syed Maaz Alam',
  alternateName: 'Maaz Alam',
  shortCode: 'SMA',
  jobTitle: 'Full-Stack Web Developer',
  roleHeadline: 'Web Developer in Lahore, Pakistan',
  email: 'imaazaalam@gmail.com',
  whatsappNumber: '+923000000000', // Update with actual WhatsApp number in Contact / Off-site checklist
  whatsappDisplay: 'WhatsApp Direct Chat',
  whatsappUrl: 'https://wa.me/923000000000?text=Hi%20Syed%20Maaz%20Alam%2C%20I%27d%20like%20to%20discuss%20a%20web%20development%20project.',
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
    'web developer in Lahore',
    'freelance web developer Pakistan',
    'real estate website developer',
    'full-stack developer Lahore',
    'UET Lahore computer science',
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
    title: 'Syed Maaz Alam | Web Developer in Lahore',
    description:
      'Syed Maaz Alam is a full-stack web developer in Lahore, Pakistan. Building real estate websites, offline POS systems, and mobile apps. Hire Maaz Alam.',
    path: '/',
    ogType: 'website',
  },
  about: {
    title: 'About Syed Maaz Alam | CS Student UET Lahore',
    description:
      'Learn about Syed Maaz Alam — Computer Science student at UET Lahore and freelance web developer in Pakistan specializing in React, Firebase, and mobile apps.',
    path: '/about',
    ogType: 'profile',
  },
  services: {
    title: 'Web Development Services — Syed Maaz Alam',
    description:
      'Syed Maaz Alam offers freelance web development in Lahore: real estate websites, POS systems, Android apps, and full-stack platforms. Get a free quote.',
    path: '/services',
    ogType: 'website',
  },
  projects: {
    title: 'Projects by Syed Maaz Alam | Portfolio',
    description:
      'Browse production projects by Syed Maaz Alam: SmartPOS, SmartCricket, real estate platforms, and mobile APKs built in React, TypeScript & Firebase.',
    path: '/projects',
    ogType: 'website',
  },
  blog: {
    title: 'Blog | Syed Maaz Alam — Web Developer',
    description:
      'Web development articles by Syed Maaz Alam: real estate websites, POS systems, React, Tailwind, and freelance development in Lahore, Pakistan.',
    path: '/blog',
    ogType: 'website',
  },
  contact: {
    title: 'Contact Syed Maaz Alam | Hire a Web Developer',
    description:
      'Hire Syed Maaz Alam — web developer in Lahore, Pakistan. Contact via email, WhatsApp, or the form. Available for freelance and full-time projects.',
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
