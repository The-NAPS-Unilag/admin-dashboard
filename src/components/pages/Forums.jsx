import { useState, useEffect, Fragment } from 'react';
import { Search, Plus, Trash2, ChevronRight, MessageSquare, Users, X } from 'lucide-react';
import { Input } from '../ui/input';
import { getForums, createForum, deleteForum, getForumThreads } from '../../apiCalls/admin';
import { formatDate as formatServerDate } from '@/lib/dates';

const Forums = () => {
  const [forums, setForums] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expanded, setExpanded] = useState(null);
  const [threads, setThreads] = useState({});
  const [threadsLoading, setThreadsLoading] = useState(null);
  const [actionLoading, setActionLoading] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', is_general: false });
  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState('');

  const fetchForums = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await getForums();
      setForums(Array.isArray(res.data) ? res.data : []);
    } catch {
      setError('Failed to load forums.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchForums(); }, []);

  const handleExpand = async (forumId) => {
    if (expanded === forumId) {
      setExpanded(null);
      return;
    }
    setExpanded(forumId);
    if (!threads[forumId]) {
      setThreadsLoading(forumId);
      try {
        const res = await getForumThreads(forumId);
        setThreads(prev => ({ ...prev, [forumId]: Array.isArray(res.data) ? res.data : [] }));
      } catch {
        setThreads(prev => ({ ...prev, [forumId]: [] }));
      } finally {
        setThreadsLoading(null);
      }
    }
  };

  const handleDelete = async (id, name) => {
    if (!confirm(`Delete forum "${name}" and all its posts? This cannot be undone.`)) return;
    setActionLoading(id);
    try {
      await deleteForum(id);
      setForums(prev => prev.filter(f => f.id !== id));
      setExpanded(null);
    } catch (e) {
      alert(e.response?.data?.message || 'Failed to delete forum.');
    } finally {
      setActionLoading(null);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.description.trim()) {
      setFormError('Name and description are required.');
      return;
    }
    setCreating(true);
    setFormError('');
    try {
      const res = await createForum(form);
      setForums(prev => [...prev, res.data.forum]);
      setForm({ name: '', description: '', is_general: false });
      setShowCreate(false);
    } catch (e) {
      setFormError(e.response?.data?.message || 'Failed to create forum.');
    } finally {
      setCreating(false);
    }
  };

  const filtered = forums.filter(f =>
    !search ||
    f.name?.toLowerCase().includes(search.toLowerCase()) ||
    f.description?.toLowerCase().includes(search.toLowerCase())
  );

  const formatDate = (str) => formatServerDate(str);

  return (
    <div className="flex flex-col h-full bg-gray-100">
      <header className="px-6 py-4 bg-white border-b border-gray-200">
        <div className="text-2xl font-bold text-blue-600">Forum Management</div>
      </header>

      <main className="flex-1 overflow-auto bg-white">
        <div className="px-6 py-4 flex items-center border-b border-gray-200 gap-4 flex-wrap">
          <div className="relative flex-1 min-w-48">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Search className="h-5 w-5 text-blue-600" />
            </div>
            <Input
              className="pl-10"
              placeholder="Search forums…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button
            onClick={() => setShowCreate(true)}
            className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
          >
            <Plus size={16} />
            New Forum
          </button>
        </div>

        {/* Create Forum Modal */}
        {showCreate && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Create Forum</h2>
                <button onClick={() => { setShowCreate(false); setFormError(''); }} className="text-gray-400 hover:text-gray-600">
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={handleCreate} className="flex flex-col gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Forum Name</label>
                  <Input
                    placeholder="e.g. General Discussion"
                    value={form.name}
                    onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))}
                    maxLength={200}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
                    placeholder="What is this forum about?"
                    rows={3}
                    maxLength={500}
                    value={form.description}
                    onChange={(e) => setForm(f => ({ ...f, description: e.target.value }))}
                  />
                  <div className="text-xs text-gray-400 text-right">{500 - form.description.length} chars left</div>
                </div>
                <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={form.is_general}
                    onChange={(e) => setForm(f => ({ ...f, is_general: e.target.checked }))}
                    className="rounded"
                  />
                  Mark as General Forum (visible to all users by default)
                </label>
                {formError && <p className="text-red-500 text-sm">{formError}</p>}
                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => { setShowCreate(false); setFormError(''); }}
                    className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={creating}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-md font-medium disabled:opacity-50"
                  >
                    {creating ? 'Creating…' : 'Create Forum'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {error && <div className="px-6 py-4 text-red-500 text-sm">{error}</div>}
        {loading ? (
          <div className="px-6 py-8 text-center text-gray-400">Loading…</div>
        ) : (
          <div className="px-6 py-4 overflow-x-auto">
            <table className="min-w-full bg-white">
              <thead>
                <tr className="bg-gray-100 text-left text-gray-600 text-sm">
                  <th className="py-3 px-4 font-medium">Forum Name</th>
                  <th className="py-3 px-4 font-medium">Description</th>
                  <th className="py-3 px-4 font-medium">Members</th>
                  <th className="py-3 px-4 font-medium">Posts</th>
                  <th className="py-3 px-4 font-medium">Type</th>
                  <th className="py-3 px-4 font-medium">Created</th>
                  <th className="py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-gray-400">
                      {forums.length === 0 ? 'No forums yet. Create the first one.' : 'No forums match your search.'}
                    </td>
                  </tr>
                )}
                {filtered.map((forum) => (
                  <Fragment key={forum.id}>
                    <tr className={`hover:bg-gray-50 ${expanded === forum.id ? 'bg-blue-50' : ''}`}>
                      <td className="py-3 px-4 font-medium text-gray-800">{forum.name}</td>
                      <td className="py-3 px-4 text-gray-600 max-w-xs truncate">{forum.description || '—'}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1 text-gray-600">
                          <Users size={14} />
                          {forum.member_count ?? 0}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1 text-gray-600">
                          <MessageSquare size={14} />
                          {forum.thread_count ?? 0}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        {forum.is_general ? (
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">General</span>
                        ) : (
                          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium">Community</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-gray-600 text-sm">{formatDate(forum.created_on)}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleExpand(forum.id)}
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center"
                          >
                            {expanded === forum.id ? 'Hide' : 'Posts'}
                            <ChevronRight className={`h-4 w-4 ml-0.5 transition-transform ${expanded === forum.id ? 'rotate-90' : ''}`} />
                          </button>
                          <button
                            onClick={() => handleDelete(forum.id, forum.name)}
                            disabled={actionLoading === forum.id}
                            title="Delete forum"
                            className="text-red-500 hover:text-red-700 p-1 disabled:opacity-40"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>

                    {expanded === forum.id && (
                      <tr>
                        <td colSpan={7} className="bg-blue-50 px-8 py-4">
                          {threadsLoading === forum.id ? (
                            <p className="text-sm text-gray-400">Loading posts…</p>
                          ) : !threads[forum.id] || threads[forum.id].length === 0 ? (
                            <p className="text-sm text-gray-500 italic">No posts in this forum yet.</p>
                          ) : (
                            <div className="flex flex-col gap-2">
                              <p className="text-sm font-medium text-gray-600 mb-1">
                                {threads[forum.id].length} post{threads[forum.id].length !== 1 ? 's' : ''}
                              </p>
                              {threads[forum.id].map((thread) => (
                                <div key={thread.id} className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                                  <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1 min-w-0">
                                      <p className="text-sm font-medium text-gray-800 truncate">{thread.title}</p>
                                      <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{thread.body}</p>
                                    </div>
                                    <div className="flex flex-col items-end gap-1 shrink-0 text-xs text-gray-500">
                                      <div className="flex items-center gap-2">
                                        <span className="flex items-center gap-0.5"><MessageSquare size={11} /> {thread.comment_count ?? 0}</span>
                                        <span>{formatDate(thread.created_on)}</span>
                                      </div>
                                      <span className="text-gray-400">
                                        by {[thread.created_by?.firstname, thread.created_by?.lastname].filter(Boolean).join(' ') || 'Unknown'}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="px-6 py-4 border-t border-gray-200 text-sm text-gray-600">
          {filtered.length} forum{filtered.length !== 1 ? 's' : ''}
        </div>
      </main>
    </div>
  );
};

export default Forums;
