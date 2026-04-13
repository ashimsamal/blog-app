// src/context/AuthContext.jsx
import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

// Demo Credentials - any username works if password is supplied.
const DEMO_PASSWORD = 'blog123';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // null = logged out

  /**
   * Attempt login.
   * Returns { success: true } or { success: false, error: string }.
   */
  const login = (username, password) => {
    const trimmedUsername = username.trim();
    if (!trimmedUsername) {
      return { success: false, error: 'Username is required.' };
    }
    if (!password) {
      return { success: false, error: 'Password is required.' };
    }
    if (password !== DEMO_PASSWORD) {
      return { success: false, error: 'Incorrect password. (Hint: blog123)' };
    }
    setUser({ username: trimmedUsername });
    return { success: true };
  };

  /** Clear Authentication State - logs out user. */
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

/** Convenience Hook - throw if used outside AuthProvider. */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}