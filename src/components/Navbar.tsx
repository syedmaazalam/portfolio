import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Send, Shield } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

const navLinks = [
  { name: 'Home', to: '/' },
  { name: 'About', to: '/about' },
  { name: 'Projects', to: '/projects' },
  { name: 'Services', to: '/services' },
  { name: 'Blog', to: '/blog' },
  { name: 'Contact', to: '/contact' },
];

export function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const isRouteActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname === to || location.pathname.startsWith(`${to}/`);
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-40 flex justify-center px-4 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto flex items-center justify-between gap-2 px-3 py-2 rounded-full transition-all duration-300 ${
          scrolled
            ? 'glass-nav shadow-[0_12px_36px_rgba(11,31,59,0.12)] border border-[#DBEAFE] dark:border-[#60A5FA]/20'
            : 'bg-white/90 dark:bg-[#0B1F3B]/90 backdrop-blur-md border border-[#DBEAFE]/80 dark:border-[#60A5FA]/20 shadow-[0_4px_20px_rgba(11,31,59,0.06)]'
        }`}
      >
        {/* Brand / Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 pl-2 pr-2 text-[#0B1F3B] dark:text-[#F0F7FF] font-semibold text-sm tracking-tight group"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#0B1F3B] flex items-center justify-center text-white font-extrabold text-xs shadow-sm ring-2 ring-[#60A5FA]/30 group-hover:scale-105 transition-transform tracking-tight">
            SMA
          </div>
          <span className="hidden sm:inline font-bold tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF]">
            Syed Maaz Alam
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <ul className="hidden md:flex items-center gap-1 list-none m-0 p-0">
          {navLinks.map((link) => {
            const active = isRouteActive(link.to);
            return (
              <li key={link.name} className="relative">
                <Link
                  to={link.to}
                  aria-current={active ? 'page' : undefined}
                  className={`relative block px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#DBEAFE] dark:bg-[#2563EB]/25 text-[#1D4ED8] dark:text-[#60A5FA] font-semibold border border-[#60A5FA]/30'
                      : 'text-[#0B1F3B]/85 dark:text-[#F0F7FF]/85 hover:text-[#2563EB] dark:hover:text-[#60A5FA]'
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          <Link
            to="/admin"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA] bg-[#DBEAFE]/80 hover:bg-[#DBEAFE] dark:bg-white/10 dark:hover:bg-white/15 border border-[#60A5FA]/30 transition-all shadow-sm"
            title="Open Admin Dashboard"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Admin</span>
          </Link>

          <Link
            to="/contact"
            className="relative inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold text-white bg-[#0B1F3B] hover:bg-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#1d4ed8] transition-colors shadow-sm overflow-hidden group"
          >
            <Send className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            <span>Hire Me</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full text-[#0B1F3B] dark:text-[#F0F7FF] hover:bg-[#DBEAFE]/60 dark:hover:bg-white/10 transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto absolute top-16 left-4 right-4 p-4 rounded-3xl glass-nav border border-[#DBEAFE] dark:border-[#60A5FA]/20 shadow-xl md:hidden">
          <ul className="flex flex-col gap-1 list-none m-0 p-0">
            {navLinks.map((link) => {
              const active = isRouteActive(link.to);
              return (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#DBEAFE] dark:bg-[#2563EB]/30 text-[#1D4ED8] dark:text-[#60A5FA] font-semibold'
                        : 'text-[#0B1F3B] dark:text-[#F0F7FF] hover:bg-[#DBEAFE]/50 dark:hover:bg-white/10'
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-2xl text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:bg-[#DBEAFE]/50 dark:hover:bg-white/10"
              >
                Admin Portal
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
