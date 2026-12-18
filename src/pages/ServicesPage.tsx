import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  HardDrive,
  Smartphone,
  Globe,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
import { PublicLayout } from '../components/PublicLayout';
import { SEOHead } from '../components/SEOHead';
import { Testimonials } from '../components/Testimonials';
import { PAGE_META } from '../lib/seoConfig';
import { SERVICE_FAQS } from '../data/portfolioContent';
import {
  buildBreadcrumbSchema,
  buildFAQSchema,
  buildProfessionalServiceSchema,
} from '../lib/structuredData';

const SERVICE_OFFERINGS = [
  {
    icon: Building2,
    title: 'Real Estate Websites in Lahore & Pakistan',
    priceRange: 'PKR 120,000 – 250,000',
    turnaround: '3–4 Weeks',
    description:
      'Custom DHA Lahore & Bahria Town property portals built by a real estate website developer. Engineered to convert mobile Google traffic into direct WhatsApp inquiries.',
    deliverables: [
      'Marla, Kanal & Sq. Ft. unit filtering & search',
      'One-tap WhatsApp inquiry buttons per listing',
      'Agent admin portal to publish & mark plots sold',
      'Local SEO schema & sub-2s mobile load speed',
    ],
    tech: ['React 19', 'TypeScript', 'Firebase', 'Static SEO'],
  },
  {
    icon: HardDrive,
    title: 'POS Software in Pakistan & Brick Kiln ERP',
    priceRange: 'PKR 150,000 – 350,000',
    turnaround: '4–6 Weeks',
    description:
      'Zero-downtime pharmacy POS software in Lahore, retail billing, and brick kiln ERP (bhatta software). Reliable offline billing software with barcode scanning and thermal receipt printing.',
    deliverables: [
      'IndexedDB / SQLite local-first storage with cloud sync',
      '58mm & 80mm ESC/POS thermal receipt printing',
      'Customer credit (khata) & supplier ledger reports',
      'Desktop Web + Android APK companion builds',
    ],
    tech: ['React', 'Capacitor', 'SQLite', 'IndexedDB'],
  },
  {
    icon: Smartphone,
    title: 'Android App Development (Flutter & Capacitor)',
    priceRange: 'PKR 90,000 – 220,000',
    turnaround: '3–5 Weeks',
    description:
      'Built by an Android app developer in Lahore using Flutter & Capacitor mobile app development—delivering 60fps performance, hardware camera/barcode APIs, and offline persistence.',
    deliverables: [
      'Signed release APK & Play Store bundle',
      'Offline state hydration & real-time Firestore sync',
      'PDF invoice & image summary card exports',
      'Responsive UI tested on budget Android phones',
    ],
    tech: ['Capacitor', 'Flutter', 'Firebase', 'TypeScript'],
  },
  {
    icon: Globe,
    title: 'Custom Business Websites, React/Next.js & SEO',
    priceRange: 'PKR 45,000 – 180,000',
    turnaround: '1–3 Weeks',
    description:
      'Custom business websites in Lahore and SaaS platforms engineered by a React, Next.js, TypeScript, Firebase, and technical SEO developer for 90+ Lighthouse Core Web Vitals.',
    deliverables: [
      'Static pre-rendered HTML for instant Google indexing',
      'JSON-LD structured data, sitemap & Search Console setup',
      'Dark/Light mode UI & custom admin control panel',
      'Firebase / Vercel deployment with SSL HTTPS',
    ],
    tech: ['React 19', 'Next.js', 'Tailwind CSS', 'Node.js'],
  },
];

const RELATED_GUIDES = [
  {
    title: 'React, Next.js & Firebase Development in Lahore',
    path: '/blog/react-nextjs-firebase-developer-lahore',
  },
  {
    title: 'Pharmacy & Retail POS Software in Pakistan',
    path: '/blog/pharmacy-retail-pos-software-pakistan',
  },
  {
    title: 'Android, Flutter & Capacitor App Development in Lahore',
    path: '/blog/android-flutter-capacitor-app-developer-lahore',
  },
  {
    title: 'Hire a Remote Full-Stack Developer from Pakistan',
    path: '/blog/hire-remote-full-stack-developer-pakistan',
  },
];

