import axios from 'axios';

// One place for behaviour every admin API call needs.
//
// 1. Expired or invalid admin token: flask-jwt-extended answers 401 (expired /
//    missing) or 422 with a "msg" body (malformed token, bad signature). Sign
//    out and go back to the login page instead of leaving every page stuck on
//    "Failed to load".
// 2. flask-jwt-extended puts its error text in "msg"; pages read "message".
// 3. If VITE_API_URL is missing in a deploy, "/api/..." hits the dashboard
//    host, and the SPA rewrite answers with index.html (HTML, status 200).
//    Pages would then call .map() on a string and crash the whole app.
//    Turn that into a normal error instead.

export const API_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, '');

if (!import.meta.env.VITE_API_URL) {
  console.error(
    'VITE_API_URL is not set. API calls will go to /api on this host. ' +
      'Set it to the API origin + /api (e.g. https://api.example.com/api) and rebuild.'
  );
}

const looksLikeHtml = (response) => {
  const type = response?.headers?.['content-type'] || '';
  return type.includes('text/html');
};

axios.interceptors.response.use(
  (response) => {
    if (response.config?.url?.startsWith(API_URL) && looksLikeHtml(response)) {
      const error = new Error('The API returned a web page instead of data. Check VITE_API_URL.');
      error.response = {
        ...response,
        data: { message: 'Cannot reach the API. Check the VITE_API_URL setting.' },
      };
      return Promise.reject(error);
    }
    return response;
  },
  (error) => {
    const res = error?.response;
    if (res?.data && typeof res.data === 'object' && !res.data.message && res.data.msg) {
      res.data.message = res.data.msg;
    }
    const isJwtError = res?.status === 401 || (res?.status === 422 && res?.data?.msg);
    if (isJwtError && localStorage.getItem('adminToken')) {
      localStorage.removeItem('adminToken');
      if (window.location.pathname !== '/') {
        window.location.assign('/');
      }
    }
    return Promise.reject(error);
  }
);

export default axios;
