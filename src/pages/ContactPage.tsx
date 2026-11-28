import { Link } from 'react-router-dom';
import { ChevronRight, MessageCircle, Mail, MapPin, Clock } from 'lucide-react';
import { PublicLayout } from '../components/PublicLayout';
import { SEOHead } from '../components/SEOHead';
import { Contact } from '../components/Contact';
import { IDENTITY, PAGE_META } from '../lib/seoConfig';
import { buildBreadcrumbSchema } from '../lib/structuredData';

export default function ContactPage() {
  const meta = PAGE_META.contact;

  return (
    <PublicLayout>
      <SEOHead
        title={meta.title}
        description={meta.description}
        path={meta.path}
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />

      <div className="pt-28 pb-6 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-mono text-[#0B1F3B]/70 dark:text-[#F0F7FF]/70 mb-6">
          <Link to="/" className="hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">Contact</span>
        </nav>

        <header className="max-w-3xl mb-10">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF] mb-4">
            Contact Syed Maaz Alam — Hire a Web Developer in Lahore
          </h1>
          <p className="text-base sm:text-lg text-[#0B1F3B]/80 dark:text-[#F0F7FF]/80 leading-relaxed mb-6">
            Available for freelance real estate websites, offline POS software, Android APKs, and full-stack engineering roles in Lahore, across Pakistan, and remotely worldwide.
          </p>

          {/* Direct Action Pills: WhatsApp + Email + Canonical NAP */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={IDENTITY.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-md transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href={`mailto:${IDENTITY.email}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B1F3B] hover:bg-[#1D4ED8] dark:bg-[#2563EB] text-white text-xs sm:text-sm font-bold shadow-md transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>{IDENTITY.email}</span>
            </a>
            <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white dark:bg-white/10 border border-[#DBEAFE] dark:border-[#60A5FA]/20 text-xs font-mono text-[#0B1F3B] dark:text-[#F0F7FF]">
              <MapPin className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" />
              {IDENTITY.location.formatted}
            </span>
            <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white dark:bg-white/10 border border-[#DBEAFE] dark:border-[#60A5FA]/20 text-xs font-mono text-[#0B1F3B] dark:text-[#F0F7FF]">
              <Clock className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" />
              Replies within 24h
            </span>
          </div>
        </header>
      </div>

      <Contact />
    </PublicLayout>
  );
}
