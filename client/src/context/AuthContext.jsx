import { createContext, useContext, useMemo, useState } from 'react';
import { api } from '../api/client';

const AuthContext = createContext(null);

function readUser() {
  try {
    return JSON.parse(localStorage.getItem('user'));
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readUser);

  const save = ({ user: u, access_token }) => {
    try {
      localStorage.setItem('token', access_token);
      localStorage.setItem('user', JSON.stringify(u));
    } catch {
      /* storage unavailable: session lasts until refresh */
    }
    setUser(u);
  };

  const value = useMemo(
    () => ({
      user,
      isLibrarian: user?.role === 'LIBRARIAN',
      login: async (email, password) =>
        save(await api('/auth/login', { method: 'POST', body: { email, password } })),
      register: async (name, email, password) =>
        save(await api('/auth/register', { method: 'POST', body: { name, email, password } })),
      logout: () => {
        try {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        } catch {
          /* ignore */
        }
        setUser(null);
      },
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
