import { useState, useEffect, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Edit2,
  Trash2,
  ArrowUp,
  ArrowDown,
  Globe,
  ExternalLink,
  CheckCircle2,
  X,
  Eye,
} from 'lucide-react';
import { subscribeSettings, saveSettings } from '../../../lib/firestoreService';

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  icon: 'linkedin' | 'github' | 'twitter' | 'youtube' | 'globe' | 'mail';
  order: number;
  published: boolean;
}

const DEFAULT_LINKS: SocialLink[] = [
  {
    id: 'link-1',
    platform: 'LinkedIn',
    url: 'https://www.linkedin.com/in/syed-maaz-alam-3aa0173a3?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    icon: 'linkedin',
    order: 0,
    published: true,
  },
  {
    id: 'link-2',
    platform: 'GitHub',
    url: 'https://github.com/syedmaazalam',
    icon: 'github',
    order: 1,
    published: true,
  },
  {
    id: 'link-3',
    platform: 'Portfolio Website',
    url: 'https://syedmaazalam.firebaseapp.com',
    icon: 'globe',
    order: 2,
    published: true,
  },
];

function RenderSocialIcon({ icon, className = 'w-4 h-4' }: { icon: string; className?: string }) {
  switch (icon) {
    case 'linkedin':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.62 1.62 0 1 0 0-3.24 1.62 1.62 0 0 0 0 3.24m1.4 9.74v-8.37H5.06v8.37h2.8z" />
        </svg>
      );
    case 'github':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
        </svg>
      );
    default:
      return <Globe className={className} />;
  }
}