export default function ServicesPage() {
  const meta = PAGE_META.services;
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <PublicLayout>
      <SEOHead
        title={meta.title}
        description={meta.description}
        path={meta.path}
        schemas={[
          buildProfessionalServiceSchema(true),
          buildFAQSchema(SERVICE_FAQS),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
          ]),
        ]}
      />

      <div className="pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-mono text-[#0B1F3B]/70 dark:text-[#F0F7FF]/70 mb-6">
          <Link to="/" className="hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">Services</span>
        </nav>

        <header className="max-w-3xl mb-14">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF] mb-4">
            Web Development Services by Syed Maaz Alam — Lahore, Pakistan
          </h1>
          <p className="text-base sm:text-lg text-[#0B1F3B]/80 dark:text-[#F0F7FF]/80 leading-relaxed">
            Transparent engineering services by a React, Next.js, TypeScript &amp; Firebase developer in Lahore—serving real estate agencies, retail pharmacies, brick kilns, startups, and international teams hiring remote full-stack developers in Pakistan.
          </p>
        </header>

        <section aria-label="Service Offerings" className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {SERVICE_OFFERINGS.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="rounded-3xl glass-card border border-[#DBEAFE] dark:border-[#60A5FA]/20 p-8 flex flex-col justify-between shadow-sm hover:border-[#60A5FA] transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-[#DBEAFE] dark:bg-[#2563EB]/25 text-[#1D4ED8] dark:text-[#60A5FA] flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="text-right">
                      <span className="block text-xs font-mono font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
                        {service.priceRange}
                      </span>
                      <span className="text-[11px] text-[#0B1F3B]/70 dark:text-[#F0F7FF]/70 font-mono">
                        Turnaround: {service.turnaround}
                      </span>
                    </div>
                  </div>

                  <h2 className="text-xl font-bold text-[#0B1F3B] dark:text-[#F0F7FF] mb-3">
                    {service.title}
                  </h2>
                  <p className="text-sm text-[#0B1F3B]/80 dark:text-[#F0F7FF]/80 leading-relaxed mb-5">
                    {service.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {service.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-xs sm:text-sm text-[#0B1F3B]/85 dark:text-[#F0F7FF]/85">
                        <CheckCircle2 className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#DBEAFE] dark:border-[#60A5FA]/15 flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex flex-wrap gap-1.5">
                    {service.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#DBEAFE]/70 dark:bg-white/10 text-[#0B1F3B] dark:text-[#F0F7FF]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA] hover:underline"
                  >
                    <span>Get Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </section>

        {/* FAQ Section with FAQPage Schema */}
        <section aria-labelledby="faq-heading" className="max-w-3xl mx-auto mb-16">
          <h2 id="faq-heading" className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3B] dark:text-[#F0F7FF] mb-6 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {SERVICE_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl glass-card border border-[#DBEAFE] dark:border-[#60A5FA]/20 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#0B1F3B] dark:text-[#F0F7FF]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#0B1F3B]/80 dark:text-[#F0F7FF]/80 leading-relaxed border-t border-[#DBEAFE]/60 dark:border-[#60A5FA]/15 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Related Engineering Guides */}
        <section aria-labelledby="guides-heading" className="max-w-4xl mx-auto mb-16">
          <h2 id="guides-heading" className="text-xl sm:text-2xl font-bold text-[#0B1F3B] dark:text-[#F0F7FF] mb-5 text-center">
            Related Engineering Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {RELATED_GUIDES.map((guide) => (
              <Link
                key={guide.path}
                to={guide.path}
                className="rounded-2xl glass-card border border-[#DBEAFE] dark:border-[#60A5FA]/20 px-5 py-4 flex items-center justify-between gap-3 text-sm font-semibold text-[#0B1F3B] dark:text-[#F0F7FF] hover:border-[#60A5FA] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors"
              >
                <span>{guide.title}</span>
                <ArrowRight className="w-4 h-4 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" />
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-[#0B1F3B] to-[#1E3A8A] text-white p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h2 className="text-2xl font-bold mb-2">Ready to Start Your Project?</h2>
            <p className="text-sm text-white/80">
              Discuss your real estate website, POS system, or full-stack platform directly with Syed Maaz Alam.
            </p>
          </div>
          <Link
            to="/contact"
            className="px-7 py-3.5 rounded-full bg-white text-[#0B1F3B] font-bold text-xs sm:text-sm hover:bg-[#DBEAFE] transition-colors shrink-0 inline-flex items-center gap-2"
          >
            <span>Get a Free Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <Testimonials />
    </PublicLayout>
  );
}
