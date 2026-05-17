import { useState, useEffect } from 'react';
import { Check, X } from 'lucide-react';
import { Input } from '../ui/input';
import {
  getMenteeApplications, approveMenteeApplication, rejectMenteeApplication,
  getMentorApplications, approveMentorApplication, rejectMentorApplication,
  createPairing,
} from '../../apiCalls/admin';

const statusColor = (s) =>
  ({ approved: 'text-green-600', pending: 'text-amber-500', rejected: 'text-red-600' }[s] ?? 'text-gray-600');
const statusDot = (s) =>
  ({ approved: 'bg-green-600', pending: 'bg-amber-500', rejected: 'bg-red-600' }[s] ?? 'bg-gray-600');

const ApplicationTable = ({ apps, onApprove, onReject, actionLoading, type }) => (
  <div className="overflow-x-auto">
    <table className="min-w-full bg-white">
      <thead>
        <tr className="bg-gray-100 text-left text-gray-600 text-sm">
          {type === 'mentor' ? (
            <>
              <th className="py-3 px-4 font-medium">Name</th>
              <th className="py-3 px-4 font-medium">Email</th>
              <th className="py-3 px-4 font-medium">Expertise</th>
              <th className="py-3 px-4 font-medium">Mode</th>
            </>
          ) : (
            <>
              <th className="py-3 px-4 font-medium">Student ID</th>
              <th className="py-3 px-4 font-medium">Matric</th>
              <th className="py-3 px-4 font-medium">Level</th>
              <th className="py-3 px-4 font-medium">Interests</th>
            </>
          )}
          <th className="py-3 px-4 font-medium">Status</th>
          <th className="py-3 px-4 font-medium">Actions</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200">
        {apps.length === 0 && (
          <tr>
            <td colSpan={6} className="py-8 text-center text-gray-400">No applications found.</td>
          </tr>
        )}
        {apps.map((app) => (
          <tr key={app.id} className="hover:bg-gray-50">
            {type === 'mentor' ? (
              <>
                <td className="py-3 px-4">{app.applicant_name || `#${app.applicant_id}`}</td>
                <td className="py-3 px-4">{app.applicant_email || '—'}</td>
                <td className="py-3 px-4">{app.area_of_expertise}</td>
                <td className="py-3 px-4">{app.preferred_mode}</td>
              </>
            ) : (
              <>
                <td className="py-3 px-4">#{app.student_id}</td>
                <td className="py-3 px-4">{app.matric_no}</td>
                <td className="py-3 px-4">{app.level}</td>
                <td className="py-3 px-4 max-w-xs truncate">{app.areas_of_interest}</td>
              </>
            )}
            <td className="py-3 px-4">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${statusDot(app.status)}`} />
                <span className={`text-sm capitalize ${statusColor(app.status)}`}>{app.status}</span>
              </div>
            </td>
            <td className="py-3 px-4">
              {app.status === 'pending' && (
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onApprove(app.id)}
                    disabled={actionLoading === app.id}
                    title="Approve"
                    className="text-green-600 hover:text-green-800 p-1 disabled:opacity-40"
                  >
                    <Check size={15} />
                  </button>
                  <button
                    onClick={() => onReject(app.id)}
                    disabled={actionLoading === app.id}
                    title="Reject"
                    className="text-red-500 hover:text-red-700 p-1 disabled:opacity-40"
                  >
                    <X size={15} />
                  </button>
                </div>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Mentorship = () => {
  const [tab, setTab] = useState('mentee');
  const [menteeApps, setMenteeApps] = useState([]);
  const [mentorApps, setMentorApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(null);
  const [pairMentorId, setPairMentorId] = useState('');
  const [pairMenteeId, setPairMenteeId] = useState('');
  const [pairMsg, setPairMsg] = useState('');
  const [pairSuccess, setPairSuccess] = useState(false);

  useEffect(() => {
    setLoading(true);
    Promise.all([getMenteeApplications(), getMentorApplications()])
      .then(([menteeRes, mentorRes]) => {
        setMenteeApps(menteeRes.data);
        setMentorApps(mentorRes.data);
      })
      .catch(() => setError('Failed to load applications.'))
      .finally(() => setLoading(false));
  }, []);

  const handleApproveMentee = async (id) => {
    setActionLoading(id);
    try {
      await approveMenteeApplication(id);
      setMenteeApps(menteeApps.map(a => a.id === id ? { ...a, status: 'approved' } : a));
    } catch (e) { alert(e.response?.data?.message || 'Failed.'); }
    finally { setActionLoading(null); }
  };

  const handleRejectMentee = async (id) => {
    if (!confirm('Reject this application?')) return;
    setActionLoading(id);
    try {
      await rejectMenteeApplication(id);
      setMenteeApps(menteeApps.map(a => a.id === id ? { ...a, status: 'rejected' } : a));
    } catch (e) { alert(e.response?.data?.message || 'Failed.'); }
    finally { setActionLoading(null); }
  };

  const handleApproveMentor = async (id) => {
    setActionLoading(id);
    try {
      await approveMentorApplication(id);
      setMentorApps(mentorApps.map(a => a.id === id ? { ...a, status: 'approved' } : a));
    } catch (e) { alert(e.response?.data?.message || 'Failed.'); }
    finally { setActionLoading(null); }
  };

  const handleRejectMentor = async (id) => {
    if (!confirm('Reject this application?')) return;
    setActionLoading(id);
    try {
      await rejectMentorApplication(id);
      setMentorApps(mentorApps.map(a => a.id === id ? { ...a, status: 'rejected' } : a));
    } catch (e) { alert(e.response?.data?.message || 'Failed.'); }
    finally { setActionLoading(null); }
  };

  const handleCreatePairing = async (e) => {
    e.preventDefault();
    setPairMsg('');
    setPairSuccess(false);
    if (!pairMentorId || !pairMenteeId) { setPairMsg('Both IDs are required.'); return; }
    try {
      await createPairing(Number(pairMentorId), Number(pairMenteeId));
      setPairMsg('Pairing created successfully.');
      setPairSuccess(true);
      setPairMentorId('');
      setPairMenteeId('');
    } catch (err) {
      setPairMsg(err.response?.data?.message || 'Failed to create pairing.');
    }
  };

  const tabs = [
    { id: 'mentee', label: 'Mentee Applications' },
    { id: 'mentor', label: 'Mentor Applications' },
    { id: 'pairing', label: 'Create Pairing' },
  ];

  return (
    <div className="flex flex-col h-full bg-gray-100">
      <header className="px-6 py-4 bg-white border-b border-gray-200">
        <div className="text-2xl font-bold text-blue-600">Mentorship Approvals</div>
      </header>

      <main className="flex-1 overflow-auto bg-white">
        <div className="px-6 border-b border-gray-200">
          <div className="flex gap-6">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`py-3 text-sm font-medium border-b-2 transition-colors ${
                  tab === t.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="px-6 py-4">
          {error && <div className="text-red-500 text-sm mb-4">{error}</div>}
          {loading ? (
            <div className="py-8 text-center text-gray-400">Loading…</div>
          ) : (
            <>
              {tab === 'mentee' && (
                <ApplicationTable
                  apps={menteeApps}
                  onApprove={handleApproveMentee}
                  onReject={handleRejectMentee}
                  actionLoading={actionLoading}
                  type="mentee"
                />
              )}
              {tab === 'mentor' && (
                <ApplicationTable
                  apps={mentorApps}
                  onApprove={handleApproveMentor}
                  onReject={handleRejectMentor}
                  actionLoading={actionLoading}
                  type="mentor"
                />
              )}
              {tab === 'pairing' && (
                <div className="max-w-md pt-2">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4">Create Mentorship Pairing</h2>
                  <form onSubmit={handleCreatePairing} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Mentor
                      </label>
                      {(() => {
                        const approved = mentorApps.filter(a => a.status === 'approved');
                        return (
                          <select
                            value={pairMentorId}
                            onChange={(e) => setPairMentorId(e.target.value)}
                            className="w-full h-9 rounded-md border border-input bg-white px-3 py-1 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring"
                          >
                            <option value="">— Select a mentor —</option>
                            {approved.length === 0
                              ? <option disabled>No approved mentors yet</option>
                              : approved.map(a => (
                                  <option key={a.applicant_id} value={a.applicant_id}>
                                    {a.applicant_name || `User #${a.applicant_id}`}
                                  </option>
                                ))
                            }
                          </select>
                        );
                      })()}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Mentee
                      </label>
                      {(() => {
                        const approved = menteeApps.filter(a => a.status === 'approved');
                        return (
                          <select
                            value={pairMenteeId}
                            onChange={(e) => setPairMenteeId(e.target.value)}
                            className="w-full h-9 rounded-md border border-input bg-white px-3 py-1 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring"
                          >
                            <option value="">— Select a mentee —</option>
                            {approved.length === 0
                              ? <option disabled>No approved mentees yet</option>
                              : approved.map(a => (
                                  <option key={a.student_id} value={a.student_id}>
                                    {a.matric_no} — Level {a.level}
                                  </option>
                                ))
                            }
                          </select>
                        );
                      })()}
                    </div>
                    {pairMsg && (
                      <div className={`text-sm px-3 py-2 rounded ${pairSuccess ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                        {pairMsg}
                      </div>
                    )}
                    <button
                      type="submit"
                      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-sm font-medium"
                    >
                      Create Pairing
                    </button>
                  </form>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default Mentorship;
