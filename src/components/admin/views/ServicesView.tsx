import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  subscribeServices,
  saveService,
  deleteService,
  type ServiceItem,
} from '../../../lib/firestoreService';
import { Plus, Edit, Trash2, X } from 'lucide-react';

export function ServicesView() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    description: '',
    badge: 'Core Specialization',
    highlights: '',
    order: 0,
  });
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const unsub = subscribeServices((items) => setServices(items));
    return () => unsub();
  }, []);

  const openCreateModal = () => {
    setEditingService(null);
    setFormData({
      title: '',
      subtitle: '',
      description: '',
      badge: 'Core Specialization',
      highlights: '',
      order: services.length + 1,
    });
    setModalOpen(true);
  };

  const openEditModal = (s: ServiceItem) => {
    setEditingService(s);
    setFormData({
      title: s.title,
      subtitle: s.subtitle || '',
      description: s.description,
      badge: s.badge || 'Core Specialization',
      highlights: s.highlights || '',
      order: s.order,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveService({
        id: editingService?.id,
        ...formData,
      });
      setMessage('Service saved live to Firestore!');
      setTimeout(() => setMessage(null), 3000);
      setModalOpen(false);
    } catch (err: any) {
      alert('Error saving service: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteService(deleteId);
      setDeleteId(null);
      setMessage('Service deleted');
      setTimeout(() => setMessage(null), 3000);
    } catch (err: any) {
      alert('Error deleting: ' + err.message);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF]">
            Services &amp; Bento Specializations
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Configure your software engineering capabilities, offline POS systems, and highlights.
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-[#2563EB] hover:bg-[#2563EB]/90 text-white shadow-md shadow-[#2563EB]/25 transition self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Service</span>
        </button>
      </div>

      {message && (
        <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
          {message}
        </div>
      )}

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s) => (
          <div
            key={s.id}
            className="rounded-3xl p-6 border border-[#60A5FA]/20 bg-white/80 dark:bg-[#0B1F3B]/70 backdrop-blur-md shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                {s.badge ? (
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#DBEAFE] dark:bg-white/10 text-[#2563EB] dark:text-[#60A5FA]">
                    {s.badge}
                  </span>
                ) : <div />}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEditModal(s)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-[#2563EB] hover:bg-[#DBEAFE]/40 dark:hover:bg-white/5 transition"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteId(s.id)}
                    className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h3 className="text-base font-bold text-[#0B1F3B] dark:text-[#F0F7FF] mb-1">
                {s.title}
              </h3>
              {s.subtitle && (
                <p className="text-xs text-[#2563EB] dark:text-[#60A5FA] font-medium mb-3">
                  {s.subtitle}
                </p>
              )}
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                {s.description}
              </p>
            </div>

            {s.highlights && (
              <div className="pt-3 border-t border-[#60A5FA]/15 flex flex-wrap gap-1.5">
                {s.highlights.split(',').map((h, i) => (
                  <span
                    key={i}
                    className="text-[10px] px-2 py-0.5 rounded-full bg-[#DBEAFE]/60 dark:bg-white/5 text-[#2563EB] dark:text-[#60A5FA] font-medium"
                  >
                    {h.trim()}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* CREATE / EDIT MODAL */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-[#0B1F3B]/80 backdrop-blur-sm" onClick={() => setModalOpen(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative z-10 w-full max-w-lg p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0B1F3B] border border-[#60A5FA]/30 shadow-2xl space-y-4 text-xs"
            >
              <div className="flex justify-between items-center pb-3 border-b border-[#60A5FA]/20">
                <h3 className="text-base font-bold text-[#0B1F3B] dark:text-[#F0F7FF]">
                  {editingService ? 'Edit Specialization' : 'Add New Service'}
                </h3>
                <button type="button" onClick={() => setModalOpen(false)} className="p-1 text-slate-400">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block font-semibold mb-1 text-slate-600 dark:text-slate-300">Title</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#DBEAFE]/40 dark:bg-white/5 border border-[#60A5FA]/25 text-[#0B1F3B] dark:text-[#F0F7FF] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold mb-1 text-slate-600 dark:text-slate-300">Subtitle</label>
                    <input
                      type="text"
                      value={formData.subtitle}
                      onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                      placeholder="e.g. Desktop & Touch Terminals"
                      className="w-full px-3 py-2 rounded-xl bg-[#DBEAFE]/40 dark:bg-white/5 border border-[#60A5FA]/25 text-[#0B1F3B] dark:text-[#F0F7FF]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1 text-slate-600 dark:text-slate-300">Badge</label>
                    <input
                      type="text"
                      value={formData.badge}
                      onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                      placeholder="e.g. Core Specialization"
                      className="w-full px-3 py-2 rounded-xl bg-[#DBEAFE]/40 dark:bg-white/5 border border-[#60A5FA]/25 text-[#0B1F3B] dark:text-[#F0F7FF]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-slate-600 dark:text-slate-300">Description</label>
                  <textarea
                    rows={3}
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#DBEAFE]/40 dark:bg-white/5 border border-[#60A5FA]/25 text-[#0B1F3B] dark:text-[#F0F7FF]"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-slate-600 dark:text-slate-300">
                    Highlights (comma separated)
                  </label>
                  <input
                    type="text"
                    value={formData.highlights}
                    onChange={(e) => setFormData({ ...formData, highlights: e.target.value })}
                    placeholder="SQLite, ESC/POS, Thermal Print, Barcode"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#DBEAFE]/40 dark:bg-white/5 border border-[#60A5FA]/25 text-[#0B1F3B] dark:text-[#F0F7FF]"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-[#60A5FA]/20">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 rounded-full border border-slate-300 dark:border-white/20"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-5 py-2 rounded-full bg-[#2563EB] text-white font-semibold shadow-md"
                  >
                    {saving ? 'Saving...' : 'Save Service'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Dialog */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-[#0B1F3B]/80 backdrop-blur-sm" onClick={() => setDeleteId(null)} />
          <div className="relative z-10 w-full max-w-sm p-6 rounded-3xl bg-white dark:bg-[#0B1F3B] border border-rose-500/30 shadow-2xl text-center space-y-4">
            <h3 className="text-base font-bold text-[#0B1F3B] dark:text-[#F0F7FF]">Delete Service</h3>
            <p className="text-xs text-slate-500">Are you sure you want to delete this service offering?</p>
            <div className="flex gap-2">
              <button onClick={() => setDeleteId(null)} className="flex-1 py-2 rounded-full border text-xs">
                Cancel
              </button>
              <button onClick={handleDelete} className="flex-1 py-2 rounded-full bg-rose-600 text-white font-semibold text-xs">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
