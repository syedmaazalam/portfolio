import { Link } from 'react-router-dom';
import { Home, ArrowRight } from 'lucide-react';
import { PublicLayout } from '../components/PublicLayout';
import { SEOHead } from '../components/SEOHead';
import { PAGE_META } from '../lib/seoConfig';

export default function NotFoundPage() {
  const meta = PAGE_META.notFound;

  return (
    <PublicLayout>
      <SEOHead
        title={meta.title}
        description={meta.description}
        path={meta.path}
        noindex={true}
      />

      <section className="pt-36 pb-28 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#DBEAFE] dark:bg-[#2563EB]/25 text-[#1D4ED8] dark:text-[#60A5FA] font-mono font-extrabold text-2xl mb-6">
          404
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0B1F3B] dark:text-[#F0F7FF] mb-4">
          Page Not Found — Syed Maaz Alam
        </h1>
        <p className="text-base text-[#0B1F3B]/75 dark:text-[#F0F7FF]/75 mb-8 leading-relaxed">
          The page you are looking for might have moved or does not exist. Explore Syed Maaz Alam&apos;s portfolio, services, engineering blog, or reach out directly.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B1F3B] hover:bg-[#1D4ED8] dark:bg-[#2563EB] text-white text-xs font-bold shadow-md transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-white dark:bg-white/10 border border-[#DBEAFE] dark:border-[#60A5FA]/30 text-xs font-semibold"
          >
            <span>Services</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-white dark:bg-white/10 border border-[#DBEAFE] dark:border-[#60A5FA]/30 text-xs font-semibold"
          >
            <span>Projects</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-white dark:bg-white/10 border border-[#DBEAFE] dark:border-[#60A5FA]/30 text-xs font-semibold"
          >
            <span>Contact</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
