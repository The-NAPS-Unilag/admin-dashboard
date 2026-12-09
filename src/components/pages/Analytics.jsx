import { useState, useEffect } from 'react';
import { Users, BookOpen, Calendar, Heart, Download, FileText } from 'lucide-react';
import { getAnalyticsSummary, exportUsersCsv, exportSummaryPdf } from '../../apiCalls/admin';

const StatCard = ({ title, value, icon: Icon, color }) => (
  <div className="bg-white rounded-xl border border-gray-200 p-6 flex items-start gap-4">
    <div className={`p-3 rounded-lg ${color}`}>
      <Icon className="h-5 w-5 text-white" />
    </div>
    <div>
      <div className="text-2xl font-bold text-gray-900">{value ?? '—'}</div>
      <div className="text-sm font-medium text-gray-600">{title}</div>
    </div>
  </div>
);

const Analytics = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [exporting, setExporting] = useState('');

  useEffect(() => {
    getAnalyticsSummary()
      .then((res) => setStats(res.data.stats))
      .catch(() => setError('Failed to load statistics.'))
      .finally(() => setLoading(false));
  }, []);

  const handleExport = async (type) => {
    setExporting(type);
    try {
      const res = type === 'csv' ? await exportUsersCsv() : await exportSummaryPdf();
      const mime = type === 'csv' ? 'text/csv' : 'application/pdf';
      const filename = type === 'csv' ? 'users.csv' : 'summary_report.pdf';
      const url = URL.createObjectURL(new Blob([res.data], { type: mime }));
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      // Firefox needs the link in the page; revoking at once can cancel the
      // download in Safari.
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (e) {
      // With responseType 'blob' the error body is a Blob, not JSON.
      let message = e.response?.data?.message;
      if (!message && e.response?.data instanceof Blob) {
        try {
          message = JSON.parse(await e.response.data.text()).message;
        } catch {
          /* not JSON */
        }
      }
      alert(message || 'Export failed.');
    } finally {
      setExporting('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-100">
      <header className="flex justify-between items-center px-6 py-4 bg-white border-b border-gray-200">
        <div className="text-2xl font-bold text-blue-600">Platform Analytics</div>
        <div className="flex gap-3">
          <button
            onClick={() => handleExport('csv')}
            disabled={!!exporting}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-4 py-2 rounded-lg text-sm"
          >
            <Download size={15} />
            {exporting === 'csv' ? 'Exporting…' : 'Users CSV'}
          </button>
          <button
            onClick={() => handleExport('pdf')}
            disabled={!!exporting}
            className="flex items-center gap-2 border border-blue-600 text-blue-600 hover:bg-blue-50 disabled:opacity-60 px-4 py-2 rounded-lg text-sm"
          >
            <FileText size={15} />
            {exporting === 'pdf' ? 'Exporting…' : 'Summary PDF'}
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-auto bg-gray-50 p-6">
        {error && <div className="text-red-500 text-sm mb-4">{error}</div>}
        {loading ? (
          <div className="py-8 text-center text-gray-400">Loading statistics…</div>
        ) : (
          <>
            <h2 className="text-base font-semibold text-gray-500 uppercase tracking-wide mb-3">Users</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <StatCard title="Total Users" value={stats?.users?.total} icon={Users} color="bg-blue-600" />
              <StatCard title="Total Mentors" value={stats?.users?.mentors} icon={Users} color="bg-purple-600" />
              <StatCard title="New (Last 30 Days)" value={stats?.users?.new_last_30_days} icon={Users} color="bg-teal-600" />
            </div>

            <h2 className="text-base font-semibold text-gray-500 uppercase tracking-wide mb-3">Resources</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <StatCard title="Total Resources" value={stats?.resources?.total} icon={BookOpen} color="bg-green-600" />
              <StatCard title="Pending Approval" value={stats?.resources?.pending} icon={BookOpen} color="bg-amber-500" />
            </div>

            <h2 className="text-base font-semibold text-gray-500 uppercase tracking-wide mb-3">Events</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <StatCard title="Total Events" value={stats?.events?.total} icon={Calendar} color="bg-indigo-600" />
              <StatCard title="Upcoming Events" value={stats?.events?.upcoming} icon={Calendar} color="bg-cyan-600" />
            </div>

            <h2 className="text-base font-semibold text-gray-500 uppercase tracking-wide mb-3">Mentorship</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <StatCard title="Active Pairings" value={stats?.mentorships?.active_pairings} icon={Heart} color="bg-rose-600" />
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default Analytics;
