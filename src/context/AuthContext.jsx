import { createContext, useContext, useState, useEffect } from 'react';
import { loginAdmin as loginApi } from '../apiCalls/admin';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('adminToken'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const res = await loginApi(email, password);
    const access_token = res?.data?.access_token;
    if (!access_token) {
      throw new Error('Login response had no access token. Check VITE_API_URL.');
    }
    localStorage.setItem('adminToken', access_token);
    setToken(access_token);
    return access_token;
  };

  const logout = () => {
    localStorage.removeItem('adminToken');
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
