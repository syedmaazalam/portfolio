import { Link } from 'react-router-dom';
import { CheckCircle2, GraduationCap, MapPin, Code2, Award, ArrowRight, ChevronRight } from 'lucide-react';
import { PublicLayout } from '../components/PublicLayout';
import { SEOHead } from '../components/SEOHead';
import { IDENTITY, PAGE_META } from '../lib/seoConfig';
import { buildBreadcrumbSchema } from '../lib/structuredData';

export default function AboutPage() {
  const meta = PAGE_META.about;

  return (
    <PublicLayout>
      <SEOHead
        title={meta.title}
        description={meta.description}
        path={meta.path}
        ogType="profile"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ]}
      />

      <article className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-mono text-[#0B1F3B]/70 dark:text-[#F0F7FF]/70 mb-6">
          <Link to="/" className="hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">About Syed Maaz Alam</span>
        </nav>

        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DBEAFE] dark:bg-[#2563EB]/25 text-[#1D4ED8] dark:text-[#60A5FA] text-xs font-mono font-semibold">
              <MapPin className="w-3.5 h-3.5" />
              {IDENTITY.location.formatted}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF] leading-tight">
              About Syed Maaz Alam — Web Developer in Lahore, Pakistan
            </h1>
            <p className="text-base sm:text-lg text-[#0B1F3B]/80 dark:text-[#F0F7FF]/80 leading-relaxed">
              React, Next.js &amp; TypeScript developer at UET Lahore specializing in real estate websites, offline POS software, Android apps, and Firebase platforms.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B1F3B] hover:bg-[#1D4ED8] dark:bg-[#2563EB] text-white text-xs font-semibold shadow-md transition-colors"
              >
                <span>Hire Syed Maaz Alam</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white dark:bg-white/10 border border-[#DBEAFE] dark:border-[#60A5FA]/30 text-[#0B1F3B] dark:text-[#F0F7FF] text-xs font-semibold"
              >
                <span>View Case Studies</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden p-2.5 bg-gradient-to-tr from-[#2563EB]/30 to-[#DBEAFE] dark:to-[#0B1F3B] shadow-xl border border-[#60A5FA]/40">
              <picture>
                <source srcSet="/syed-maaz-alam.avif" type="image/avif" />
                <source srcSet="/syed-maaz-alam.webp" type="image/webp" />
                <img
                  src="/syed-maaz-alam.jpg"
                  alt="Syed Maaz Alam - Web Developer in Lahore, Pakistan"
                  width={420}
                  height={480}
                  className="w-full h-80 sm:h-96 object-cover object-top rounded-2xl"
                />
              </picture>
            </div>
          </div>
        </header>

        {/* 300+ Word Structured SEO Bio Content */}
        <div className="space-y-10 text-[#0B1F3B]/85 dark:text-[#F0F7FF]/85 leading-relaxed">
          <section className="rounded-3xl glass-card border border-[#DBEAFE] dark:border-[#60A5FA]/20 p-8">
            <h2 className="text-2xl font-bold text-[#0B1F3B] dark:text-[#F0F7FF] mb-3">Who I Am</h2>
            <p className="mb-3">
              I am <strong>Syed Maaz Alam</strong> (also known professionally as <strong>Maaz Alam</strong>), a <strong>React, TypeScript, and Firebase developer in Lahore, Pakistan</strong>. Over the past five years, I have engineered fast, reliable software for businesses across Pakistan and international companies looking to{' '}
              <Link to="/blog/hire-remote-full-stack-developer-pakistan" className="text-[#1D4ED8] dark:text-[#60A5FA] underline underline-offset-4">
                hire a remote full-stack developer from Pakistan
              </Link>
              .
            </p>
            <p>
              Whether you need a custom business website in Lahore, a <strong>real estate website developer</strong> for DHA Lahore &amp; Bahria Town property portals, or offline billing software that keeps running without Wi-Fi, I take projects from architecture and UI design through deployment and technical SEO.
            </p>
          </section>

          <section className="rounded-3xl glass-card border border-[#DBEAFE] dark:border-[#60A5FA]/20 p-8">
            <h2 className="text-2xl font-bold text-[#0B1F3B] dark:text-[#F0F7FF] mb-3">What I Build</h2>
            <p className="mb-4">
              As a <strong>Next.js and TypeScript developer in Pakistan</strong>, my production work spans four core areas tailored for commercial impact:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] shrink-0 mt-1" />
                <span><strong>DHA Lahore &amp; Bahria Town Property Portals:</strong> Custom real estate websites with Marla/Kanal converters, WhatsApp leads, and local SEO.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] shrink-0 mt-1" />
                <span><strong>POS Software in Pakistan &amp; Brick Kiln ERP:</strong> SmartPOS,{' '}
                  <Link to="/blog/pharmacy-retail-pos-software-pakistan" className="text-[#1D4ED8] dark:text-[#60A5FA] underline underline-offset-4">
                    pharmacy POS software in Lahore
                  </Link>
                  , and BrickPOS bhatta software with thermal printing &amp; SQLite sync.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] shrink-0 mt-1" />
                <span><strong>Android App Development (Lahore):</strong>{' '}
                  <Link to="/blog/android-flutter-capacitor-app-developer-lahore" className="text-[#1D4ED8] dark:text-[#60A5FA] underline underline-offset-4">
                    Flutter &amp; Capacitor mobile app development
                  </Link>{' '}
                  for smooth 60fps performance on budget Android devices.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] shrink-0 mt-1" />
                <span><strong>Custom Business Websites &amp; Web Platforms:</strong>{' '}
                  <Link to="/blog/react-nextjs-firebase-developer-lahore" className="text-[#1D4ED8] dark:text-[#60A5FA] underline underline-offset-4">
                    React, Next.js, TypeScript &amp; Firebase apps
                  </Link>{' '}
                  engineered by a technical SEO developer.</span>
              </li>
            </ul>
          </section>

          <section className="rounded-3xl glass-card border border-[#DBEAFE] dark:border-[#60A5FA]/20 p-8">
            <div className="flex items-center gap-2.5 mb-3">
              <Code2 className="w-6 h-6 text-[#1D4ED8] dark:text-[#60A5FA]" />
              <h2 className="text-2xl font-bold text-[#0B1F3B] dark:text-[#F0F7FF]">My Skills &amp; Tech Stack</h2>
            </div>
            <p className="mb-4">
              Every custom business website and application I ship is built on battle-tested technologies chosen for maintainability and Core Web Vitals: React 19, TypeScript, Next.js, Vite, Tailwind CSS, Node.js, Firebase (Auth, Firestore, Hosting), IndexedDB, SQLite, Capacitor Android, Flutter, and technical SEO workflows (static pre-rendering &amp; JSON-LD structured data).
            </p>
          </section>

          <section className="rounded-3xl glass-card border border-[#DBEAFE] dark:border-[#60A5FA]/20 p-8">
            <div className="flex items-center gap-2.5 mb-3">
              <GraduationCap className="w-6 h-6 text-[#1D4ED8] dark:text-[#60A5FA]" />
              <h2 className="text-2xl font-bold text-[#0B1F3B] dark:text-[#F0F7FF]">Education — UET Lahore</h2>
            </div>
            <p>
              I am pursuing my Bachelor of Science in <strong>Computer Science at the University of Engineering and Technology (UET), Lahore</strong>—one of Pakistan&apos;s premier engineering institutions. Combining rigorous CS fundamentals in data structures, databases, and systems engineering with hands-on freelance client work allows me to architect software that scales reliably under real-world pressure.
            </p>
          </section>

          <section className="rounded-3xl bg-gradient-to-br from-[#0B1F3B] to-[#1E3A8A] text-white p-8 shadow-xl">
            <div className="flex items-center gap-2.5 mb-3">
              <Award className="w-6 h-6 text-[#60A5FA]" />
              <h2 className="text-2xl font-bold">Why Hire Maaz Alam</h2>
            </div>
            <p className="text-white/85 mb-6">
              With 15+ production POS deployments, 99.9% uptime across offline-resilient systems, and a strict focus on mobile-first Google Lighthouse scores (90+), you work directly with the engineer building your product—no agency bloat or recycled templates.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/services"
                className="px-6 py-2.5 rounded-full bg-white text-[#0B1F3B] font-semibold text-xs hover:bg-[#DBEAFE] transition-colors"
              >
                Explore Services &amp; Pricing
              </Link>
              <Link
                to="/contact"
                className="px-6 py-2.5 rounded-full bg-[#2563EB] text-white font-semibold text-xs hover:bg-[#1D4ED8] transition-colors"
              >
                Start Your Project
              </Link>
            </div>
          </section>
        </div>
      </article>
    </PublicLayout>
  );
}
