import { useState, useEffect } from 'react';
import {
  subscribeMessages,
  markMessageRead,
  deleteMessage,
  replyToMessage,
  type MessageItem,
} from '../../../lib/firestoreService';
import {
  Inbox,
  Mail,
  MailOpen,
  Trash2,
  Send,
  Search,
  RefreshCw,
} from 'lucide-react';

export function InboxView() {
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'ALL' | 'UNREAD' | 'REPLIED'>('ALL');
  const [replyText, setReplyText] = useState('');
  const [sendingReply, setSendingReply] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [messageToast, setMessageToast] = useState<string | null>(null);

  useEffect(() => {
    const unsub = subscribeMessages((items) => {
      setMessages(items);
      if (items.length > 0 && !selectedId) {
        setSelectedId(items[0].id);
      }
    });
    return () => unsub();
  }, [selectedId]);

  const activeMessage = messages.find((m) => m.id === selectedId);

  // Auto mark as read on view
  useEffect(() => {
    if (activeMessage && activeMessage.status === 'UNREAD') {
      markMessageRead(activeMessage.id);
    }
  }, [activeMessage]);

  const filtered = messages.filter((m) => {
    if (filter === 'UNREAD' && m.status !== 'UNREAD') return false;
    if (filter === 'REPLIED' && m.status !== 'REPLIED') return false;
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      m.name.toLowerCase().includes(q) ||
      m.email.toLowerCase().includes(q) ||
      m.subject.toLowerCase().includes(q) ||
      m.message.toLowerCase().includes(q)
    );
  });

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedId || !replyText.trim()) return;
    setSendingReply(true);
    try {
      await replyToMessage(selectedId, replyText.trim());
      setReplyText('');
      setMessageToast('Reply recorded in thread history!');
      setTimeout(() => setMessageToast(null), 3000);
    } catch (err: any) {
      alert('Error saving reply: ' + err.message);
    } finally {
      setSendingReply(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteMessage(deleteId);
      if (selectedId === deleteId) {
        setSelectedId(null);
      }
      setDeleteId(null);
      setMessageToast('Message thread deleted');
      setTimeout(() => setMessageToast(null), 3000);
    } catch (err: any) {
      alert('Error deleting: ' + err.message);
    }
  };

  const counts = {
    all: messages.length,
    unread: messages.filter((m) => m.status === 'UNREAD').length,
    replied: messages.filter((m) => m.status === 'REPLIED').length,
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF]">
            Visitor Inquiries &amp; Inbox
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Real-time contact messages submitted directly by visitors from your public portfolio.
          </p>
        </div>
        <button
          onClick={() => {
            setMessageToast('Inbox checked — messages synced in real-time.');
            setTimeout(() => setMessageToast(null), 3000);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#DBEAFE] text-[#2563EB] hover:bg-[#2563EB] hover:text-white transition shadow-sm self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh</span>
        </button>
      </div>

      {messageToast && (
        <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
          {messageToast}
        </div>
      )}

      {/* Two Pane Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[640px]">
        {/* Left List Pane (5 cols) */}
        <div className="lg:col-span-5 rounded-3xl p-4 sm:p-5 border border-[#60A5FA]/25 bg-white/80 dark:bg-[#0B1F3B]/70 backdrop-blur-md shadow-sm flex flex-col space-y-3">
          {/* Search Bar */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search sender, subject, or keywords..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-full bg-[#DBEAFE]/40 dark:bg-white/5 border border-[#60A5FA]/25 text-[#0B1F3B] dark:text-[#F0F7FF] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-full bg-[#DBEAFE]/50 dark:bg-white/5 border border-[#60A5FA]/20 text-xs">
            <button
              type="button"
              onClick={() => setFilter('ALL')}
              className={`flex-1 py-1.5 rounded-full font-medium transition ${
                filter === 'ALL'
                  ? 'bg-[#2563EB] text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              All ({counts.all})
            </button>
            <button
              type="button"
              onClick={() => setFilter('UNREAD')}
              className={`flex-1 py-1.5 rounded-full font-medium transition ${
                filter === 'UNREAD'
                  ? 'bg-[#2563EB] text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Unread ({counts.unread})
            </button>
            <button
              type="button"
              onClick={() => setFilter('REPLIED')}
              className={`flex-1 py-1.5 rounded-full font-medium transition ${
                filter === 'REPLIED'
                  ? 'bg-[#2563EB] text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Replied ({counts.replied})
            </button>
          </div>

          {/* Messages List */}
          <div className="flex-1 overflow-y-auto space-y-2 pr-1 max-h-[500px]">
            {filtered.length === 0 ? (
              <div className="py-12 text-center text-slate-400">
                <Inbox className="w-10 h-10 mx-auto text-[#60A5FA]/40 mb-2" />
                <p className="text-xs font-semibold">No messages in this folder</p>
              </div>
            ) : (
              filtered.map((item) => {
                const isSelected = selectedId === item.id;
                const isUnread = item.status === 'UNREAD';

                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedId(item.id)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer text-left ${
                      isSelected
                        ? 'bg-[#DBEAFE]/90 dark:bg-white/10 border-[#2563EB] shadow-md shadow-[#2563EB]/15'
                        : isUnread
                        ? 'bg-white dark:bg-[#0B1F3B] border-[#60A5FA]/40 shadow-sm'
                        : 'bg-white/40 dark:bg-white/5 border-transparent hover:border-[#60A5FA]/30'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-[#0B1F3B] dark:text-[#F0F7FF] truncate">
                          {item.name}
                        </span>
                        {isUnread && (
                          <span className="w-2 h-2 rounded-full bg-[#2563EB] shrink-0" />
                        )}
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {item.status}
                      </span>
                    </div>
                    <div className="text-xs font-medium text-slate-700 dark:text-slate-200 truncate mt-1">
                      {item.subject || 'No Subject'}
                    </div>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">
                      {item.message}
                    </p>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Message Details Pane (7 cols) */}
        <div className="lg:col-span-7 rounded-3xl p-6 border border-[#60A5FA]/25 bg-white/80 dark:bg-[#0B1F3B]/70 backdrop-blur-md shadow-sm flex flex-col justify-between space-y-6">
          {activeMessage ? (
            <div className="space-y-6">
              {/* Message Header */}
              <div className="flex justify-between items-start pb-4 border-b border-[#60A5FA]/20">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#2563EB] to-[#60A5FA] text-white flex items-center justify-center font-bold text-sm shrink-0">
                    {activeMessage.name?.charAt(0) || 'V'}
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-[#0B1F3B] dark:text-[#F0F7FF]">
                      {activeMessage.subject || 'Visitor Inquiry'}
                    </h2>
                    <p className="text-xs text-slate-500 font-mono mt-0.5">
                      From: <span className="font-semibold text-[#0B1F3B] dark:text-[#F0F7FF]">{activeMessage.name}</span> &lt;{activeMessage.email}&gt;
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${activeMessage.email}?subject=Re: ${encodeURIComponent(activeMessage.subject || 'Your Portfolio Inquiry')}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#2563EB] text-white shadow-sm hover:opacity-90 transition"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Email Visitor</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setDeleteId(activeMessage.id)}
                    className="p-2 rounded-xl text-rose-500 hover:bg-rose-500/10 transition"
                    title="Delete Thread"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Message Content */}
              <div className="p-5 rounded-2xl bg-white/50 dark:bg-white/5 border border-[#60A5FA]/20 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-wrap">
                {activeMessage.message}
              </div>

              {/* Thread History / Replies */}
              {activeMessage.replies && activeMessage.replies.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold">
                    Recorded Replies ({activeMessage.replies.length})
                  </h4>
                  {activeMessage.replies.map((r, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-2xl bg-[#DBEAFE]/40 dark:bg-white/5 border border-[#60A5FA]/20 text-xs space-y-1"
                    >
                      <div className="flex justify-between items-center text-slate-400 font-mono text-[10px]">
                        <span>You replied:</span>
                        <span>{new Date(r.sentAt).toLocaleString()}</span>
                      </div>
                      <p className="text-slate-800 dark:text-slate-200">{r.body}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Reply Note Composer */}
              <form onSubmit={handleSendReply} className="space-y-3 pt-3 border-t border-[#60A5FA]/20">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 font-mono uppercase tracking-wider">
                  Record Reply Note or Internal Memo
                </label>
                <textarea
                  rows={3}
                  required
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Record communication history or notes for this inquiry..."
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-[#DBEAFE]/30 dark:bg-white/5 border border-[#60A5FA]/25 text-xs text-[#0B1F3B] dark:text-[#F0F7FF] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={sendingReply}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-semibold bg-[#2563EB] hover:bg-[#2563EB]/90 text-white shadow-md disabled:opacity-50 transition"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{sendingReply ? 'Recording...' : 'Record Reply in Thread'}</span>
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="py-24 text-center text-slate-400">
              <MailOpen className="w-12 h-12 mx-auto text-[#60A5FA]/40 mb-3" />
              <p className="text-sm font-semibold">Select a message from the left to view</p>
            </div>
          )}
        </div>
      </div>

      {/* Delete Dialog */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-[#0B1F3B]/80 backdrop-blur-sm" onClick={() => setDeleteId(null)} />
          <div className="relative z-10 w-full max-w-sm p-6 rounded-3xl bg-white dark:bg-[#0B1F3B] border border-rose-500/30 shadow-2xl text-center space-y-4">
            <h3 className="text-base font-bold text-[#0B1F3B] dark:text-[#F0F7FF]">Delete Message Thread</h3>
            <p className="text-xs text-slate-500">Are you sure you want to permanently delete this inquiry?</p>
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
