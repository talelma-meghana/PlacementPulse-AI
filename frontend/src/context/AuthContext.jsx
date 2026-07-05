import { useMemo, useState } from 'react';

import { AuthContext } from './auth-context.js';
import { api, unwrap } from '../services/api.js';

const readUser = () => {
  try {
    return JSON.parse(localStorage.getItem('placementpulse_user'));
  } catch {
    return null;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readUser);

  const persistSession = (payload) => {
    localStorage.setItem('placementpulse_access_token', payload.accessToken);
    localStorage.setItem('placementpulse_refresh_token', payload.refreshToken);
    localStorage.setItem('placementpulse_user', JSON.stringify(payload.user));
    setUser(payload.user);
  };

  const login = async (credentials) => {
    const payload = unwrap(await api.post('/auth/login', credentials));
    persistSession(payload);
    return payload.user;
  };

  const register = async (values) => {
    const payload = unwrap(await api.post('/auth/register', values));
    persistSession(payload);
    return payload.user;
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } finally {
      localStorage.removeItem('placementpulse_access_token');
      localStorage.removeItem('placementpulse_refresh_token');
      localStorage.removeItem('placementpulse_user');
      setUser(null);
    }
  };

  const value = useMemo(() => ({ user, isAuthenticated: Boolean(user), login, register, logout }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
