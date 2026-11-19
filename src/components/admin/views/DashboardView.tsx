import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  subscribeProjects,
  subscribeServices,
  subscribeMessages,
  type ProjectItem,
  type ServiceItem,
  type MessageItem,
} from '../../../lib/firestoreService';
import {
  Mail,
  MailCheck,
  FolderGit2,
  Briefcase,
  ArrowRight,
  Sparkles,
  ExternalLink,
  Plus,
} from 'lucide-react';

export function DashboardView() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [messages, setMessages] = useState<MessageItem[]>([]);

  useEffect(() => {
    const unsub1 = subscribeProjects((p) => setProjects(p));
    const unsub2 = subscribeServices((s) => setServices(s));
    const unsub3 = subscribeMessages((m) => {
      setMessages(m);
    });

    return () => {
      unsub1();
      unsub2();
      unsub3();
    };
  }, []);

  const totalEmails = messages.length;
  const unreadEmails = messages.filter((m) => m.status === 'UNREAD').length;
  const totalProjects = projects.length;
  const totalServices = services.length;
  const recentMessages = messages.slice(0, 5);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* 1. Header Greeting & Status */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DBEAFE] dark:bg-white/10 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] mb-2 border border-[#60A5FA]/30">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Cloud Database Active</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF]">
            {getGreeting()}, Syed Maaz Alam
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Real-time control panel connected directly to Google Cloud Firestore &amp; Firebase Hosting.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/admin/projects"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-[#2563EB] hover:bg-[#2563EB]/90 text-white shadow-md shadow-[#2563EB]/25 transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Showcase Project</span>
          </Link>
        </div>
      </div>

      {/* 2. 4 Animated Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Stat 1: Total Emails */}
        <div className="rounded-3xl p-5 border border-[#60A5FA]/25 bg-white/80 dark:bg-[#0B1F3B]/70 backdrop-blur-md shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                Total Inquiries
              </span>
              <span className="text-3xl font-black text-[#0B1F3B] dark:text-[#F0F7FF] mt-1 block">
                {totalEmails}
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#DBEAFE] dark:bg-white/10 flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA]">
              <Mail className="w-6 h-6" />
            </div>
          </div>
          <div className="pt-2 border-t border-[#60A5FA]/15 flex items-center justify-between text-xs text-slate-500">
            <span>Visitor inquiries</span>
            <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">Realtime Sync</span>
          </div>
        </div>

        {/* Stat 2: Unread Emails */}
        <div className="rounded-3xl p-5 border border-[#60A5FA]/25 bg-white/80 dark:bg-[#0B1F3B]/70 backdrop-blur-md shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                Unread Messages
              </span>
              <span className="text-3xl font-black text-[#2563EB] dark:text-[#60A5FA] mt-1 block">
                {unreadEmails}
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
              <MailCheck className="w-6 h-6" />
            </div>
          </div>
          <div className="pt-2 border-t border-[#60A5FA]/15 flex items-center justify-between text-xs text-slate-500">
            <span>Pending reply</span>
            <Link to="/admin/inbox" className="font-semibold text-[#2563EB] hover:underline">
              Open Inbox &rarr;
            </Link>
          </div>
        </div>

        {/* Stat 3: Projects */}
        <div className="rounded-3xl p-5 border border-[#60A5FA]/25 bg-white/80 dark:bg-[#0B1F3B]/70 backdrop-blur-md shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                Showcase Projects
              </span>
              <span className="text-3xl font-black text-[#0B1F3B] dark:text-[#F0F7FF] mt-1 block">
                {totalProjects}
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#DBEAFE] dark:bg-white/10 flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA]">
              <FolderGit2 className="w-6 h-6" />
            </div>
          </div>
          <div className="pt-2 border-t border-[#60A5FA]/15 flex items-center justify-between text-xs text-slate-500">
            <span>POS &amp; Mobile APKs</span>
            <Link to="/admin/projects" className="font-semibold text-[#2563EB] hover:underline">
              Manage &rarr;
            </Link>
          </div>
        </div>

        {/* Stat 4: Services */}
        <div className="rounded-3xl p-5 border border-[#60A5FA]/25 bg-white/80 dark:bg-[#0B1F3B]/70 backdrop-blur-md shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                Active Offerings
              </span>
              <span className="text-3xl font-black text-[#0B1F3B] dark:text-[#F0F7FF] mt-1 block">
                {totalServices}
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#DBEAFE] dark:bg-white/10 flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA]">
              <Briefcase className="w-6 h-6" />
            </div>
          </div>
          <div className="pt-2 border-t border-[#60A5FA]/15 flex items-center justify-between text-xs text-slate-500">
            <span>Core capabilities</span>
            <Link to="/admin/services" className="font-semibold text-[#2563EB] hover:underline">
              View &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* 3. Recent Inquiries Feed & Quick Actions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Recent Messages List */}
        <div className="lg:col-span-2 rounded-3xl p-6 border border-[#60A5FA]/25 bg-white/80 dark:bg-[#0B1F3B]/70 backdrop-blur-md shadow-sm space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-[#60A5FA]/15">
            <div>
              <h2 className="text-base font-bold text-[#0B1F3B] dark:text-[#F0F7FF]">
                Recent Visitor Messages
              </h2>
              <p className="text-xs text-slate-500">Inquiries submitted from your live portfolio</p>
            </div>
            <Link
              to="/admin/inbox"
              className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline"
            >
              View all ({messages.length}) &rarr;
            </Link>
          </div>

          {recentMessages.length === 0 ? (
            <div className="py-12 text-center text-slate-400">
              <Mail className="w-10 h-10 mx-auto text-[#60A5FA]/50 mb-2" />
              <p className="text-sm font-semibold">No Inquiries Yet</p>
              <p className="text-xs text-slate-500 mt-1">
                Messages sent via the public contact form will appear here instantly.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentMessages.map((msg) => (
                <Link
                  key={msg.id}
                  to="/admin/inbox"
                  className="flex items-start justify-between p-3.5 rounded-2xl border border-[#60A5FA]/15 hover:border-[#2563EB]/40 bg-white/40 dark:bg-white/5 transition group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#2563EB]/15 text-[#2563EB] dark:text-[#60A5FA] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      {msg.name?.charAt(0) || 'V'}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-xs text-[#0B1F3B] dark:text-[#F0F7FF]">
                          {msg.name}
                        </span>
                        {msg.status === 'UNREAD' && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#2563EB] text-white">
                            New
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 truncate max-w-sm sm:max-w-md">
                        {msg.subject || msg.message}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono shrink-0">Open &rarr;</span>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Right 1 Col: Quick Links & Media Control */}
        <div className="rounded-3xl p-6 border border-[#60A5FA]/25 bg-white/80 dark:bg-[#0B1F3B]/70 backdrop-blur-md shadow-sm space-y-4">
          <h2 className="text-base font-bold text-[#0B1F3B] dark:text-[#F0F7FF] pb-3 border-b border-[#60A5FA]/15">
            Quick Actions
          </h2>

          <div className="space-y-2.5">
            <Link
              to="/admin/about"
              className="flex items-center justify-between p-3.5 rounded-2xl bg-white/50 dark:bg-white/5 hover:bg-[#DBEAFE]/40 border border-[#60A5FA]/20 transition group"
            >
              <div className="flex items-center gap-3">
                <Sparkles className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA]" />
                <span className="text-xs font-semibold text-[#0B1F3B] dark:text-[#F0F7FF]">
                  Update Portrait Image
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition" />
            </Link>

            <Link
              to="/admin/projects"
              className="flex items-center justify-between p-3.5 rounded-2xl bg-white/50 dark:bg-white/5 hover:bg-[#DBEAFE]/40 border border-[#60A5FA]/20 transition group"
            >
              <div className="flex items-center gap-3">
                <FolderGit2 className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA]" />
                <span className="text-xs font-semibold text-[#0B1F3B] dark:text-[#F0F7FF]">
                  Manage Project Cards
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition" />
            </Link>

            <Link
              to="/admin/services"
              className="flex items-center justify-between p-3.5 rounded-2xl bg-white/50 dark:bg-white/5 hover:bg-[#DBEAFE]/40 border border-[#60A5FA]/20 transition group"
            >
              <div className="flex items-center gap-3">
                <Briefcase className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA]" />
                <span className="text-xs font-semibold text-[#0B1F3B] dark:text-[#F0F7FF]">
                  Edit Bento Services
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition" />
            </Link>

            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3.5 rounded-2xl bg-[#2563EB]/10 hover:bg-[#2563EB]/20 border border-[#2563EB]/30 transition group text-[#2563EB] dark:text-[#60A5FA]"
            >
              <div className="flex items-center gap-3">
                <ExternalLink className="w-4 h-4" />
                <span className="text-xs font-semibold">View Live Website</span>
              </div>
              <span className="text-xs font-mono">Open &rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
