import { createContext, useContext, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { api } from '../api/client.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('hb_user');
    return saved ? JSON.parse(saved) : null;
  });

  function storeSession(data) {
    localStorage.setItem('hb_token', data.token);
    localStorage.setItem('hb_user', JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  }

  async function login(values) {
    try {
      const { data } = await api.post('/auth/login', values);
      toast.success('Welcome back');
      return storeSession(data);
    } catch (error) {
      toast.error(error.response?.data?.non_field_errors?.[0] || 'Sign in failed. Check the API server and credentials.');
      throw error;
    }
  }

  async function register(values) {
    try {
      const { data } = await api.post('/auth/register', values);
      toast.success('Account created');
      return storeSession(data);
    } catch (error) {
      toast.error('Account creation failed. Please review the form and try again.');
      throw error;
    }
  }

  function logout() {
    localStorage.removeItem('hb_token');
    localStorage.removeItem('hb_user');
    setUser(null);
  }

  const value = useMemo(() => ({ user, login, register, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
