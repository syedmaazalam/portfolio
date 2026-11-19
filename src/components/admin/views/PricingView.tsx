import { useState, useEffect, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Check,
  Edit2,
  Trash2,
  Sparkles,
  CheckCircle2,
  X,
  Eye,
} from 'lucide-react';
import { subscribeSettings, saveSettings } from '../../../lib/firestoreService';

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  order: number;
  published: boolean;
}

const DEFAULT_PLANS: PricingPlan[] = [
  {
    id: 'plan-pos',
    name: 'Custom POS Architecture',
    price: '$2,500',
    period: 'per terminal suite',
    description: 'Full offline-first touch POS for supermarkets & retail chains.',
    features: [
      'Local SQLite offline caching & delta sync',
      'ESC/POS thermal receipt printing',
      'Barcode scanner integration (<50ms)',
      'Wholesale & retail inventory ledgers',
    ],
    highlighted: true,
    order: 0,
    published: true,
  },
  {
    id: 'plan-apk',
    name: 'Mobile APK & App Build',
    price: '$1,800',
    period: 'per application',
    description: 'High-performance Android APKs built with Capacitor & Flutter.',
    features: [
      'Offline state hydration & sync',
      'Camera, GPS & hardware APIs',
      'Instant PDF invoice & report generation',
      'Play Store release preparation',
    ],
    highlighted: false,
    order: 1,
    published: true,
  },
  {
    id: 'plan-fullstack',
    name: 'Full-Stack Web Platform',
    price: '$3,200',
    period: 'per platform',
    description: 'Next.js 15, React 19, secure admin dashboard and custom APIs.',
    features: [
      'Role-based access & rate-limited auth',
      'Real-time IMAP / SMTP mail sync',
      'Interactive Recharts analytics',
      'Full CI/CD & Firebase / Vercel deploy',
    ],
    highlighted: false,
    order: 2,
    published: true,
  },
];

