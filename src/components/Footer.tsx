import { Link } from 'react-router-dom';
import { ArrowUp, Heart, Shield, MapPin, Mail } from 'lucide-react';
import { IDENTITY } from '../lib/seoConfig';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-[#DBEAFE] dark:border-[#60A5FA]/20 bg-[#F0F7FF] dark:bg-[#0B1F3B] text-[#0B1F3B] dark:text-[#F0F7FF] transition-colors duration-200">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Brand & Canonical NAP */}
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#2563EB] to-[#60A5FA] flex items-center justify-center text-white text-xs font-mono font-bold shadow-sm">
                SMA
              </div>
              <div>
                <span className="font-bold text-sm tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF] block">
                  {IDENTITY.fullName}
                </span>
                <span className="text-xs text-[#0B1F3B]/75 dark:text-[#F0F7FF]/75 font-mono">
                  {IDENTITY.roleHeadline}
                </span>
              </div>
            </div>
            <p className="text-xs text-[#0B1F3B]/75 dark:text-[#F0F7FF]/75 leading-relaxed pt-1">
              Computer Science student at UET Lahore &amp; full-stack developer building real estate websites, offline POS systems, and mobile apps.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#0B1F3B]/75 dark:text-[#F0F7FF]/75 pt-1">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                {IDENTITY.location.formatted}
              </span>
              <a
                href={`mailto:${IDENTITY.email}`}
                className="inline-flex items-center gap-1 hover:text-[#2563EB] dark:hover:text-[#60A5FA]"
              >
                <Mail className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                {IDENTITY.email}
              </a>
            </div>
          </div>

          {/* Internal Site Navigation Links */}
          <nav aria-label="Footer Navigation" className="grid grid-cols-2 gap-2 text-xs font-medium">
            <Link to="/" className="text-[#0B1F3B]/80 dark:text-[#F0F7FF]/80 hover:text-[#2563EB] dark:hover:text-[#60A5FA] py-1">
              Home
            </Link>
            <Link to="/about" className="text-[#0B1F3B]/80 dark:text-[#F0F7FF]/80 hover:text-[#2563EB] dark:hover:text-[#60A5FA] py-1">
              About Maaz Alam
            </Link>
            <Link to="/projects" className="text-[#0B1F3B]/80 dark:text-[#F0F7FF]/80 hover:text-[#2563EB] dark:hover:text-[#60A5FA] py-1">
              Projects &amp; Case Studies
            </Link>
            <Link to="/services" className="text-[#0B1F3B]/80 dark:text-[#F0F7FF]/80 hover:text-[#2563EB] dark:hover:text-[#60A5FA] py-1">
              Web Development Services
            </Link>
            <Link to="/blog" className="text-[#0B1F3B]/80 dark:text-[#F0F7FF]/80 hover:text-[#2563EB] dark:hover:text-[#60A5FA] py-1">
              Engineering Blog
            </Link>
            <Link to="/contact" className="text-[#0B1F3B]/80 dark:text-[#F0F7FF]/80 hover:text-[#2563EB] dark:hover:text-[#60A5FA] py-1">
              Contact &amp; Hire
            </Link>
          </nav>

          {/* Profiles & Back to Top */}
          <div className="flex flex-col sm:items-end justify-between gap-4">
            <div className="flex items-center gap-3 text-xs font-semibold">
              <a
                href="https://github.com/syedmaazalam"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-full bg-white dark:bg-white/10 border border-[#DBEAFE] dark:border-[#60A5FA]/20 text-[#0B1F3B] dark:text-[#F0F7FF] hover:text-[#2563EB]"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/syed-maaz-alam-3aa0173a3"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-full bg-white dark:bg-white/10 border border-[#DBEAFE] dark:border-[#60A5FA]/20 text-[#0B1F3B] dark:text-[#F0F7FF] hover:text-[#2563EB]"
              >
                LinkedIn
              </a>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Scroll back to top"
                className="w-8 h-8 rounded-full bg-white dark:bg-white/10 border border-[#DBEAFE] dark:border-[#60A5FA]/20 text-[#0B1F3B] dark:text-[#F0F7FF] hover:text-[#2563EB] flex items-center justify-center shadow-sm transition-all hover:-translate-y-0.5"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#DBEAFE] dark:border-[#60A5FA]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#0B1F3B]/75 dark:text-[#F0F7FF]/75">
          <div className="flex items-center gap-1.5 font-medium">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-[#2563EB] fill-[#2563EB]" />
            <span>by {IDENTITY.fullName}</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/admin"
              className="text-[11px] font-mono text-[#0B1F3B]/70 dark:text-[#F0F7FF]/70 hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors flex items-center gap-1"
              title="Admin Dashboard"
            >
              <Shield className="w-3 h-3" />
              <span>Admin</span>
            </Link>
            <span className="font-mono">
              &copy; {CURRENT_YEAR} {IDENTITY.fullName}. All rights reserved.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
