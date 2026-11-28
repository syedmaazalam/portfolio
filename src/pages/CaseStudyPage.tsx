import { Link, useParams } from 'react-router-dom';
import { ChevronRight, ArrowRight, CheckCircle2, ExternalLink, Layers } from 'lucide-react';
import { PublicLayout } from '../components/PublicLayout';
import { SEOHead } from '../components/SEOHead';
import { CASE_STUDIES } from '../data/caseStudies';
import { buildBreadcrumbSchema, buildSoftwareApplicationSchema } from '../lib/structuredData';
import NotFoundPage from './NotFoundPage';

export default function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const study = CASE_STUDIES.find((c) => c.slug === slug);

  if (!study) {
    return <NotFoundPage />;
  }

  return (
    <PublicLayout>
      <SEOHead
        title={`${study.shortTitle} | Syed Maaz Alam`}
        description={study.summary.slice(0, 158)}
        path={`/projects/${study.slug}`}
        schemas={[
          buildSoftwareApplicationSchema({
            name: study.shortTitle,
            description: study.summary,
            slug: study.slug,
            category: study.applicationCategory,
            operatingSystem: study.operatingSystem,
            url: study.liveUrl,
          }),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Projects', path: '/projects' },
            { name: study.shortTitle, path: `/projects/${study.slug}` },
          ]),
        ]}
      />

      <article className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-mono text-[#0B1F3B]/70 dark:text-[#F0F7FF]/70 mb-6 flex-wrap">
          <Link to="/" className="hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/projects" className="hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]">Projects</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">{study.shortTitle}</span>
        </nav>

        <header className={`rounded-3xl bg-gradient-to-br ${study.gradient} text-white p-8 sm:p-10 mb-10 shadow-xl`}>
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono mb-4">
            <span className="px-3 py-1 rounded-full bg-white/15 border border-white/20">
              {study.category}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/15 border border-white/20">
              Client: {study.client}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/15 border border-white/20">
              Timeline: {study.timeline}
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4">
            {study.title}
          </h1>
          <p className="text-sm sm:text-base text-white/90 leading-relaxed mb-6">
            {study.summary}
          </p>
          {study.liveUrl && (
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0B1F3B] font-bold text-xs hover:bg-[#DBEAFE] transition-colors"
            >
              <span>Visit Live Deployment</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </header>

        <div className="space-y-8 text-[#0B1F3B]/85 dark:text-[#F0F7FF]/85 leading-relaxed">
          <section className="rounded-3xl glass-card border border-[#DBEAFE] dark:border-[#60A5FA]/20 p-8">
            <h2 className="text-xl font-bold text-[#0B1F3B] dark:text-[#F0F7FF] mb-3">The Problem</h2>
            <p>{study.problem}</p>
          </section>

          <section className="rounded-3xl glass-card border border-[#DBEAFE] dark:border-[#60A5FA]/20 p-8">
            <h2 className="text-xl font-bold text-[#0B1F3B] dark:text-[#F0F7FF] mb-3">Engineering Solution</h2>
            <p className="mb-5">{study.solution}</p>
            <h3 className="text-base font-bold text-[#0B1F3B] dark:text-[#F0F7FF] mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA]" />
              System Architecture Highlights
            </h3>
            <ul className="space-y-2 text-sm">
              {study.architecture.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-3xl glass-card border border-[#DBEAFE] dark:border-[#60A5FA]/20 p-8">
            <h2 className="text-xl font-bold text-[#0B1F3B] dark:text-[#F0F7FF] mb-4">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {study.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-[#DBEAFE] dark:bg-[#2563EB]/25 text-[#1D4ED8] dark:text-[#60A5FA]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          <section className="rounded-3xl glass-card border border-[#DBEAFE] dark:border-[#60A5FA]/20 p-8">
            <h2 className="text-xl font-bold text-[#0B1F3B] dark:text-[#F0F7FF] mb-4">Measurable Results</h2>
            <ul className="space-y-2.5 text-sm">
              {study.results.map((res) => (
                <li key={res} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span className="font-medium">{res}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="rounded-3xl bg-gradient-to-r from-[#0B1F3B] to-[#1E3A8A] text-white p-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
            <div>
              <h2 className="text-xl font-bold mb-1">Need a similar solution built?</h2>
              <p className="text-xs sm:text-sm text-white/80">
                Work directly with Syed Maaz Alam — web developer in Lahore, Pakistan.
              </p>
            </div>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-full bg-white text-[#0B1F3B] font-bold text-xs hover:bg-[#DBEAFE] transition-colors inline-flex items-center gap-2 shrink-0"
            >
              <span>Contact Syed Maaz Alam</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </article>
    </PublicLayout>
  );
}
