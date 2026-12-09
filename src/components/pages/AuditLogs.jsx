import { useState, useEffect } from 'react';
import { getAuditLogs } from '../../apiCalls/admin';
import { formatDateTime } from '@/lib/dates';

const AuditLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getAuditLogs()
      .then((res) => setLogs(res.data))
      .catch((e) => {
        if (e.response?.status === 403) {
          setError('Access denied. Super admin access only.');
        } else {
          setError('Failed to load audit logs.');
        }
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex flex-col h-full bg-gray-100">
      <header className="px-6 py-4 bg-white border-b border-gray-200">
        <div className="text-2xl font-bold text-blue-600">Audit Logs</div>
      </header>

      <main className="flex-1 overflow-auto bg-white">
        {loading && (
          <div className="px-6 py-8 text-center text-gray-400">Loading…</div>
        )}
        {error && (
          <div className="px-6 py-8 text-center">
            <div className="text-red-500 text-sm">{error}</div>
          </div>
        )}
        {!loading && !error && (
          <div className="px-6 py-4 overflow-x-auto">
            <table className="min-w-full bg-white">
              <thead>
                <tr className="bg-gray-100 text-left text-gray-600 text-sm">
                  <th className="py-3 px-4 font-medium">Admin</th>
                  <th className="py-3 px-4 font-medium">Action</th>
                  <th className="py-3 px-4 font-medium">Details</th>
                  <th className="py-3 px-4 font-medium">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {logs.length === 0 && (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-gray-400">No audit logs found.</td>
                  </tr>
                )}
                {logs.map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50">
                    <td className="py-3 px-4">{log.admin_name || `#${log.admin_id}`}</td>
                    <td className="py-3 px-4 font-medium">{log.action}</td>
                    <td className="py-3 px-4 text-gray-600 text-sm">{log.details || '—'}</td>
                    <td className="py-3 px-4 text-gray-500 text-sm">
                      {formatDateTime(log.timestamp)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="py-4 text-sm text-gray-600">
              {logs.length} log{logs.length !== 1 ? 's' : ''}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AuditLogs;
