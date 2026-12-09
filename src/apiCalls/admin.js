import axios, { API_URL } from './client';

const apiUrl = API_URL;
const apiKey = import.meta.env.VITE_API_KEY || '';

const authHeaders = () => ({
  Authorization: `Bearer ${localStorage.getItem('adminToken') || ''}`,
  'X-API-Key': apiKey,
});

const keyOnlyHeaders = () => ({
  'X-API-Key': apiKey,
});

// --- Auth ---
export const loginAdmin = (email, password) =>
  axios.post(`${apiUrl}/admins/login`, { email, password }, { headers: keyOnlyHeaders() });

// --- Users ---
export const getUsers = (search = '') =>
  axios.get(`${apiUrl}/admins/users`, {
    headers: authHeaders(),
    params: search ? { search } : {},
  });

export const deactivateUser = (id) =>
  axios.put(`${apiUrl}/admins/users/${id}/deactivate`, {}, { headers: authHeaders() });

export const reactivateUser = (id) =>
  axios.put(`${apiUrl}/admins/users/${id}/reactivate`, {}, { headers: authHeaders() });

export const deleteUser = (id) =>
  axios.delete(`${apiUrl}/admins/users/${id}`, { headers: authHeaders() });

// --- Resources ---
export const getResources = (status = '') =>
  axios.get(`${apiUrl}/admins/resources`, {
    headers: authHeaders(),
    params: status ? { status } : {},
  });

export const approveResource = (id) =>
  axios.put(`${apiUrl}/admins/resources/${id}/approve`, {}, { headers: authHeaders() });

export const rejectResource = (id) =>
  axios.put(`${apiUrl}/admins/resources/${id}/reject`, {}, { headers: authHeaders() });

// Multipart upload. Don't set Content-Type yourself: the browser adds the
// multipart boundary. onUploadProgress gets a 0-100 percentage.
export const uploadResource = (formData, onUploadProgress) =>
  axios.post(`${apiUrl}/resources/`, formData, {
    headers: authHeaders(),
    onUploadProgress: (e) => {
      if (onUploadProgress && e.total) onUploadProgress(Math.round((e.loaded / e.total) * 100));
    },
  });

// --- Events ---
export const getEvents = (status = '') =>
  axios.get(`${apiUrl}/admins/events`, {
    headers: authHeaders(),
    params: status ? { status } : {},
  });

export const approveEvent = (id) =>
  axios.put(`${apiUrl}/admins/events/${id}/approve`, {}, { headers: authHeaders() });

export const rejectEvent = (id) =>
  axios.delete(`${apiUrl}/admins/events/${id}/reject`, { headers: authHeaders() });

// --- Mentorship ---
export const getMenteeApplications = (status = '') =>
  axios.get(`${apiUrl}/admins/mentee-applications`, {
    headers: authHeaders(),
    params: status ? { status } : {},
  });

export const approveMenteeApplication = (id) =>
  axios.put(`${apiUrl}/admins/mentee-applications/${id}/approve`, {}, { headers: authHeaders() });

export const rejectMenteeApplication = (id) =>
  axios.put(`${apiUrl}/admins/mentee-applications/${id}/reject`, {}, { headers: authHeaders() });

export const getMentorApplications = (status = '') =>
  axios.get(`${apiUrl}/admins/mentor-applications`, {
    headers: authHeaders(),
    params: status ? { status } : {},
  });

export const approveMentorApplication = (id) =>
  axios.put(`${apiUrl}/admins/mentor-applications/${id}/approve`, {}, { headers: authHeaders() });

export const rejectMentorApplication = (id) =>
  axios.put(`${apiUrl}/admins/mentor-applications/${id}/reject`, {}, { headers: authHeaders() });

export const createPairing = (mentor_id, mentee_id) =>
  axios.post(`${apiUrl}/admins/mentorship/pairings`, { mentor_id, mentee_id }, { headers: authHeaders() });

// --- Feedback ---
export const getFeedback = (category = '', status = '') =>
  axios.get(`${apiUrl}/admins/feedback`, {
    headers: authHeaders(),
    params: { ...(category && { category }), ...(status && { status }) },
  });

export const updateFeedbackStatus = (id, status) =>
  axios.put(`${apiUrl}/admins/feedback/${id}/status`, { status }, { headers: authHeaders() });

// --- Analytics ---
export const getAnalyticsSummary = () =>
  axios.get(`${apiUrl}/admins/analytics/summary`, { headers: authHeaders() });

export const exportUsersCsv = () =>
  axios.get(`${apiUrl}/admins/analytics/export/users.csv`, {
    headers: authHeaders(),
    responseType: 'blob',
  });

export const exportSummaryPdf = () =>
  axios.get(`${apiUrl}/admins/analytics/export/summary.pdf`, {
    headers: authHeaders(),
    responseType: 'blob',
  });

// --- Audit Logs ---
export const getAuditLogs = () =>
  axios.get(`${apiUrl}/admins/audit-logs`, { headers: authHeaders() });

// --- Forums ---
export const getForums = () =>
  axios.get(`${apiUrl}/forums/`, { headers: authHeaders() });

export const createForum = (data) =>
  axios.post(`${apiUrl}/forums/`, data, { headers: authHeaders() });

export const deleteForum = (id) =>
  axios.delete(`${apiUrl}/forums/${id}`, { headers: authHeaders() });

export const getForumThreads = (forumId) =>
  axios.get(`${apiUrl}/forums/${forumId}/threads`, { headers: authHeaders() });
