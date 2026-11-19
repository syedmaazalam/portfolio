import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  subscribeProjects,
  saveProject,
  deleteProject,
  type ProjectItem,
} from '../../../lib/firestoreService';
import {
  Plus,
  Edit,
  Trash2,
  ExternalLink,
  Search,
  X,
} from 'lucide-react';

export function ProjectsView() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    category: 'POS / Systems',
    description: '',
    tags: '',
    liveUrl: '',
    githubUrl: '',
    imageUrl: '',
    published: true,
  });
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const unsub = subscribeProjects((items) => setProjects(items));
    return () => unsub();
  }, []);

  const openCreateModal = () => {
    setEditingProject(null);
    setFormData({
      title: '',
      category: 'POS / Systems',
      description: '',
      tags: '',
      liveUrl: '',
      githubUrl: '',
      imageUrl: '',
      published: true,
    });
    setModalOpen(true);
  };

  const openEditModal = (p: ProjectItem) => {
    setEditingProject(p);
    setFormData({
      title: p.title,
      category: p.category,
      description: p.description,
      tags: p.tags,
      liveUrl: p.liveUrl || '',
      githubUrl: p.githubUrl || '',
      imageUrl: p.imageUrl || '',
      published: p.published ?? true,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveProject({
        id: editingProject?.id,
        ...formData,
        order: editingProject?.order ?? projects.length + 1,
      });
      setMessage('Project saved live to Firestore!');
      setTimeout(() => setMessage(null), 3000);
      setModalOpen(false);
    } catch (err: any) {
      alert('Error saving project: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteProject(deleteId);
      setDeleteId(null);
      setMessage('Project removed from database');
      setTimeout(() => setMessage(null), 3000);
    } catch (err: any) {
      alert('Error deleting: ' + err.message);
    }
  };

  const filteredProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase()) ||
      p.tags.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF]">
            Showcase Projects CRUD
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage your offline POS systems, Android APKs, and cloud repositories.
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-[#2563EB] hover:bg-[#2563EB]/90 text-white shadow-md shadow-[#2563EB]/25 transition self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Project</span>
        </button>
      </div>

      {message && (
        <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
          {message}
        </div>
      )}

      {/* Search Bar */}
      <div className="rounded-3xl p-4 border border-[#60A5FA]/25 bg-white/80 dark:bg-[#0B1F3B]/70 backdrop-blur-md shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search projects or tags..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-full bg-[#DBEAFE]/40 dark:bg-white/5 border border-[#60A5FA]/25 text-[#0B1F3B] dark:text-[#F0F7FF] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40 transition"
          />
        </div>
        <div className="text-xs text-slate-500 font-medium">
          Showing {filteredProjects.length} of {projects.length} projects
        </div>
      </div>

      {/* Projects List */}
      <div className="space-y-3">
        {filteredProjects.map((p) => (
          <div
            key={p.id}
            className="rounded-3xl p-5 border border-[#60A5FA]/20 bg-white/80 dark:bg-[#0B1F3B]/70 backdrop-blur-md shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <span className="font-bold text-sm sm:text-base text-[#0B1F3B] dark:text-[#F0F7FF]">
                  {p.title}
                </span>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#DBEAFE] dark:bg-white/10 text-[#2563EB] dark:text-[#60A5FA]">
                  {p.category}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mb-2">
                {p.description}
              </p>
              <div className="flex items-center gap-1.5 flex-wrap">
                {p.tags?.split(',').map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-white/10"
                  >
                    {tag.trim()}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
              {p.liveUrl && (
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl text-slate-400 hover:text-[#2563EB] hover:bg-[#DBEAFE]/40 dark:hover:bg-white/5 transition"
                  title="Open live link"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              <button
                type="button"
                onClick={() => openEditModal(p)}
                className="p-2 rounded-xl text-slate-400 hover:text-[#2563EB] hover:bg-[#DBEAFE]/40 dark:hover:bg-white/5 transition"
                title="Edit project"
              >
                <Edit className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setDeleteId(p.id)}
                className="p-2 rounded-xl text-rose-500 hover:bg-rose-500/10 transition"
                title="Delete project"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* CREATE / EDIT MODAL */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="fixed inset-0 bg-[#0B1F3B]/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative z-10 w-full max-w-xl p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0B1F3B] border border-[#60A5FA]/30 shadow-2xl space-y-5"
            >
              <div className="flex justify-between items-center pb-3 border-b border-[#60A5FA]/20">
                <h3 className="text-lg font-bold text-[#0B1F3B] dark:text-[#F0F7FF]">
                  {editingProject ? 'Edit Showcase Project' : 'Create New Project'}
                </h3>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="p-1 rounded-xl text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold mb-1 text-slate-600 dark:text-slate-300">
                    Project Title
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#DBEAFE]/40 dark:bg-white/5 border border-[#60A5FA]/25 text-[#0B1F3B] dark:text-[#F0F7FF] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold mb-1 text-slate-600 dark:text-slate-300">
                      Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#DBEAFE]/40 dark:bg-white/5 border border-[#60A5FA]/25 text-[#0B1F3B] dark:text-[#F0F7FF] focus:outline-none"
                    >
                      <option value="POS / Systems">POS / Systems</option>
                      <option value="Mobile APK">Mobile APK</option>
                      <option value="FinTech">FinTech</option>
                      <option value="Desktop Tool">Desktop Tool</option>
                      <option value="Developer Tools">Developer Tools</option>
                      <option value="Full Stack">Full Stack</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold mb-1 text-slate-600 dark:text-slate-300">
                      Live / Demo URL
                    </label>
                    <input
                      type="url"
                      value={formData.liveUrl}
                      onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
                      placeholder="https://example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#DBEAFE]/40 dark:bg-white/5 border border-[#60A5FA]/25 text-[#0B1F3B] dark:text-[#F0F7FF] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-slate-600 dark:text-slate-300">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#DBEAFE]/40 dark:bg-white/5 border border-[#60A5FA]/25 text-[#0B1F3B] dark:text-[#F0F7FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-slate-600 dark:text-slate-300">
                    Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    placeholder="React, SQLite, ESC/POS, Capacitor"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#DBEAFE]/40 dark:bg-white/5 border border-[#60A5FA]/25 text-[#0B1F3B] dark:text-[#F0F7FF] focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-3 border-t border-[#60A5FA]/20">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 rounded-full border border-slate-300 dark:border-white/20 text-slate-600 dark:text-slate-300 hover:bg-white/5"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-5 py-2 rounded-full bg-[#2563EB] hover:bg-[#2563EB]/90 text-white font-semibold shadow-md disabled:opacity-50"
                  >
                    {saving ? 'Saving...' : editingProject ? 'Save Changes' : 'Create Project'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* DELETE CONFIRMATION DIALOG */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-[#0B1F3B]/80 backdrop-blur-sm" onClick={() => setDeleteId(null)} />
          <div className="relative z-10 w-full max-w-sm p-6 rounded-3xl bg-white dark:bg-[#0B1F3B] border border-rose-500/30 shadow-2xl text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#0B1F3B] dark:text-[#F0F7FF]">Delete Project</h3>
            <p className="text-xs text-slate-500">
              Are you sure you want to remove this project? This will permanently delete it from Firestore and your public website.
            </p>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteId(null)}
                className="flex-1 py-2 rounded-full border border-slate-300 dark:border-white/20 text-xs"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="flex-1 py-2 rounded-full bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs shadow-md"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
