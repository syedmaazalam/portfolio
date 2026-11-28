import { useState, useEffect, type FormEvent } from 'react';
import { updatePassword } from 'firebase/auth';
import { auth } from '../../../lib/firebase';
import { subscribeSettings, saveSettings } from '../../../lib/firestoreService';
import { Lock, Shield, Share2, CheckCircle2, AlertCircle } from 'lucide-react';

export function SettingsView() {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordLoading, setPasswordLoading] = useState(false);

  const [linkedin, setLinkedin] = useState('https://www.linkedin.com/in/syed-maaz-alam');
  const [github, setGithub] = useState('https://github.com/syedmaazalam');
  const [siteUrl, setSiteUrl] = useState('https://syedmaazalam.firebaseapp.com');
  const [settingsLoading, setSettingsLoading] = useState(false);

  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    const unsub = subscribeSettings((data) => {
      if (data.linkedin_url) setLinkedin(data.linkedin_url);
      if (data.github_url) setGithub(data.github_url);
      if (data.site_url) setSiteUrl(data.site_url);
    });
    return () => unsub();
  }, []);

  const handleUpdatePassword = async (e: FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setToast({ type: 'error', text: 'Passwords do not match!' });
      return;
    }
    if (newPassword.length < 6) {
      setToast({ type: 'error', text: 'Password must be at least 6 characters.' });
      return;
    }

    setPasswordLoading(true);
    try {
      localStorage.setItem('sma_custom_master_pass', newPassword);
      await saveSettings({
        admin_master_password: newPassword,
      });

      if (auth.currentUser) {
        try {
          await updatePassword(auth.currentUser, newPassword);
        } catch {
          // ignore if firebase auth provider is not active
        }
      }

      setNewPassword('');
      setConfirmPassword('');
      setToast({ type: 'success', text: 'Master password successfully updated across Cloud Firestore & Local Admin Key!' });
      setTimeout(() => setToast(null), 4000);
    } catch (err: any) {
      setToast({ type: 'error', text: err.message || 'Error updating password' });
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleSaveSocial = async (e: FormEvent) => {
    e.preventDefault();
    setSettingsLoading(true);
    try {
      await saveSettings({
        linkedin_url: linkedin.trim(),
        github_url: github.trim(),
        site_url: siteUrl.trim(),
      });
      setToast({ type: 'success', text: 'Social links saved live to Firestore!' });
      setTimeout(() => setToast(null), 3000);
    } catch (err: any) {
      setToast({ type: 'error', text: err.message || 'Error saving settings' });
    } finally {
      setSettingsLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl animate-in fade-in duration-300">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF]">
          Security &amp; General Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Manage your Firebase administrative credentials and external network profiles.
        </p>
      </div>

      {toast && (
        <div
          className={`p-3.5 rounded-2xl border text-xs font-semibold flex items-center gap-2 ${
            toast.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-400" />
          )}
          <span>{toast.text}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* 1. Firebase Auth Security */}
        <div className="rounded-3xl p-6 sm:p-8 border border-[#60A5FA]/25 bg-white/80 dark:bg-[#0B1F3B]/70 backdrop-blur-md shadow-sm flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-center gap-2.5 pb-3 border-b border-[#60A5FA]/20 mb-4">
              <div className="w-8 h-8 rounded-xl bg-[#2563EB]/15 text-[#2563EB] dark:text-[#60A5FA] flex items-center justify-center">
                <Shield className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#0B1F3B] dark:text-[#F0F7FF]">
                  Admin Credentials
                </h2>
                <p className="text-[11px] text-slate-500">Firebase Authentication</p>
              </div>
            </div>

            <form onSubmit={handleUpdatePassword} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1 text-slate-600 dark:text-slate-300">
                  New Master Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-[#DBEAFE]/40 dark:bg-white/5 border border-[#60A5FA]/25 text-[#0B1F3B] dark:text-[#F0F7FF] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1 text-slate-600 dark:text-slate-300">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-[#DBEAFE]/40 dark:bg-white/5 border border-[#60A5FA]/25 text-[#0B1F3B] dark:text-[#F0F7FF] focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={passwordLoading}
                  className="w-full py-2.5 rounded-full bg-[#2563EB] text-white font-semibold text-xs shadow-md disabled:opacity-50 transition"
                >
                  {passwordLoading ? 'Updating Password...' : 'Update Password'}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* 2. Social Links & Profiles */}
        <div className="rounded-3xl p-6 sm:p-8 border border-[#60A5FA]/25 bg-white/80 dark:bg-[#0B1F3B]/70 backdrop-blur-md shadow-sm flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-center gap-2.5 pb-3 border-b border-[#60A5FA]/20 mb-4">
              <div className="w-8 h-8 rounded-xl bg-[#2563EB]/15 text-[#2563EB] dark:text-[#60A5FA] flex items-center justify-center">
                <Share2 className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#0B1F3B] dark:text-[#F0F7FF]">
                  Social Profiles
                </h2>
                <p className="text-[11px] text-slate-500">Public Links</p>
              </div>
            </div>

            <form onSubmit={handleSaveSocial} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1 text-slate-600 dark:text-slate-300">
                  LinkedIn Profile URL
                </label>
                <input
                  type="url"
                  required
                  value={linkedin}
                  onChange={(e) => setLinkedin(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#DBEAFE]/40 dark:bg-white/5 border border-[#60A5FA]/25 text-[#0B1F3B] dark:text-[#F0F7FF] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1 text-slate-600 dark:text-slate-300">
                  GitHub Profile URL
                </label>
                <input
                  type="url"
                  required
                  value={github}
                  onChange={(e) => setGithub(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#DBEAFE]/40 dark:bg-white/5 border border-[#60A5FA]/25 text-[#0B1F3B] dark:text-[#F0F7FF] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1 text-slate-600 dark:text-slate-300">
                  Live Portfolio Website
                </label>
                <input
                  type="url"
                  required
                  value={siteUrl}
                  onChange={(e) => setSiteUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#DBEAFE]/40 dark:bg-white/5 border border-[#60A5FA]/25 text-[#0B1F3B] dark:text-[#F0F7FF] focus:outline-none font-mono"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={settingsLoading}
                  className="w-full py-2.5 rounded-full bg-[#2563EB] text-white font-semibold text-xs shadow-md disabled:opacity-50 transition"
                >
                  {settingsLoading ? 'Saving...' : 'Save Profiles'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
