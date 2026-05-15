import { useState, useEffect, Fragment } from 'react';
import { Search, Check, X, ChevronRight } from 'lucide-react';
import { Input } from '../ui/input';
import { getEvents, approveEvent, rejectEvent } from '../../apiCalls/admin';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expanded, setExpanded] = useState(null);
  const [actionLoading, setActionLoading] = useState(null);

  const fetchEvents = async (status = '') => {
    setLoading(true);
    setError('');
    try {
      const res = await getEvents(status);
      setEvents(res.data);
    } catch {
      setError('Failed to load events.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchEvents(statusFilter); }, [statusFilter]);

  const handleApprove = async (id) => {
    setActionLoading(id);
    try {
      await approveEvent(id);
      setEvents(events.map(e => e.id === id ? { ...e, is_approved: true } : e));
    } catch (e) {
      alert(e.response?.data?.message || 'Action failed.');
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (id) => {
    if (!confirm('Reject and delete this event? This cannot be undone.')) return;
    setActionLoading(id);
    try {
      await rejectEvent(id);
      setEvents(events.filter(e => e.id !== id));
    } catch (e) {
      alert(e.response?.data?.message || 'Action failed.');
    } finally {
      setActionLoading(null);
    }
  };

  const filtered = events.filter(e =>
    !search ||
    e.name?.toLowerCase().includes(search.toLowerCase()) ||
    e.location?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-gray-100">
      <header className="px-6 py-4 bg-white border-b border-gray-200">
        <div className="text-2xl font-bold text-blue-600">Event Management</div>
      </header>

      <main className="flex-1 overflow-auto bg-white">
        <div className="px-6 py-4 flex items-center border-b border-gray-200 gap-4 flex-wrap">
          <div className="relative flex-1 min-w-48">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Search className="h-5 w-5 text-blue-600" />
            </div>
            <Input
              className="pl-10"
              placeholder="Search by name or location…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="border border-gray-300 rounded-md px-3 py-1.5 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All events</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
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
                  <th className="py-3 px-4 font-medium">Name</th>
                  <th className="py-3 px-4 font-medium">Type</th>
                  <th className="py-3 px-4 font-medium">Date</th>
                  <th className="py-3 px-4 font-medium">Location</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-gray-400">No events found.</td>
                  </tr>
                )}
                {filtered.map((ev) => (
                  <Fragment key={ev.id}>
                    <tr className={`hover:bg-gray-50 ${expanded === ev.id ? 'bg-blue-50' : ''}`}>
                      <td className="py-3 px-4 font-medium">{ev.name}</td>
                      <td className="py-3 px-4 capitalize">{ev.event_type}</td>
                      <td className="py-3 px-4">
                        {ev.date ? new Date(ev.date).toLocaleDateString() : '—'}
                      </td>
                      <td className="py-3 px-4">{ev.location}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${ev.is_approved ? 'bg-green-600' : 'bg-amber-500'}`} />
                          <span className={`text-sm ${ev.is_approved ? 'text-green-600' : 'text-amber-500'}`}>
                            {ev.is_approved ? 'Approved' : 'Pending'}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => setExpanded(expanded === ev.id ? null : ev.id)}
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center"
                          >
                            {expanded === ev.id ? 'Hide' : 'View'}
                            <ChevronRight className={`h-4 w-4 ml-0.5 transition-transform ${expanded === ev.id ? 'rotate-90' : ''}`} />
                          </button>
                          {!ev.is_approved && (
                            <button
                              onClick={() => handleApprove(ev.id)}
                              disabled={actionLoading === ev.id}
                              title="Approve"
                              className="text-green-600 hover:text-green-800 p-1 disabled:opacity-40"
                            >
                              <Check size={15} />
                            </button>
                          )}
                          <button
                            onClick={() => handleReject(ev.id)}
                            disabled={actionLoading === ev.id}
                            title="Reject / Delete"
                            className="text-red-500 hover:text-red-700 p-1 disabled:opacity-40"
                          >
                            <X size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                    {expanded === ev.id && (
                      <tr>
                        <td colSpan={6} className="bg-blue-50 px-8 py-4">
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                            <div>
                              <div className="font-medium text-gray-500">Capacity</div>
                              <div className="mt-1">{ev.capacity}</div>
                            </div>
                            <div>
                              <div className="font-medium text-gray-500">Registration open</div>
                              <div className="mt-1">{ev.is_open_for_registration ? 'Yes' : 'No'}</div>
                            </div>
                            <div>
                              <div className="font-medium text-gray-500">Created</div>
                              <div className="mt-1">
                                {ev.created_on ? new Date(ev.created_on).toLocaleDateString() : '—'}
                              </div>
                            </div>
                            {ev.description && (
                              <div className="col-span-3">
                                <div className="font-medium text-gray-500">Description</div>
                                <div className="mt-1 text-gray-700">{ev.description}</div>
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
          Showing {filtered.length} event{filtered.length !== 1 ? 's' : ''}
        </div>
      </main>
    </div>
  );
};

export default Events;
