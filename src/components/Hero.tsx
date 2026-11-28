import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Terminal, Database, Sparkles, Smartphone } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative min-h-[88vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#F0F7FF] dark:bg-[#0B1F3B] transition-colors duration-200"
    >
      {/* Subtle Ambient Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 -left-32 w-96 h-96 sm:w-[520px] sm:h-[520px] rounded-full bg-[#DBEAFE] dark:bg-[#1E3A8A]/30 opacity-70 blur-3xl" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 sm:w-[600px] sm:h-[600px] rounded-full bg-[#60A5FA]/30 dark:bg-[#2563EB]/20 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#DBEAFE_1px,transparent_1px),linear-gradient(to_bottom,#DBEAFE_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1E3A8A_1px,transparent_1px),linear-gradient(to_bottom,#1E3A8A_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40" />
      </div>

      {/* Decorative Tech Badges (Desktop only) */}
      <div className="absolute inset-0 pointer-events-none max-w-6xl mx-auto hidden lg:block" aria-hidden="true">
        <div className="absolute top-36 left-12 p-3.5 rounded-2xl glass-panel shadow-md border border-white dark:border-[#60A5FA]/20 text-[#1D4ED8] dark:text-[#60A5FA]">
          <Code2 className="w-6 h-6" />
        </div>
        <div className="absolute top-44 right-16 p-3.5 rounded-2xl glass-panel shadow-md border border-white dark:border-[#60A5FA]/20 text-[#0B1F3B] dark:text-[#F0F7FF]">
          <Terminal className="w-6 h-6" />
        </div>
        <div className="absolute bottom-32 left-20 p-3.5 rounded-2xl glass-panel shadow-md border border-white dark:border-[#60A5FA]/20 text-[#1D4ED8] dark:text-[#60A5FA]">
          <Smartphone className="w-6 h-6" />
        </div>
        <div className="absolute bottom-36 right-28 p-3.5 rounded-2xl glass-panel shadow-md border border-white dark:border-[#60A5FA]/20 text-[#1D4ED8] dark:text-[#60A5FA]">
          <Database className="w-6 h-6" />
        </div>
      </div>

      {/* Hero Content - Immediately visible for fast LCP */}
      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 dark:bg-white/10 border border-[#DBEAFE] dark:border-[#60A5FA]/20 shadow-sm mb-6">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2563EB] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2563EB]"></span>
          </span>
          <span className="text-xs font-semibold text-[#0B1F3B] dark:text-[#F0F7FF] tracking-tight">
            Lahore, Pakistan · Available for Freelance &amp; Full-Stack Projects
          </span>
          <Sparkles className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" />
        </div>

        <h1
          id="hero-heading"
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF] leading-[1.08] max-w-4xl"
        >
          Syed Maaz Alam —{' '}
          <span className="bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] dark:from-[#60A5FA] dark:to-[#93C5FD] bg-clip-text text-transparent">
            Web Developer in Lahore
          </span>
        </h1>

        <p className="mt-6 text-base sm:text-xl text-[#0B1F3B]/80 dark:text-[#F0F7FF]/80 max-w-2xl leading-relaxed font-normal">
          Full-Stack Developer &amp; Computer Science student at{' '}
          <strong className="font-semibold text-[#0B1F3B] dark:text-white">UET Lahore</strong>. Building high-converting{' '}
          <strong className="font-semibold text-[#0B1F3B] dark:text-white">real estate websites</strong>,{' '}
          offline-first POS systems, and modern React &amp; Firebase web applications.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link to="/projects">
            <MagneticButton className="relative inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0B1F3B] hover:bg-[#1D4ED8] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white font-semibold text-sm shadow-lg transition-colors">
              <span>View Projects &amp; Case Studies</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white dark:bg-white/10 text-[#0B1F3B] dark:text-[#F0F7FF] font-semibold text-sm border border-[#DBEAFE] dark:border-[#60A5FA]/30 hover:border-[#2563EB] shadow-sm transition-all"
          >
            <span>Hire Maaz Alam</span>
          </Link>
        </div>

        {/* Quick internal navigation */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-[#0B1F3B]/75 dark:text-[#F0F7FF]/75">
          <Link to="/about" className="hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] underline underline-offset-4">
            About &amp; UET Lahore
          </Link>
          <Link to="/services" className="hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] underline underline-offset-4">
            Services &amp; Pricing
          </Link>
          <Link to="/blog" className="hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] underline underline-offset-4">
            Engineering Blog
          </Link>
        </div>
      </div>
    </section>
  );
}
