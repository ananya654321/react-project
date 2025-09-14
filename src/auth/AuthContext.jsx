import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);
const LS_USER = 'auth:user';
const LS_AUTH = 'auth:isAuthenticated';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [flash, setFlash] = useState(null);

  // hydrate from localStorage on first load
  useEffect(() => {
    const storedUser = localStorage.getItem(LS_USER);
    const storedAuth = localStorage.getItem(LS_AUTH);
    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedAuth === 'true') setIsAuthenticated(true);
  }, []);

  const showFlash = (type, message) => {
    setFlash({ type, message });
    window.clearTimeout(showFlash._t);
    showFlash._t = window.setTimeout(() => setFlash(null), 2000);
  };

  const signup = (username, password) => {
    const newUser = { username, password };
    localStorage.setItem(LS_USER, JSON.stringify(newUser));
    setUser(newUser);
    setIsAuthenticated(false);
    showFlash('success', 'Signup successful. Please log in.');
    return true;
  };

  const login = (username, password) => {
    const raw = localStorage.getItem(LS_USER);
    if (!raw) {
      showFlash('error', 'No account found. Please sign up.');
      return false;
    }
    const saved = JSON.parse(raw);
    if (saved.username === username && saved.password === password) {
      localStorage.setItem(LS_AUTH, 'true');
      setIsAuthenticated(true);
      showFlash('success', 'Login successful!');
      return true;
    }
    showFlash('error', 'Invalid username or password.');
    return false;
  };

  const logout = () => {
    localStorage.removeItem(LS_USER);
    localStorage.removeItem(LS_AUTH);
    setUser(null);
    setIsAuthenticated(false);
    showFlash('success', 'Logged out.');
  };

  const value = useMemo(
    () => ({ user, isAuthenticated, signup, login, logout, flash }),
    [user, isAuthenticated, flash]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
