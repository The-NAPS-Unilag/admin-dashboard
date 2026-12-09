import { useState, useEffect, Fragment } from 'react';
import { Search, ChevronRight, Check, X } from 'lucide-react';
import { Input } from '../ui/input';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { getResources, approveResource, rejectResource } from '../../apiCalls/admin';
import { formatDate } from '@/lib/dates';

const statusColor = (s) =>
  ({ approved: 'text-green-600', pending: 'text-amber-500', rejected: 'text-red-600' }[s] ?? 'text-gray-600');
const statusDot = (s) =>
  ({ approved: 'bg-green-600', pending: 'bg-amber-500', rejected: 'bg-red-600' }[s] ?? 'bg-gray-600');

const Resource = () => {
  const [resources, setResources] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expanded, setExpanded] = useState(null);
  const [actionLoading, setActionLoading] = useState(null);
  // Message handed over by the upload page ("Resource uploaded...").
  const location = useLocation();
  const navigate = useNavigate();
  const [notice, setNotice] = useState(location.state?.notice || '');
  useEffect(() => {
    if (location.state?.notice) {
      // Drop it from history so a refresh doesn't show it again.
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location.state, location.pathname, navigate]);

  const fetchResources = async (status = '') => {
    setLoading(true);
    setError('');
    try {
      const res = await getResources(status);
      setResources(res.data);
    } catch {
      setError('Failed to load resources.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchResources(statusFilter); }, [statusFilter]);

  const handleApprove = async (id) => {
    setActionLoading(id);
    try {
      await approveResource(id);
      setResources(resources.map(r => r.id === id ? { ...r, status: 'approved' } : r));
    } catch (e) {
      alert(e.response?.data?.message || 'Action failed.');
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (id) => {
    if (!confirm('Reject this resource?')) return;
    setActionLoading(id);
    try {
      await rejectResource(id);
      setResources(resources.map(r => r.id === id ? { ...r, status: 'rejected' } : r));
    } catch (e) {
      alert(e.response?.data?.message || 'Action failed.');
    } finally {
      setActionLoading(null);
    }
  };

  const filtered = resources.filter(r =>
    !search ||
    r.title?.toLowerCase().includes(search.toLowerCase()) ||
    r.author?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-gray-100">
      <header className="flex justify-between items-center px-6 py-4 bg-white border-b border-gray-200">
        <div className="text-2xl font-bold text-blue-600">Resource Management</div>
        <Link
          to="upload"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center text-sm gap-2"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0l-4 4m4-4v12" />
          </svg>
          Upload Resource
        </Link>
      </header>

      <main className="flex-1 overflow-auto bg-white">
        <div className="px-6 py-4 flex items-center border-b border-gray-200 gap-4 flex-wrap">
          <div className="relative flex-1 min-w-48">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Search className="h-5 w-5 text-blue-600" />
            </div>
            <Input
              className="pl-10"
              placeholder="Search by title or author…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="border border-gray-300 rounded-md px-3 py-1.5 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        {notice && (
          <div role="status" className="mx-6 mt-4 flex items-center justify-between rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
            {notice}
            <button type="button" onClick={() => setNotice('')} className="text-green-700 hover:text-green-900" aria-label="Dismiss">
              <X className="h-4 w-4" />
            </button>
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
                  <th className="py-3 px-4 font-medium">Title</th>
                  <th className="py-3 px-4 font-medium">Author</th>
                  <th className="py-3 px-4 font-medium">Course</th>
                  <th className="py-3 px-4 font-medium">Level</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-gray-400">No resources found.</td>
                  </tr>
                )}
                {filtered.map((r) => (
                  <Fragment key={r.id}>
                    <tr className={`hover:bg-gray-50 ${expanded === r.id ? 'bg-blue-50' : ''}`}>
                      <td className="py-3 px-4 font-medium">{r.title}</td>
                      <td className="py-3 px-4">{r.author}</td>
                      <td className="py-3 px-4">{r.course_title}</td>
                      <td className="py-3 px-4">{r.level}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${statusDot(r.status)}`} />
                          <span className={`text-sm capitalize ${statusColor(r.status)}`}>{r.status}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => setExpanded(expanded === r.id ? null : r.id)}
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center"
                          >
                            {expanded === r.id ? 'Hide' : 'View'}
                            <ChevronRight className={`h-4 w-4 ml-0.5 transition-transform ${expanded === r.id ? 'rotate-90' : ''}`} />
                          </button>
                          {r.status === 'pending' && (
                            <>
                              <button
                                onClick={() => handleApprove(r.id)}
                                disabled={actionLoading === r.id}
                                title="Approve"
                                className="text-green-600 hover:text-green-800 p-1 disabled:opacity-40"
                              >
                                <Check size={15} />
                              </button>
                              <button
                                onClick={() => handleReject(r.id)}
                                disabled={actionLoading === r.id}
                                title="Reject"
                                className="text-red-500 hover:text-red-700 p-1 disabled:opacity-40"
                              >
                                <X size={15} />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                    {expanded === r.id && (
                      <tr>
                        <td colSpan={6} className="bg-blue-50 px-8 py-4">
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                            <div>
                              <div className="font-medium text-gray-500">File Type</div>
                              <div className="mt-1">{r.file_type || '—'}</div>
                            </div>
                            <div>
                              <div className="font-medium text-gray-500">File Size</div>
                              <div className="mt-1">{r.file_size ? `${(r.file_size / 1024).toFixed(1)} KB` : '—'}</div>
                            </div>
                            <div>
                              <div className="font-medium text-gray-500">Uploaded</div>
                              <div className="mt-1">
                                {formatDate(r.uploaded_on)}
                              </div>
                            </div>
                            <div>
                              <div className="font-medium text-gray-500">Contributors</div>
                              <div className="mt-1">{r.contributors || '—'}</div>
                            </div>
                            {r.file_url && (
                              <div>
                                <div className="font-medium text-gray-500">File</div>
                                <a
                                  href={r.file_url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="mt-1 text-blue-600 hover:underline block"
                                >
                                  View file
                                </a>
                              </div>
                            )}
                          </div>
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
          Showing {filtered.length} resource{filtered.length !== 1 ? 's' : ''}
        </div>
      </main>
    </div>
  );
};

export default Resource;