export function PricingView() {
  const [plans, setPlans] = useState<PricingPlan[]>([]);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<PricingPlan | null>(null);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [period, setPeriod] = useState('');
  const [description, setDescription] = useState('');
  const [featuresText, setFeaturesText] = useState('');
  const [highlighted, setHighlighted] = useState(false);
  const [published, setPublished] = useState(true);

  useEffect(() => {
    const unsub = subscribeSettings((data) => {
      if (data.pricing_plans_json) {
        try {
          const parsed = JSON.parse(data.pricing_plans_json);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setPlans(parsed.sort((a: PricingPlan, b: PricingPlan) => a.order - b.order));
            return;
          }
        } catch {}
      }
      setPlans(DEFAULT_PLANS);
    });
    return () => unsub();
  }, []);

  const persistPlans = async (updated: PricingPlan[]) => {
    setSaving(true);
    try {
      await saveSettings({
        pricing_plans_json: JSON.stringify(updated),
      });
      setToast('Saved and live on the public end');
      setTimeout(() => setToast(null), 3000);
    } finally {
      setSaving(false);
    }
  };

  const handleOpenAdd = () => {
    setEditingPlan(null);
    setName('');
    setPrice('$');
    setPeriod('per project');
    setDescription('');
    setFeaturesText('');
    setHighlighted(false);
    setPublished(true);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (plan: PricingPlan) => {
    setEditingPlan(plan);
    setName(plan.name);
    setPrice(plan.price);
    setPeriod(plan.period);
    setDescription(plan.description);
    setFeaturesText(plan.features.join('\n'));
    setHighlighted(plan.highlighted);
    setPublished(plan.published);
    setIsModalOpen(true);
  };

  const handleSaveModal = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !price.trim()) return;

    const featList = featuresText.split('\n').map((f) => f.trim()).filter(Boolean);

    let updated: PricingPlan[];
    if (editingPlan) {
      updated = plans.map((p) =>
        p.id === editingPlan.id
          ? { ...p, name: name.trim(), price: price.trim(), period: period.trim(), description: description.trim(), features: featList, highlighted, published }
          : p
      );
    } else {
      const newP: PricingPlan = {
        id: `plan-${Date.now()}`,
        name: name.trim(),
        price: price.trim(),
        period: period.trim(),
        description: description.trim(),
        features: featList,
        highlighted,
        order: plans.length,
        published,
      };
      updated = [...plans, newP];
    }
    setPlans(updated);
    setIsModalOpen(false);
    await persistPlans(updated);
  };

  const handleToggle = async (plan: PricingPlan) => {
    const updated = plans.map((p) => (p.id === plan.id ? { ...p, published: !p.published } : p));
    setPlans(updated);
    await persistPlans(updated);
  };

  const handleDelete = async (id: string) => {
    const filtered = plans.filter((p) => p.id !== id).map((p, i) => ({ ...p, order: i }));
    setPlans(filtered);
    await persistPlans(filtered);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-[#60A5FA]/20">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF]">
            Pricing & Engagement Tiers
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Configure terminal software rates, custom builds, and full-stack packages.
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1d4ed8] shadow-sm transition"
        >
          <Plus className="w-4 h-4" />
          Add New Plan
        </button>
      </div>

      {toast && (
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Cards Preview */}
      <div className="p-6 rounded-2xl bg-white/70 dark:bg-[#0B1F3B]/50 border border-[#60A5FA]/20 shadow-sm">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#60A5FA]/20">
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-[#2563EB]" />
            <h3 className="text-sm font-semibold text-[#0B1F3B] dark:text-[#F0F7FF]">Plan Cards Live Preview</h3>
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            {plans.filter((p) => p.published).length} plans published
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          {plans
            .filter((p) => p.published)
            .map((plan) => (
              <div
                key={plan.id}
                className={`relative rounded-2xl p-6 transition-all flex flex-col justify-between ${
                  plan.highlighted
                    ? 'bg-gradient-to-b from-[#DBEAFE]/40 to-white dark:from-[#0B1F3B] dark:to-[#0B1F3B]/80 border-2 border-[#2563EB] shadow-lg shadow-[#2563EB]/10'
                    : 'bg-white/80 dark:bg-[#0B1F3B]/60 border border-[#60A5FA]/30'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#2563EB] text-white text-[10px] font-bold tracking-wider uppercase flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Most Popular
                  </div>
                )}
                <div>
                  <h4 className="text-base font-bold text-[#0B1F3B] dark:text-[#F0F7FF] mb-1">{plan.name}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">{plan.description}</p>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-2xl font-extrabold text-[#0B1F3B] dark:text-[#F0F7FF]">{plan.price}</span>
                    <span className="text-xs text-slate-400 font-mono">/ {plan.period}</span>
                  </div>
                  <div className="space-y-2 pb-6 border-b border-[#60A5FA]/20 mb-6">
                    {plan.features.map((f, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs">
                        <Check className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                        <span className="text-slate-600 dark:text-slate-300">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <button
                    onClick={() => handleOpenEdit(plan)}
                    className="p-1.5 rounded-lg border text-xs text-slate-600 hover:bg-[#DBEAFE]/40"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleToggle(plan)}
                    className="text-xs font-semibold px-2 py-1 rounded bg-[#DBEAFE] text-[#2563EB]"
                  >
                    {plan.published ? 'Live' : 'Hidden'}
                  </button>
                  <button
                    onClick={() => handleDelete(plan.id)}
                    className="p-1.5 rounded-lg border text-xs text-rose-500 hover:bg-rose-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
        </div>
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
              className="relative z-10 w-full max-w-md rounded-2xl bg-white dark:bg-[#0B1F3B] border border-[#60A5FA]/30 p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#60A5FA]/20 mb-4">
                <h3 className="text-base font-bold text-[#0B1F3B] dark:text-[#F0F7FF]">
                  {editingPlan ? 'Edit Plan' : 'Create Plan'}
                </h3>
                <button onClick={() => setIsModalOpen(false)}>
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <form onSubmit={handleSaveModal} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Plan Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Custom POS Architecture"
                    className="w-full h-10 px-3.5 rounded-xl border border-[#60A5FA]/30 text-sm bg-white dark:bg-[#0B1F3B]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Price</label>
                    <input
                      type="text"
                      required
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="$2,500"
                      className="w-full h-10 px-3.5 rounded-xl border border-[#60A5FA]/30 text-sm font-bold bg-white dark:bg-[#0B1F3B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Period</label>
                    <input
                      type="text"
                      value={period}
                      onChange={(e) => setPeriod(e.target.value)}
                      placeholder="per project"
                      className="w-full h-10 px-3.5 rounded-xl border border-[#60A5FA]/30 text-sm bg-white dark:bg-[#0B1F3B]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Description</label>
                  <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Short scope overview..."
                    className="w-full h-10 px-3.5 rounded-xl border border-[#60A5FA]/30 text-sm bg-white dark:bg-[#0B1F3B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Features (one per line)</label>
                  <textarea
                    rows={4}
                    value={featuresText}
                    onChange={(e) => setFeaturesText(e.target.value)}
                    placeholder="Offline SQLite caching&#10;Thermal printer support"
                    className="w-full p-3 rounded-xl border border-[#60A5FA]/30 text-xs font-mono bg-white dark:bg-[#0B1F3B]"
                  />
                </div>
                <div className="flex items-center gap-4">
                  <label className="inline-flex items-center gap-2 cursor-pointer text-xs">
                    <input
                      type="checkbox"
                      checked={highlighted}
                      onChange={(e) => setHighlighted(e.target.checked)}
                      className="rounded text-[#2563EB]"
                    />
                    <span>Featured Badge</span>
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer text-xs">
                    <input
                      type="checkbox"
                      checked={published}
                      onChange={(e) => setPublished(e.target.checked)}
                      className="rounded text-[#2563EB]"
                    />
                    <span>Published</span>
                  </label>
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
                    disabled={saving}
                    className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#2563EB] text-white disabled:opacity-50"
                  >
                    {saving ? 'Saving...' : 'Save Plan'}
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
