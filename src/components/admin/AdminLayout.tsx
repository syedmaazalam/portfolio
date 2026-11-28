import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../../lib/firebase';
import { subscribeMessages } from '../../lib/firestoreService';
import { ThemeToggle } from '../ThemeToggle';
import {
  LayoutDashboard,
  Inbox,
  FolderGit2,
  Briefcase,
  Quote,
  User,
  Share2,
  BadgeDollarSign,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Terminal,
  ChevronRight,
  ChevronLeft,
  Bell,
} from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
  { label: 'Inbox', path: '/admin/inbox', icon: Inbox, hasBadge: true },
  { label: 'Projects', path: '/admin/projects', icon: FolderGit2 },
  { label: 'Services', path: '/admin/services', icon: Briefcase },
  { label: 'Testimonials', path: '/admin/testimonials', icon: Quote },
  { label: 'About', path: '/admin/about', icon: User },
  { label: 'Social', path: '/admin/social', icon: Share2 },
  { label: 'Pricing', path: '/admin/pricing', icon: BadgeDollarSign },
  { label: 'Settings', path: '/admin/settings', icon: Settings },
];

export function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [authChecked, setAuthChecked] = useState(false);
  const [userEmail, setUserEmail] = useState('');

  // 1. Auth Protection Listener (Dual-mode: Firebase Auth & Master Session)
  useEffect(() => {
    const sessionStr = localStorage.getItem('sma_admin_session');
    if (sessionStr) {
      try {
        const session = JSON.parse(sessionStr);
        if (session && session.email) {
          setUserEmail(session.email);
          setAuthChecked(true);
          return;
        }
      } catch {
        // invalid JSON, fall through
      }
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserEmail(user.email || 'imaazaalam@gmail.com');
        setAuthChecked(true);
      } else {
        const checkAgain = localStorage.getItem('sma_admin_session');
        if (checkAgain) {
          try {
            const parsed = JSON.parse(checkAgain);
            setUserEmail(parsed.email || 'imaazaalam@gmail.com');
            setAuthChecked(true);
            return;
          } catch {
            // fall through
          }
        }
        navigate('/admin/login');
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  // 2. Real-time Unread Inquiries Listener
  useEffect(() => {
    const unsubscribe = subscribeMessages((msgs) => {
      const unread = msgs.filter((m) => m.status === 'UNREAD').length;
      setUnreadCount(unread);
    });
    return () => unsubscribe();
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = async () => {
    localStorage.removeItem('sma_admin_session');
    try {
      await signOut(auth);
    } catch {
      // ignore
    }
    navigate('/admin/login');
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#0B1F3B] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-3 border-[#2563EB] border-t-transparent rounded-full animate-spin" />
          <span className="text-xs text-[#60A5FA] font-mono tracking-wider">Verifying Session...</span>
        </div>
      </div>
    );
  }

  const currentNav = NAV_ITEMS.find((item) =>
    item.path === '/admin' ? location.pathname === '/admin' : location.pathname.startsWith(item.path)
  );

  return (
    <div className="min-h-screen bg-[#F0F7FF] dark:bg-[#0B1F3B] text-[#0B1F3B] dark:text-[#F0F7FF] flex transition-colors duration-300">
      {/* ============================================================== */}
      {/* DESKTOP SIDEBAR                                                */}
      {/* ============================================================== */}
      <aside
        className={`hidden md:flex flex-col justify-between shrink-0 bg-[#0B1F3B] text-white border-r border-[#60A5FA]/20 transition-all duration-300 z-30 sticky top-0 h-screen ${
          sidebarCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div>
          {/* Logo & Collapse button */}
          <div className="h-16 flex items-center justify-between px-5 border-b border-white/10">
            <Link to="/admin" className="flex items-center gap-3 overflow-hidden">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#2563EB] to-[#60A5FA] p-0.5 shadow-md shadow-[#2563EB]/40 shrink-0">
                <div className="w-full h-full rounded-[14px] bg-[#0B1F3B] flex items-center justify-center">
                  <Terminal className="w-5 h-5 text-[#60A5FA]" />
                </div>
              </div>
              {!sidebarCollapsed && (
                <div className="flex flex-col leading-none">
                  <span className="font-bold text-sm tracking-tight text-white whitespace-nowrap">
                    Syed Maaz Alam
                  </span>
                  <span className="text-[11px] text-[#60A5FA] font-mono mt-1 whitespace-nowrap">
                    Systems Admin
                  </span>
                </div>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="text-slate-400 hover:text-white p-1.5 rounded-xl hover:bg-white/5 transition"
              title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="p-3 space-y-1.5 mt-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.path === '/admin'
                  ? location.pathname === '/admin'
                  : location.pathname.startsWith(item.path);

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  title={sidebarCollapsed ? item.label : undefined}
                  className={`relative flex items-center gap-3.5 px-3.5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 group ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-300 hover:text-white hover:bg-[#60A5FA]/10'
                  }`}
                >
                  {/* Motion Shared Layout Active Pill */}
                  {isActive && (
                    <motion.div
                      layoutId="sidebar-active-pill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#2563EB] to-[#2563EB]/95 shadow-lg shadow-[#2563EB]/35 z-0 pointer-events-none"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 400, damping: 32 }
                      }
                    >
                      <div className="absolute inset-0 rounded-full bg-[#60A5FA]/20 blur-[1px]" />
                    </motion.div>
                  )}

                  <Icon
                    className={`relative z-10 w-4 h-4 shrink-0 transition-colors duration-200 group-hover:scale-105 ${
                      isActive ? 'text-white' : 'text-[#60A5FA] group-hover:text-white'
                    }`}
                  />
                  {!sidebarCollapsed && (
                    <span
                      className={`relative z-10 truncate flex-1 transition-colors duration-200 ${
                        isActive ? 'text-white font-semibold' : 'text-slate-300 group-hover:text-white'
                      }`}
                    >
                      {item.label}
                    </span>
                  )}

                  {item.hasBadge && unreadCount > 0 && (
                    <span
                      className={`relative z-10 text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0 transition-colors ${
                        isActive ? 'bg-white text-[#2563EB]' : 'bg-[#2563EB] text-white shadow-xs'
                      }`}
                    >
                      {unreadCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Bottom: Return to Public Site & Sign Out */}
        <div className="p-3 border-t border-white/10 space-y-2">
          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-3.5 py-2 rounded-full text-xs text-slate-400 hover:text-white hover:bg-white/5 transition"
          >
            <ExternalLink className="w-4 h-4 text-[#60A5FA] shrink-0" />
            {!sidebarCollapsed && <span>View public end</span>}
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2 rounded-full text-xs text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!sidebarCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* ============================================================== */}
      {/* MOBILE DRAWER                                                  */}
      {/* ============================================================== */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#0B1F3B]/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 280 }}
              className="relative z-10 w-72 max-w-[80vw] bg-[#0B1F3B] text-white h-full flex flex-col justify-between p-5 border-r border-[#60A5FA]/20 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-2xl bg-[#2563EB] flex items-center justify-center text-white">
                      <Terminal className="w-4 h-4 text-[#60A5FA]" />
                    </div>
                    <div>
                      <span className="font-bold text-sm block">Syed Maaz Alam</span>
                      <span className="text-[11px] text-[#60A5FA] font-mono">Systems Admin</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <ThemeToggle />
                    <button
                      type="button"
                      onClick={() => setMobileMenuOpen(false)}
                      className="p-1 rounded-xl text-slate-400 hover:text-white"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <nav className="space-y-1">
                  {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive =
                      item.path === '/admin'
                        ? location.pathname === '/admin'
                        : location.pathname.startsWith(item.path);

                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`relative flex items-center justify-between px-3.5 py-2.5 rounded-full text-sm font-medium transition-colors duration-200 group ${
                          isActive
                            ? 'text-white'
                            : 'text-slate-300 hover:text-white hover:bg-[#60A5FA]/10'
                        }`}
                      >
                        {/* Motion Shared Layout Active Pill in Mobile Drawer */}
                        {isActive && (
                          <motion.div
                            layoutId="mobile-sidebar-active-pill"
                            className="absolute inset-0 rounded-full bg-gradient-to-r from-[#2563EB] to-[#2563EB]/95 shadow-md shadow-[#2563EB]/35 z-0 pointer-events-none"
                            transition={
                              shouldReduceMotion
                                ? { duration: 0 }
                                : { type: 'spring', stiffness: 400, damping: 32 }
                            }
                          >
                            <div className="absolute inset-0 rounded-full bg-[#60A5FA]/20 blur-[1px]" />
                          </motion.div>
                        )}

                        <div className="relative z-10 flex items-center gap-3">
                          <Icon
                            className={`w-4 h-4 transition-colors ${
                              isActive ? 'text-white' : 'text-[#60A5FA] group-hover:text-white'
                            }`}
                          />
                          <span
                            className={`transition-colors ${
                              isActive ? 'text-white font-semibold' : 'text-slate-300 group-hover:text-white'
                            }`}
                          >
                            {item.label}
                          </span>
                        </div>
                        {item.hasBadge && unreadCount > 0 && (
                          <span
                            className={`relative z-10 text-[11px] font-bold px-2 py-0.5 rounded-full transition-colors ${
                              isActive ? 'bg-white text-[#2563EB]' : 'bg-[#2563EB] text-white'
                            }`}
                          >
                            {unreadCount}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2">
                <Link
                  to="/"
                  target="_blank"
                  className="flex items-center gap-2 text-xs text-slate-400 hover:text-white px-2 py-1.5"
                >
                  <ExternalLink className="w-4 h-4 text-[#60A5FA]" />
                  <span>View public end</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2 text-xs text-rose-400 hover:text-rose-300 px-2 py-1.5"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ============================================================== */}
      {/* MAIN CONTENT AREA                                              */}
      {/* ============================================================== */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* TOPBAR */}
        <header className="h-16 px-4 sm:px-8 border-b border-[#60A5FA]/20 bg-white/75 dark:bg-[#0B1F3B]/80 backdrop-blur-xl sticky top-0 z-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-[#DBEAFE]/50 dark:hover:bg-white/5"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              <Link to="/admin" className="hover:text-[#2563EB] dark:hover:text-[#60A5FA] font-medium transition">
                Admin
              </Link>
              {currentNav && currentNav.path !== '/admin' && (
                <>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  <span className="font-semibold text-[#0B1F3B] dark:text-[#F0F7FF]">{currentNav.label}</span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#DBEAFE]/80 hover:bg-[#DBEAFE] dark:bg-white/10 dark:hover:bg-white/15 text-[#2563EB] dark:text-[#60A5FA] border border-[#60A5FA]/30 transition shadow-sm"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">View public end</span>
            </Link>

            {/* Topbar Theme Toggle */}
            <ThemeToggle className="shrink-0" />

            <Link
              to="/admin/inbox"
              className="relative p-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-[#DBEAFE]/40 dark:hover:bg-white/5 transition"
              title="View Inbox"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" />
              )}
            </Link>

            <div className="flex items-center gap-2 pl-2 border-l border-[#60A5FA]/20">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#2563EB] to-[#60A5FA] p-0.5 shadow-sm">
                <div className="w-full h-full rounded-full bg-[#0B1F3B] flex items-center justify-center text-white text-xs font-bold">
                  SM
                </div>
              </div>
              <span className="hidden lg:inline text-xs font-medium text-slate-600 dark:text-slate-300">
                {userEmail}
              </span>
            </div>
          </div>
        </header>

        {/* Page Content View Area */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
