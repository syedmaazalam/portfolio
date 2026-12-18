export interface CaseStudy {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  client: string;
  timeline: string;
  summary: string;
  problem: string;
  solution: string;
  architecture: string[];
  techStack: string[];
  results: string[];
  liveUrl?: string;
  operatingSystem: string;
  applicationCategory: string;
  gradient: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'real-estate-platform',
    title: 'Real Estate Property Portal & Lead Engine — Case Study by Syed Maaz Alam',
    shortTitle: 'Lahore Real Estate Portal & CRM',
    category: 'Real Estate Web Development',
    client: 'DHA & Bahria Town Property Agencies',
    timeline: '4 Weeks',
    summary:
      'High-speed property dealer website in Pakistan engineered for DHA Lahore and Bahria Town real estate agencies with Marla/Kanal converters, interactive society filters, instant WhatsApp lead capture, and local SEO schema.',
    problem:
      'Most real estate websites in DHA Lahore and Bahria Town suffer from heavy WordPress templates, 6-second mobile load times, broken property filters, and poor Google indexing—causing agencies to lose high-intent buyers to aggregators.',
    solution:
      'Syed Maaz Alam architected a custom property dealer website for agencies in Pakistan using React, TypeScript, and Firebase with static pre-rendering, instant client-side filtering by society/phase/price/marla, lazy-loaded WebP property galleries, and one-tap WhatsApp inquiry routing.',
    architecture: [
      'Static HTML pre-rendered property category pages for instant Googlebot indexing',
      'Real-time Firestore inventory sync with agent admin portal',
      'LocalBusiness + RealEstateListing JSON-LD structured data',
      'Sub-1.5s Largest Contentful Paint on 4G mobile networks in Pakistan',
    ],
    techStack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Firebase Firestore', 'Static Pre-rendering', 'JSON-LD SEO'],
    results: [
      '95+ Mobile Lighthouse Performance & 100 SEO Score',
      '2.3x increase in direct WhatsApp & form property inquiries',
      'Zero CMS plugin bloat or recurring theme license fees',
      'Ranked page-1 for local society & agency property keywords',
    ],
    operatingSystem: 'Web (Mobile & Desktop)',
    applicationCategory: 'BusinessApplication',
    gradient: 'from-[#0B1F3B] via-[#1E3A8A] to-[#2563EB]',
  },
  {
    slug: 'smartpos',
    title: 'SmartPOS Offline-First Enterprise Retail POS — Case Study by Syed Maaz Alam',
    shortTitle: 'SmartPOS — Offline Retail & Enterprise POS',
    category: 'Point of Sale & ERP',
    client: 'Supermarkets & Retail Chains (Lahore)',
    timeline: '6 Weeks',
    summary:
      'Zero-latency offline billing software in Pakistan—deployed across SmartPOS retail counters and pharmacy POS software in Lahore—engineered with React, IndexedDB, SQLite, and ESC/POS thermal receipt printing.',
    problem:
      'Cloud-only retail and pharmacy POS software in Lahore stalls completely whenever store Wi-Fi drops, leaving queues at checkout counters and risking lost invoices, missed expiry checks, or duplicate stock deductions.',
    solution:
      'Built offline billing software for retailers and dispensaries in Pakistan—storing product catalogs, barcode indices, and customer credit ledgers locally in IndexedDB/SQLite with background delta sync and direct 58mm/80mm ESC/POS printing.',
    architecture: [
      'Sub-50ms hardware barcode scanner listener & instant SKU lookup',
      'Local-first IndexedDB + SQLite persistence layer with conflict-free sync',
      'Native Capacitor Android APK & Desktop Electron/Browser support',
      'Shift reconciliation, low-stock alerts, and thermal receipt templating',
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Capacitor', 'IndexedDB', 'SQLite', 'ESC/POS'],
    results: [
      '15+ active retail & pharmacy production deployments',
      '99.9% billing uptime even during full ISP outages',
      'Checkout time reduced by 40% via keyboard & barcode shortcuts',
      '500K+ local ledger transactions processed with zero data loss',
    ],
    operatingSystem: 'Android, Windows, Web',
    applicationCategory: 'BusinessApplication',
    gradient: 'from-[#0B1F3B] via-[#1E40AF] to-[#2563EB]',
  },
  {
    slug: 'smartcricket',
    title: 'SmartCricket Live Score Hub & Android Scorer — Case Study by Syed Maaz Alam',
    shortTitle: 'SmartCricket Live Platform & APK Hub',
    category: 'Sports Tech & Mobile APK',
    client: 'SmartCricket Tournaments',
    timeline: '5 Weeks',
    summary:
      'Real-time cricket broadcasting web app paired with an offline-capable Capacitor mobile app (Android scorer APK) and instant match graphic exports.',
    problem:
      'Local tournament organizers needed a reliable offline Android scorer app that works on dusty grounds while broadcasting ball-by-ball updates and DLS targets to spectators online.',
    solution:
      'Developed in Lahore as a dual-app ecosystem: a Capacitor mobile app (Android scorer APK) that saves every ball locally and syncs to Cloud Firestore, paired with a reactive React 19 live broadcast portal.',
    architecture: [
      'Real-time Firestore snapshot listeners for sub-second live scorecards',
      'Offline ball-by-ball state machine with undo/redo & DLS calculator',
      'One-click exportable PNG match summary cards via html2canvas',
      'Dedicated Firebase Hosting APK distribution portal',
    ],
    techStack: ['React 19', 'TypeScript', 'Capacitor Android', 'Firebase Firestore', 'Framer Motion', 'Tailwind CSS'],
    results: [
      'Deployed live at smartcricket-website.web.app',
      '60fps mobile scoring experience on budget Android devices',
      'Instant automated match summary posters for social sharing',
      '100% match data preservation across intermittent cellular networks',
    ],
    liveUrl: 'https://smartcricket-website.web.app',
    operatingSystem: 'Android, Web',
    applicationCategory: 'SportsApplication',
    gradient: 'from-[#1E3A8A] via-[#2563EB] to-[#60A5FA]',
  },
  {
    slug: 'brickpos',
    title: 'BrickPOS / Bhatta Commercial ERP — Case Study by Syed Maaz Alam',
    shortTitle: 'BrickPOS / Bhatta Commercial ERP',
    category: 'Industrial ERP',
    client: 'Building Depots & Brick Kilns (Punjab)',
    timeline: '5 Weeks',
    summary:
      'Industrial brick kiln ERP and bhatta management software for Pakistan managing raw coal/earth procurement, vehicle dispatch slips, driver payouts, and customer khata.',
    problem:
      'Without dedicated bhatta management software or offline billing software in Pakistan, industrial kiln depots tracked thousands of brick dispatches, driver advances, and credit accounts on fragile paper registers—causing billing disputes and missing inventory.',
    solution:
      'Engineered a bilingual-friendly brick kiln ERP and Capacitor mobile app with instant thermal dispatch slips, automated driver wage calculations per trip, and supplier/customer ledger exports.',
    architecture: [
      'Custom thermal dispatch & gate-pass slip generator',
      'Automated worker & driver payroll calculation engine',
      'Offline Android APK for yard supervisors without office Wi-Fi',
      'Real-time credit/udhar balance tracking with instant PDF statements',
    ],
    techStack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Capacitor', 'Embedded Storage'],
    results: [
      'Eliminated paper ledger reconciliation errors across depot shifts',
      'Instant PDF/thermal khata statements for wholesale contractors',
      'Adopted by yard staff with zero prior computer training',
    ],
    operatingSystem: 'Android, Web',
    applicationCategory: 'BusinessApplication',
    gradient: 'from-[#0B1F3B] via-[#2563EB] to-[#60A5FA]',
  },
];
