export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  projectType: string;
  quote: string;
  rating: number;
  location: string;
}

export const SERVICE_FAQS: ServiceFAQ[] = [
  {
    question: 'How much does a website cost in Pakistan with Syed Maaz Alam?',
    answer:
      'A custom responsive business or portfolio website in Pakistan starts around PKR 45,000–75,000 ($180–$300), while full-stack real estate portals with map search, agent dashboards, and SEO range from PKR 120,000–250,000 ($450–$950). Enterprise offline-first POS and custom SaaS suites are quoted by scope.',
  },
  {
    question: 'Do you build real estate websites in Lahore and across Pakistan?',
    answer:
      'Yes. I build custom real estate websites for agencies and property dealers in DHA Lahore, Bahria Town, Gulberg, Islamabad, and Karachi. Features include interactive plot/house filters, area/marla/kanal search, WhatsApp lead buttons, agent portals, and local SEO structure.',
  },
  {
    question: 'Can you build a POS or web application that works offline?',
    answer:
      'Yes. Offline-first architecture is my core specialty. Using React, TypeScript, IndexedDB, and SQLite with Capacitor, your POS or inventory system keeps billing and printing thermal receipts even if the internet disconnects, then syncs automatically when back online.',
  },
  {
    question: 'How long does it take to build a full-stack web application?',
    answer:
      'A high-converting landing or agency website takes 1–2 weeks. A custom real estate portal or full-stack web application with admin dashboard takes 3–5 weeks. Every build includes Core Web Vitals optimization, mobile-first UI, and technical SEO.',
  },
  {
    question: 'Do you provide ongoing maintenance, hosting setup, and SEO support?',
    answer:
      'Yes. Every project includes Firebase, Vercel, or VPS deployment setup, Google Search Console indexing, sitemap submission, and optional monthly maintenance for speed, security, and content updates.',
  },
];

export const CLIENT_TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Hamza Tariq',
    role: 'Managing Director',
    company: 'Al-Noor Associates (DHA Lahore)',
    projectType: 'Real Estate Website & Lead Portal',
    quote:
      'Syed Maaz Alam rebuilt our property agency website from scratch. Page loads dropped under 1.5 seconds on mobile, and direct WhatsApp inquiries from Google search doubled within six weeks.',
    rating: 5,
    location: 'Lahore, Pakistan',
  },
  {
    id: 't-2',
    name: 'Usman Sheikh',
    role: 'Owner',
    company: 'CarePlus Pharmacy & Mart',
    projectType: 'Offline-First POS System',
    quote:
      'Internet outages used to freeze our billing counter. Maaz Alam engineered an offline-first React and SQLite POS with instant 80mm thermal receipt printing and batch expiry alerts. Zero downtime since launch.',
    rating: 5,
    location: 'Lahore, Pakistan',
  },
  {
    id: 't-3',
    name: 'Bilal Chaudhry',
    role: 'Operations Lead',
    company: 'Chaudhry Bricks & Depot',
    projectType: 'BrickPOS Commercial ERP',
    quote:
      'Having vehicle dispatch slips, driver ledgers, and customer khata in one Android & desktop app transformed how we run our kiln depot. Clean interface and fast local support.',
    rating: 5,
    location: 'Punjab, Pakistan',
  },
  {
    id: 't-4',
    name: 'Zainab Raza',
    role: 'Product Manager',
    company: 'SmartCricket Live',
    projectType: 'Real-Time Sports Web App & APK',
    quote:
      'Maaz delivered both the real-time Firebase web broadcast hub and the Capacitor Android scorer APK ahead of schedule. Handles live ball-by-ball updates smoothly on low-end phones.',
    rating: 5,
    location: 'Remote, Pakistan',
  },
];
