import { useState, useEffect, Fragment } from 'react';
import { Search, SlidersVertical, ChevronRight, Trash2, UserX, UserCheck } from 'lucide-react';
import { Input } from '../ui/input';
import { getUsers, deactivateUser, reactivateUser, deleteUser } from '../../apiCalls/admin';

const User = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expanded, setExpanded] = useState(null);
  const [actionLoading, setActionLoading] = useState(null);

  const fetchUsers = async (q = '') => {
    setLoading(true);
    setError('');
    try {
      const res = await getUsers(q);
      setUsers(res.data);
    } catch {
      setError('Failed to load users.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchUsers(search);
  };

  const handleDeactivate = async (id) => {
    if (!confirm('Deactivate this user?')) return;
    setActionLoading(id);
    try {
      await deactivateUser(id);
      setUsers(users.map(u => u.id === id ? { ...u, is_active: false } : u));
    } catch (e) {
      alert(e.response?.data?.message || 'Action failed.');
    } finally {
      setActionLoading(null);
    }
  };

  const handleReactivate = async (id) => {
    setActionLoading(id);
    try {
      await reactivateUser(id);
      setUsers(users.map(u => u.id === id ? { ...u, is_active: true } : u));
    } catch (e) {
      alert(e.response?.data?.message || 'Action failed.');
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Permanently delete this user? This cannot be undone.')) return;
    setActionLoading(id);
    try {
      await deleteUser(id);
      setUsers(users.filter(u => u.id !== id));
    } catch (e) {
      alert(e.response?.data?.message || 'Delete failed.');
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-100">
      <header className="flex justify-between items-center px-6 py-4 bg-white border-b border-gray-200">
        <div className="text-2xl font-bold text-blue-600">User Management</div>
      </header>

      <main className="flex-1 overflow-auto bg-white">
        <form onSubmit={handleSearch} className="px-6 py-4 flex items-center border-b border-gray-200 gap-4">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Search className="h-5 w-5 text-blue-600" />
            </div>
            <Input
              className="pl-10"
              placeholder="Search by name, email, or matric number…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="border border-gray-300 rounded-md px-4 py-1.5 hover:bg-gray-100 text-gray-700 text-sm flex items-center gap-2"
          >
            Search <SlidersVertical size={16} />
          </button>
        </form>

        {error && <div className="px-6 py-4 text-red-500 text-sm">{error}</div>}
        {loading ? (
          <div className="px-6 py-8 text-center text-gray-400">Loading…</div>
        ) : (
          <div className="px-6 py-4 overflow-x-auto">
            <table className="min-w-full bg-white">
              <thead>
                <tr className="bg-gray-100 text-left text-gray-600 text-sm">
                  <th className="py-3 px-4 font-medium">Name</th>
                  <th className="py-3 px-4 font-medium">Email</th>
                  <th className="py-3 px-4 font-medium">Matric</th>
                  <th className="py-3 px-4 font-medium">Level</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-gray-400">No users found.</td>
                  </tr>
                )}
                {users.map((user) => (
                  <Fragment key={user.id}>
                    <tr className={`hover:bg-gray-50 ${expanded === user.id ? 'bg-blue-50' : ''}`}>
                      <td className="py-3 px-4">{user.firstname} {user.lastname}</td>
                      <td className="py-3 px-4">{user.email}</td>
                      <td className="py-3 px-4">{user.matric_no || '—'}</td>
                      <td className="py-3 px-4">{user.current_level || '—'}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${user.is_active ? 'bg-green-600' : 'bg-red-600'}`} />
                          <span className={`text-sm ${user.is_active ? 'text-green-600' : 'text-red-600'}`}>
                            {user.is_active ? 'Active' : 'Inactive'}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => setExpanded(expanded === user.id ? null : user.id)}
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center"
                          >
                            {expanded === user.id ? 'Hide' : 'View'}
                            <ChevronRight className={`h-4 w-4 ml-0.5 transition-transform ${expanded === user.id ? 'rotate-90' : ''}`} />
                          </button>
                          {user.is_active ? (
                            <button
                              onClick={() => handleDeactivate(user.id)}
                              disabled={actionLoading === user.id}
                              title="Deactivate"
                              className="text-amber-500 hover:text-amber-700 p-1 rounded disabled:opacity-40"
                            >
                              <UserX size={15} />
                            </button>
                          ) : (
                            <button
                              onClick={() => handleReactivate(user.id)}
                              disabled={actionLoading === user.id}
                              title="Reactivate"
                              className="text-green-600 hover:text-green-800 p-1 rounded disabled:opacity-40"
                            >
                              <UserCheck size={15} />
                            </button>
                          )}
                          <button
                            onClick={() => handleDelete(user.id)}
                            disabled={actionLoading === user.id}
                            title="Delete"
                            className="text-red-500 hover:text-red-700 p-1 rounded disabled:opacity-40"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                    {expanded === user.id && (
                      <tr>
                        <td colSpan={6} className="bg-blue-50 px-8 py-4">
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                            <div>
                              <div className="font-medium text-gray-500">Department</div>
                              <div className="mt-1">{user.department || '—'}</div>
                            </div>
                            <div>
                              <div className="font-medium text-gray-500">Verified by admin</div>
                              <div className="mt-1">{user.is_verified ? 'Yes' : 'No'}</div>
                            </div>
                            <div>
                              <div className="font-medium text-gray-500">Email confirmed</div>
                              <div className="mt-1">{user.is_confirmed ? 'Yes' : 'No'}</div>
                            </div>
                            <div>
                              <div className="font-medium text-gray-500">Mentor</div>
                              <div className="mt-1">{user.is_mentor ? 'Yes' : 'No'}</div>
                            </div>
                            <div>
                              <div className="font-medium text-gray-500">Joined</div>
                              <div className="mt-1">
                                {user.created_at ? new Date(user.created_at).toLocaleDateString() : '—'}
                              </div>
                            </div>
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
          Showing {users.length} user{users.length !== 1 ? 's' : ''}
        </div>
      </main>
    </div>
  );
};

export default User;
