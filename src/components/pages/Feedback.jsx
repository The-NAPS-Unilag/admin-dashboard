import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { Input } from '../ui/input';
import { getFeedback, updateFeedbackStatus } from '../../apiCalls/admin';

const statusColor = (s) =>
  ({ new: 'text-blue-600', in_progress: 'text-amber-500', resolved: 'text-green-600' }[s] ?? 'text-gray-600');
const statusDot = (s) =>
  ({ new: 'bg-blue-600', in_progress: 'bg-amber-500', resolved: 'bg-green-600' }[s] ?? 'bg-gray-600');

const Feedback = () => {
  const [items, setItems] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updating, setUpdating] = useState(null);

  const fetchFeedback = async (category = '', status = '') => {
    setLoading(true);
    setError('');
    try {
      const res = await getFeedback(category, status);
      setItems(res.data);
    } catch {
      setError('Failed to load feedback.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchFeedback(categoryFilter, statusFilter); }, [categoryFilter, statusFilter]);

  const handleStatusChange = async (id, status) => {
    setUpdating(id);
    try {
      await updateFeedbackStatus(id, status);
      setItems(items.map(f => f.id === id ? { ...f, status } : f));
    } catch (e) {
      alert(e.response?.data?.message || 'Update failed.');
    } finally {
      setUpdating(null);
    }
  };

  const filtered = items.filter(f =>
    !search ||
    f.subject?.toLowerCase().includes(search.toLowerCase()) ||
    f.user_name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-gray-100">
      <header className="px-6 py-4 bg-white border-b border-gray-200">
        <div className="text-2xl font-bold text-blue-600">Feedback &amp; Reports</div>
      </header>

      <main className="flex-1 overflow-auto bg-white">
        <div className="px-6 py-4 flex items-center border-b border-gray-200 gap-4 flex-wrap">
          <div className="relative flex-1 min-w-48">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Search className="h-5 w-5 text-blue-600" />
            </div>
            <Input
              className="pl-10"
              placeholder="Search by subject or user…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="border border-gray-300 rounded-md px-3 py-1.5 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="">All categories</option>
            <option value="bug">Bug</option>
            <option value="feature">Feature request</option>
            <option value="general">General</option>
          </select>
          <select
            className="border border-gray-300 rounded-md px-3 py-1.5 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All statuses</option>
            <option value="new">New</option>
            <option value="in_progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>

        {error && <div className="px-6 py-4 text-red-500 text-sm">{error}</div>}
        {loading ? (
          <div className="px-6 py-8 text-center text-gray-400">Loading…</div>
        ) : (
          <div className="px-6 py-4 overflow-x-auto">
            <table className="min-w-full bg-white">
              <thead>
                <tr className="bg-gray-100 text-left text-gray-600 text-sm">
                  <th className="py-3 px-4 font-medium">User</th>
                  <th className="py-3 px-4 font-medium">Subject</th>
                  <th className="py-3 px-4 font-medium">Category</th>
                  <th className="py-3 px-4 font-medium">Message</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium">Update</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-gray-400">No feedback found.</td>
                  </tr>
                )}
                {filtered.map((f) => (
                  <tr key={f.id} className="hover:bg-gray-50 align-top">
                    <td className="py-3 px-4">{f.user_name}</td>
                    <td className="py-3 px-4 font-medium">{f.subject}</td>
                    <td className="py-3 px-4 capitalize">{f.category}</td>
                    <td className="py-3 px-4 max-w-xs text-sm text-gray-600 truncate">{f.message}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${statusDot(f.status)}`} />
                        <span className={`text-sm capitalize ${statusColor(f.status)}`}>
                          {f.status?.replace('_', ' ')}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <select
                        className="border border-gray-300 rounded px-2 py-1 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:opacity-50"
                        value={f.status}
                        disabled={updating === f.id}
                        onChange={(e) => handleStatusChange(f.id, e.target.value)}
                      >
                        <option value="new">New</option>
                        <option value="in_progress">In Progress</option>
                        <option value="resolved">Resolved</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="px-6 py-4 border-t border-gray-200 text-sm text-gray-600">
          Showing {filtered.length} item{filtered.length !== 1 ? 's' : ''}
        </div>
      </main>
    </div>
  );
};

export default Feedback;
