import { Link } from 'react-router-dom'
import { ArrowUp, Heart, Shield } from 'lucide-react'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-[#DBEAFE] dark:border-[#60A5FA]/20 bg-[#F0F7FF] dark:bg-[#0B1F3B] text-[#0B1F3B] dark:text-[#F0F7FF] transition-colors duration-200">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        {/* Brand & Tagline */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#2563EB] to-[#60A5FA] flex items-center justify-center text-white text-xs font-mono font-bold shadow-sm">
            SMA
          </div>
          <div>
            <span className="font-bold text-sm tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF] block">
              Syed Maaz Alam
            </span>
            <span className="text-xs text-[#0B1F3B]/60 dark:text-[#F0F7FF]/60 font-mono">
              Software Engineer • Full-Stack &amp; Mobile
            </span>
          </div>
        </div>

        {/* Center Credits */}
        <div className="text-xs text-[#0B1F3B]/70 dark:text-[#F0F7FF]/70 flex items-center gap-1.5 font-medium">
          <span>Crafted with</span>
          <Heart className="w-3.5 h-3.5 text-[#2563EB] fill-[#2563EB]" />
          <span>by Syed Maaz Alam</span>
        </div>

        {/* Right side: Admin Link, Copyright & Back to Top */}
        <div className="flex items-center gap-4">
          <Link
            to="/admin"
            className="text-[11px] font-mono text-[#0B1F3B]/50 dark:text-[#F0F7FF]/50 hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors flex items-center gap-1"
            title="Admin Dashboard"
          >
            <Shield className="w-3 h-3" />
            <span>Admin</span>
          </Link>

          <span className="text-xs text-[#0B1F3B]/60 dark:text-[#F0F7FF]/60 font-mono">
            &copy; {CURRENT_YEAR} Syed Maaz Alam. All rights reserved.
          </span>
          <button
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="w-8 h-8 rounded-full bg-white dark:bg-white/10 border border-[#DBEAFE] dark:border-[#60A5FA]/20 text-[#0B1F3B] dark:text-[#F0F7FF] hover:text-[#2563EB] hover:border-[#60A5FA] flex items-center justify-center shadow-sm transition-all hover:-translate-y-0.5"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}
