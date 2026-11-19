import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sparkles, Send, Shield } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'

const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [activeSection, setActiveSection] = useState('hero')
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30)

      // Active section spy
      const sections = navLinks.map((link) => link.href.substring(1))
      const scrollPosition = window.scrollY + 200

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i])
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMobileMenuOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="fixed top-5 left-0 right-0 z-40 flex justify-center px-4 pointer-events-none">
      {/* Floating Pill Nav Container */}
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-auto flex items-center justify-between gap-2 px-3 py-2 rounded-full transition-all duration-300 ${
          scrolled
            ? 'glass-nav shadow-[0_12px_36px_rgba(11,31,59,0.12)] border border-[#DBEAFE] dark:border-[#60A5FA]/20'
            : 'bg-white/80 dark:bg-[#0B1F3B]/80 backdrop-blur-md border border-[#DBEAFE]/80 dark:border-[#60A5FA]/20 shadow-[0_4px_20px_rgba(11,31,59,0.06)]'
        }`}
      >
        {/* Brand / Logo */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="flex items-center gap-2.5 pl-2 pr-2 text-[#0B1F3B] dark:text-[#F0F7FF] font-semibold text-sm tracking-tight group"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#0B1F3B] flex items-center justify-center text-white font-extrabold text-xs shadow-sm ring-2 ring-[#60A5FA]/30 group-hover:scale-105 transition-transform tracking-tight">
            SMA
          </div>
          <span className="hidden sm:inline font-bold tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF]">
            Syed Maaz Alam
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <ul className="hidden md:flex items-center gap-1 list-none m-0 p-0">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1)
            return (
              <li key={link.name} className="relative">
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`relative block px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    isActive
                      ? 'text-[#2563EB] dark:text-[#60A5FA] font-semibold'
                      : 'text-[#0B1F3B]/80 dark:text-[#F0F7FF]/80 hover:text-[#2563EB] dark:hover:text-[#60A5FA]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 bg-[#DBEAFE]/80 dark:bg-[#2563EB]/25 rounded-full -z-10 border border-[#60A5FA]/30"
                    />
                  )}
                  {link.name}
                </a>
              </li>
            )
          })}
        </ul>

        {/* CTA Button & Admin Link */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <ThemeToggle />

          <Link
            to="/admin"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] bg-[#DBEAFE]/80 hover:bg-[#DBEAFE] dark:bg-white/10 dark:hover:bg-white/15 border border-[#60A5FA]/30 transition-all shadow-sm"
            title="Open Admin Dashboard"
          >
            <Shield className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
            <span>Admin</span>
          </Link>

          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="relative inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold text-white bg-[#0B1F3B] hover:bg-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#1d4ed8] transition-colors shadow-sm overflow-hidden group"
          >
            <span className="absolute inset-0 w-full h-full animate-shimmer opacity-30 group-hover:opacity-60" />
            <Send className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            <span className="relative z-10">Get in Touch</span>
          </a>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full text-[#0B1F3B] dark:text-[#F0F7FF] hover:bg-[#DBEAFE]/60 dark:hover:bg-white/10 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto absolute top-16 left-4 right-4 p-4 rounded-3xl glass-nav border border-[#DBEAFE] dark:border-[#60A5FA]/20 shadow-xl md:hidden"
          >
            <ul className="flex flex-col gap-1 list-none m-0 p-0">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1)
                return (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className={`flex items-center justify-between px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#DBEAFE] dark:bg-[#2563EB]/25 text-[#2563EB] dark:text-[#60A5FA] font-semibold'
                          : 'text-[#0B1F3B] dark:text-[#F0F7FF] hover:bg-[#DBEAFE]/40 dark:hover:bg-white/5'
                      }`}
                    >
                      <span>{link.name}</span>
                      {isActive && <Sparkles className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />}
                    </a>
                  </li>
                )
              })}
            </ul>

            <div className="pt-3 mt-2 border-t border-[#DBEAFE]/60 dark:border-white/10">
              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-2xl text-xs font-bold text-white bg-[#2563EB] shadow-md shadow-[#2563EB]/25"
              >
                <Shield className="w-4 h-4" />
                <span>Open Admin Panel</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
