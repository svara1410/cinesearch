import React, { createContext, useContext, useState, useEffect } from 'react';
import { getProfile } from '../api';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(null);
  const [token,   setToken]   = useState(() => localStorage.getItem('cs_token') || null);
  const [loading, setLoading] = useState(true);

  // On mount — restore session
  useEffect(() => {
    const restore = async () => {
      if (token) {
        try {
          const data = await getProfile(token);
          if (data._id) setUser(data);
          else logout();
        } catch { logout(); }
      }
      setLoading(false);
    };
    restore();
  }, []);  // eslint-disable-line

  const login = (userData, jwt) => {
    setUser(userData);
    setToken(jwt);
    localStorage.setItem('cs_token', jwt);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('cs_token');
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}
