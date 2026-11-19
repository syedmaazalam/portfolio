import { useState, useEffect, type FormEvent } from 'react';
import { subscribeAbout, saveAbout } from '../../../lib/firestoreService';
import { Save, Image as ImageIcon, RotateCcw } from 'lucide-react';

export function AboutView() {
  const [imageUrl, setImageUrl] = useState('/syed-maaz-alam.jpg');
  const [bio, setBio] = useState('');
  const [philosophy, setPhilosophy] = useState('');
  const [experienceYears, setExperienceYears] = useState(5);
  const [projectsCount, setProjectsCount] = useState(12);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const unsub = subscribeAbout((data) => {
      setImageUrl(data.imageUrl || '/syed-maaz-alam.jpg');
      setBio(data.bio || '');
      setPhilosophy(data.philosophy || '');
      setExperienceYears(data.experienceYears || 5);
      setProjectsCount(data.projectsCount || 12);
    });
    return () => unsub();
  }, []);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveAbout({
        imageUrl,
        bio,
        philosophy,
        experienceYears: Number(experienceYears),
        projectsCount: Number(projectsCount),
      });
      setMessage('About profile & photo updated live on Firebase!');
      setTimeout(() => setMessage(null), 3500);
    } catch (err: any) {
      alert('Error saving about: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl animate-in fade-in duration-300">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF]">
          About &amp; Portrait Image Manager
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Update your engineer biography, prominent rectangular portrait photo, and career metrics.
        </p>
      </div>

      {message && (
        <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
          {message}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* ============================================================== */}
        {/* 1. PORTRAIT PHOTO CARD SETTINGS                                */}
        {/* ============================================================== */}
        <div className="rounded-3xl p-6 sm:p-8 border border-[#60A5FA]/25 bg-white/80 dark:bg-[#0B1F3B]/70 backdrop-blur-md shadow-sm space-y-5">
          <div className="flex items-center gap-2.5 pb-4 border-b border-[#60A5FA]/20">
            <div className="w-8 h-8 rounded-xl bg-[#2563EB]/15 text-[#2563EB] dark:text-[#60A5FA] flex items-center justify-center">
              <ImageIcon className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#0B1F3B] dark:text-[#F0F7FF]">
                Prominent Portrait Photo
              </h2>
              <p className="text-xs text-slate-500">
                This image displays in the prominent portrait card on your public About section.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 items-start">
            {/* Live Card Preview */}
            <div className="relative w-44 sm:w-52 h-64 sm:h-72 rounded-2xl overflow-hidden bg-[#0B1F3B] shadow-xl border-2 border-[#60A5FA]/40 shrink-0 group">
              <img
                src={imageUrl}
                alt="Portrait Preview"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/syed-maaz-alam.jpg';
                }}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3B] via-transparent to-transparent opacity-90" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className="text-[10px] font-mono text-[#60A5FA] uppercase tracking-wider block">
                  Live Preview
                </span>
                <span className="font-bold text-xs">Syed Maaz Alam</span>
              </div>
            </div>

            {/* URL Input & Controls */}
            <div className="flex-1 space-y-4 w-full">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1 font-mono uppercase tracking-wider">
                  Image Path or Direct URL
                </label>
                <input
                  type="text"
                  required
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="/syed-maaz-alam.jpg or https://..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#DBEAFE]/40 dark:bg-white/5 border border-[#60A5FA]/25 text-[#0B1F3B] dark:text-[#F0F7FF] text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  You can specify a local static asset (e.g. <code>/syed-maaz-alam.jpg</code>) or any high-resolution HTTPS image link.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setImageUrl('/syed-maaz-alam.jpg')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#DBEAFE]/80 dark:bg-white/10 text-[#2563EB] dark:text-[#60A5FA] border border-[#60A5FA]/30 hover:opacity-90 transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset to Original Portrait</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* 2. BIOGRAPHY & PHILOSOPHY                                      */}
        {/* ============================================================== */}
        <div className="rounded-3xl p-6 sm:p-8 border border-[#60A5FA]/25 bg-white/80 dark:bg-[#0B1F3B]/70 backdrop-blur-md shadow-sm space-y-5">
          <h2 className="text-base font-bold text-[#0B1F3B] dark:text-[#F0F7FF] pb-3 border-b border-[#60A5FA]/20">
            Professional Biography
          </h2>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold mb-1 text-slate-600 dark:text-slate-300">
                Primary Bio Paragraph
              </label>
              <textarea
                rows={4}
                required
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#DBEAFE]/40 dark:bg-white/5 border border-[#60A5FA]/25 text-[#0B1F3B] dark:text-[#F0F7FF] focus:outline-none leading-relaxed"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1 text-slate-600 dark:text-slate-300">
                Engineering Philosophy / Subtitle
              </label>
              <textarea
                rows={3}
                required
                value={philosophy}
                onChange={(e) => setPhilosophy(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#DBEAFE]/40 dark:bg-white/5 border border-[#60A5FA]/25 text-[#0B1F3B] dark:text-[#F0F7FF] focus:outline-none leading-relaxed"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold mb-1 text-slate-600 dark:text-slate-300">
                  Years of Experience
                </label>
                <input
                  type="number"
                  value={experienceYears}
                  onChange={(e) => setExperienceYears(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#DBEAFE]/40 dark:bg-white/5 border border-[#60A5FA]/25 text-[#0B1F3B] dark:text-[#F0F7FF] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1 text-slate-600 dark:text-slate-300">
                  Production Systems Built
                </label>
                <input
                  type="number"
                  value={projectsCount}
                  onChange={(e) => setProjectsCount(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#DBEAFE]/40 dark:bg-white/5 border border-[#60A5FA]/25 text-[#0B1F3B] dark:text-[#F0F7FF] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2563EB] hover:bg-[#2563EB]/90 text-white font-semibold text-xs shadow-lg shadow-[#2563EB]/30 transition disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Profile & Photo Changes'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
