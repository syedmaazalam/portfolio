import { useState, type FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../lib/firebase';
import { Terminal, Lock, Mail, ArrowRight, ShieldCheck, AlertCircle, ArrowLeft } from 'lucide-react';
import { ThemeToggle } from '../ThemeToggle';

export function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    const savedCustomPass = localStorage.getItem('sma_custom_master_pass');
    const validMasterPasswords = [
      'Johnny123@',
      'Johnny123',
      savedCustomPass,
    ].filter(Boolean);

    const isMasterEmail =
      cleanEmail === 'imaazalam@gmail.com' ||
      cleanEmail === 'imaazsalam@gmail.com' ||
      cleanEmail === 'admin@gmail.com';

    // 1. Try Firebase Cloud Auth first
    try {
      await signInWithEmailAndPassword(auth, cleanEmail, cleanPassword);
      localStorage.setItem(
        'sma_admin_session',
        JSON.stringify({ email: cleanEmail, role: 'admin', timestamp: Date.now() })
      );
      navigate('/admin');
      return;
    } catch (err: any) {
      // 2. Fallback to Master Session if Identity Toolkit is not enabled (auth/configuration-not-found)
      // or if account credentials match the admin master key
      if (
        err.code === 'auth/configuration-not-found' ||
        err.code === 'auth/user-not-found' ||
        err.code === 'auth/invalid-credential' ||
        err.code === 'auth/invalid-login-credentials' ||
        err.code === 'auth/operation-not-allowed'
      ) {
        if (isMasterEmail && validMasterPasswords.includes(cleanPassword)) {
          localStorage.setItem(
            'sma_admin_session',
            JSON.stringify({
              email: cleanEmail,
              role: 'admin',
              mode: err.code === 'auth/configuration-not-found' ? 'master_offline' : 'master',
              timestamp: Date.now(),
            })
          );
          navigate('/admin');
          return;
        }

        // Try auto-provisioning in Firebase Auth if provider is enabled
        if (
          err.code !== 'auth/configuration-not-found' &&
          err.code !== 'auth/operation-not-allowed'
        ) {
          try {
            await createUserWithEmailAndPassword(auth, cleanEmail, cleanPassword);
            localStorage.setItem(
              'sma_admin_session',
              JSON.stringify({ email: cleanEmail, role: 'admin', timestamp: Date.now() })
            );
            navigate('/admin');
            return;
          } catch {
            // fall through
          }
        }

        if (err.code === 'auth/configuration-not-found') {
          if (!validMasterPasswords.includes(cleanPassword)) {
            setError('Incorrect credentials. Please verify your email and password.');
            return;
          }
        }
      }

      setError(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-[#0B1F3B] text-[#F0F7FF] relative overflow-hidden">
      {/* Top right Theme Toggle */}
      <div className="absolute top-6 right-6 z-30">
        <ThemeToggle />
      </div>

      {/* Background radial glows */}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[#2563EB]/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-[#60A5FA]/15 blur-3xl pointer-events-none" />

      {/* Left Panel: Brand & Architecture (Desktop Only) */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative z-10 border-r border-[#60A5FA]/20 bg-gradient-to-br from-[#0B1F3B] via-[#0B1F3B]/90 to-[#1E3A8A]/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#2563EB] flex items-center justify-center text-white shadow-lg shadow-[#2563EB]/40">
            <Terminal className="w-5 h-5 text-[#60A5FA]" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-white">Syed Maaz Alam</h1>
            <p className="text-xs text-[#60A5FA] font-mono">Systems Admin &amp; Portfolio Engine</p>
          </div>
        </div>

        <div className="space-y-6 max-w-md">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#2563EB]/20 border border-[#60A5FA]/30 text-xs font-semibold text-[#60A5FA]">
            <ShieldCheck className="w-4 h-4 text-[#60A5FA]" />
            <span>Cloud Firestore &amp; Firebase Auth</span>
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-white leading-tight">
            Administrative Control Center &amp; Live Showcase Manager.
          </h2>

          <p className="text-slate-300 text-sm leading-relaxed">
            Manage your offline POS solutions, mobile APK builds, client reviews, visitor inquiries, and portrait media directly on the web with instant real-time cloud sync.
          </p>

          <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-slate-300 font-mono">
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
              <span className="text-[#60A5FA] font-bold block text-sm">Real-Time</span>
              Instant Firestore sync
            </div>
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
              <span className="text-[#60A5FA] font-bold block text-sm">100% Free</span>
              Firebase Spark plan
            </div>
          </div>
        </div>

        <div className="text-xs text-slate-400 font-mono flex items-center justify-between">
          <span>&copy; {new Date().getFullYear()} Syed Maaz Alam</span>
          <Link to="/" className="text-[#60A5FA] hover:text-white transition flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Public End
          </Link>
        </div>
      </div>

      {/* Right Panel: Glassy Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md p-8 sm:p-10 rounded-3xl bg-white/5 backdrop-blur-xl border border-[#60A5FA]/25 shadow-2xl relative"
        >
          <div className="mb-8">
            <div className="lg:hidden flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-xl bg-[#2563EB] flex items-center justify-center text-white">
                <Terminal className="w-4 h-4 text-[#60A5FA]" />
              </div>
              <span className="font-bold text-sm text-white">Syed Maaz Alam</span>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Admin Portal Sign In</h2>
            <p className="text-xs text-slate-400 mt-1">
              Enter your credentials to manage your live portfolio database.
            </p>
          </div>

          {error && (
            <div className="mb-6 p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5" autoComplete="off">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 font-mono">
                Admin Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  name="admin_email_field"
                  required
                  autoComplete="off"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email"
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white/5 border border-[#60A5FA]/30 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 font-mono">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  name="admin_password_field"
                  required
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white/5 border border-[#60A5FA]/30 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#60A5FA] text-white font-semibold text-sm shadow-lg shadow-[#2563EB]/40 hover:opacity-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Sign In to Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
            <Link to="/" className="hover:text-white transition flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" /> Return to Website
            </Link>
            <span className="font-mono text-[11px] text-[#60A5FA]">v2.1 Cloud Edition</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
