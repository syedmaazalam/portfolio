import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight, ExternalLink, Layers } from 'lucide-react';
import { PublicLayout } from '../components/PublicLayout';
import { SEOHead } from '../components/SEOHead';
import { Projects } from '../components/Projects';
import { PAGE_META } from '../lib/seoConfig';
import { CASE_STUDIES } from '../data/caseStudies';
import { buildBreadcrumbSchema } from '../lib/structuredData';

export default function ProjectsPage() {
  const meta = PAGE_META.projects;

  return (
    <PublicLayout>
      <SEOHead
        title={meta.title}
        description={meta.description}
        path={meta.path}
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Projects', path: '/projects' },
          ]),
        ]}
      />

      <div className="pt-28 pb-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-mono text-[#0B1F3B]/70 dark:text-[#F0F7FF]/70 mb-6">
          <Link to="/" className="hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">Projects &amp; Case Studies</span>
        </nav>

        <header className="max-w-3xl mb-12">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF] mb-4">
            Projects by Syed Maaz Alam — Portfolio &amp; Case Studies
          </h1>
          <p className="text-base sm:text-lg text-[#0B1F3B]/80 dark:text-[#F0F7FF]/80 leading-relaxed">
            Production systems engineered in Lahore, Pakistan: real estate property portals, offline-first POS software, Android mobile APKs, and full-stack web platforms.
          </p>
        </header>

        {/* Featured Deep-Dive Case Studies */}
        <section aria-labelledby="case-studies-heading" className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <Layers className="w-5 h-5 text-[#1D4ED8] dark:text-[#60A5FA]" />
            <h2 id="case-studies-heading" className="text-2xl font-bold text-[#0B1F3B] dark:text-[#F0F7FF]">
              Engineering Case Studies
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CASE_STUDIES.map((cs) => (
              <article
                key={cs.slug}
                className="rounded-3xl glass-card border border-[#DBEAFE] dark:border-[#60A5FA]/20 p-7 flex flex-col justify-between shadow-sm hover:border-[#60A5FA] transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#DBEAFE] dark:bg-[#2563EB]/25 text-[#1D4ED8] dark:text-[#60A5FA]">
                      {cs.category}
                    </span>
                    <span className="text-xs font-mono text-[#0B1F3B]/70 dark:text-[#F0F7FF]/70">
                      {cs.timeline}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#0B1F3B] dark:text-[#F0F7FF] mb-2">
                    {cs.shortTitle}
                  </h3>
                  <p className="text-sm text-[#0B1F3B]/80 dark:text-[#F0F7FF]/80 leading-relaxed mb-4">
                    {cs.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {cs.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#DBEAFE]/60 dark:bg-white/10 text-[#0B1F3B] dark:text-[#F0F7FF]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#DBEAFE] dark:border-[#60A5FA]/15 flex items-center justify-between">
                  <Link
                    to={`/projects/${cs.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#1D4ED8] dark:text-[#60A5FA] hover:underline"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  {cs.liveUrl && (
                    <a
                      href={cs.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono text-[#0B1F3B]/75 dark:text-[#F0F7FF]/75 hover:text-[#1D4ED8]"
                    >
                      <span>Live</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* Dynamic Interactive Showcase from Firestore */}
      <Projects />
    </PublicLayout>
  );
}