export function SocialView() {
  const [links, setLinks] = useState<SocialLink[]>([]);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLink, setEditingLink] = useState<SocialLink | null>(null);
  const [platform, setPlatform] = useState('');
  const [url, setUrl] = useState('');
  const [icon, setIcon] = useState<SocialLink['icon']>('linkedin');
  const [published, setPublished] = useState(true);

  useEffect(() => {
    const unsub = subscribeSettings((data) => {
      if (data.social_links_json) {
        try {
          const parsed = JSON.parse(data.social_links_json);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setLinks(parsed.sort((a: SocialLink, b: SocialLink) => a.order - b.order));
            return;
          }
        } catch {}
      }
      setLinks(DEFAULT_LINKS);
    });
    return () => unsub();
  }, []);

  const persistLinks = async (updated: SocialLink[]) => {
    setSaving(true);
    try {
      await saveSettings({
        social_links_json: JSON.stringify(updated),
        linkedin_url: updated.find((l) => l.icon === 'linkedin')?.url || '',
        github_url: updated.find((l) => l.icon === 'github')?.url || '',
      });
      setToast('Saved and live on the public end');
      setTimeout(() => setToast(null), 3000);
    } finally {
      setSaving(false);
    }
  };

  const handleOpenAdd = () => {
    setEditingLink(null);
    setPlatform('');
    setUrl('');
    setIcon('linkedin');
    setPublished(true);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (link: SocialLink) => {
    setEditingLink(link);
    setPlatform(link.platform);
    setUrl(link.url);
    setIcon(link.icon);
    setPublished(link.published);
    setIsModalOpen(true);
  };

  const handleSaveModal = async (e: FormEvent) => {
    e.preventDefault();
    if (!platform.trim() || !url.trim()) return;

    let updated: SocialLink[];
    if (editingLink) {
      updated = links.map((l) =>
        l.id === editingLink.id ? { ...l, platform: platform.trim(), url: url.trim(), icon, published } : l
      );
    } else {
      const newL: SocialLink = {
        id: `link-${Date.now()}`,
        platform: platform.trim(),
        url: url.trim(),
        icon,
        order: links.length,
        published,
      };
      updated = [...links, newL];
    }
    setLinks(updated);
    setIsModalOpen(false);
    await persistLinks(updated);
  };

  const handleToggle = async (link: SocialLink) => {
    const updated = links.map((l) => (l.id === link.id ? { ...l, published: !l.published } : l));
    setLinks(updated);
    await persistLinks(updated);
  };

  const handleMove = async (index: number, dir: 'up' | 'down') => {
    const target = dir === 'up' ? index - 1 : index + 1;
    if (target < 0 || target >= links.length) return;
    const copy = [...links];
    const temp = copy[index];
    copy[index] = copy[target];
    copy[target] = temp;
    const reordered = copy.map((l, i) => ({ ...l, order: i }));
    setLinks(reordered);
    await persistLinks(reordered);
  };

  const handleDelete = async (id: string) => {
    const filtered = links.filter((l) => l.id !== id).map((l, i) => ({ ...l, order: i }));
    setLinks(filtered);
    await persistLinks(filtered);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-[#60A5FA]/20">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF]">
            Social Profiles & Links
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage your developer handles, channels, and outward professional profiles.
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1d4ed8] shadow-sm transition"
        >
          <Plus className="w-4 h-4" />
          Add Social Link
        </button>
      </div>

      {toast && (
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Live Preview */}
      <div className="p-6 rounded-2xl bg-white/70 dark:bg-[#0B1F3B]/50 border border-[#60A5FA]/20 shadow-sm">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#60A5FA]/20">
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-[#2563EB]" />
            <h3 className="text-sm font-semibold text-[#0B1F3B] dark:text-[#F0F7FF]">Live Public Preview</h3>
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            {links.filter((l) => l.published).length} links visible
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {links
            .filter((l) => l.published)
            .map((l) => (
              <a
                key={l.id}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-[#0B1F3B] border border-[#60A5FA]/30 hover:border-[#2563EB] text-xs font-medium text-[#0B1F3B] dark:text-[#F0F7FF] shadow-xs hover:-translate-y-0.5 transition"
              >
                <RenderSocialIcon icon={l.icon} className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>{l.platform}</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>
            ))}
        </div>
      </div>

      {/* Links List */}
      <div className="overflow-hidden rounded-2xl border border-[#60A5FA]/25 bg-white/70 dark:bg-[#0B1F3B]/50 backdrop-blur-md">
        <table className="w-full text-left text-sm text-[#0B1F3B] dark:text-[#F0F7FF]">
          <thead className="bg-[#DBEAFE]/40 dark:bg-white/[0.03] text-xs font-semibold uppercase text-slate-500 border-b border-[#60A5FA]/20">
            <tr>
              <th className="px-5 py-3.5 w-20 text-center">Order</th>
              <th className="px-5 py-3.5">Platform</th>
              <th className="px-5 py-3.5">Target URL</th>
              <th className="px-5 py-3.5 w-28 text-center">Status</th>
              <th className="px-5 py-3.5 w-28 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#60A5FA]/15">
            {links.map((row, idx) => (
              <tr key={row.id} className="hover:bg-[#DBEAFE]/25 transition-colors">
                <td className="px-5 py-3.5 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <button
                      onClick={() => handleMove(idx, 'up')}
                      disabled={idx === 0 || saving}
                      className="p-1 rounded hover:bg-[#DBEAFE] disabled:opacity-30"
                    >
                      <ArrowUp className="w-3.5 h-3.5 text-slate-500" />
                    </button>
                    <button
                      onClick={() => handleMove(idx, 'down')}
                      disabled={idx === links.length - 1 || saving}
                      className="p-1 rounded hover:bg-[#DBEAFE] disabled:opacity-30"
                    >
                      <ArrowDown className="w-3.5 h-3.5 text-slate-500" />
                    </button>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <RenderSocialIcon icon={row.icon} className="w-4 h-4 text-[#2563EB]" />
                    <span className="font-semibold text-xs sm:text-sm">{row.platform}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-xs font-mono text-[#2563EB] truncate max-w-xs">{row.url}</td>
                <td className="px-5 py-3.5 text-center">
                  <button
                    onClick={() => handleToggle(row)}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      row.published
                        ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {row.published ? 'Live' : 'Hidden'}
                  </button>
                </td>
                <td className="px-5 py-3.5 text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      onClick={() => handleOpenEdit(row)}
                      className="p-1.5 rounded-lg hover:bg-[#DBEAFE]/50 text-slate-600"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(row.id)}
                      className="p-1.5 rounded-lg hover:bg-rose-500/10 text-rose-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-[#0B1F3B]/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative z-10 w-full max-w-md rounded-2xl bg-white dark:bg-[#0B1F3B] border border-[#60A5FA]/30 p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#60A5FA]/20 mb-4">
                <h3 className="text-base font-bold text-[#0B1F3B] dark:text-[#F0F7FF]">
                  {editingLink ? 'Edit Link' : 'Add Link'}
                </h3>
                <button onClick={() => setIsModalOpen(false)}>
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <form onSubmit={handleSaveModal} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Platform Name</label>
                  <input
                    type="text"
                    required
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value)}
                    placeholder="e.g. LinkedIn"
                    className="w-full h-10 px-3.5 rounded-xl border border-[#60A5FA]/30 text-sm bg-white dark:bg-[#0B1F3B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Target URL</label>
                  <input
                    type="url"
                    required
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full h-10 px-3.5 rounded-xl border border-[#60A5FA]/30 text-sm font-mono bg-white dark:bg-[#0B1F3B]"
                  />
                </div>
                <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#60A5FA]/20">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 text-xs rounded-xl border"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#2563EB] text-white"
                  >
                    Save Link
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
