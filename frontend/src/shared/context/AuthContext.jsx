import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { getMeRequest, logoutRequest } from "../api/authApi";

const AuthContext = createContext(null);

const TOKEN_KEY = "crm_token";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [loading, setLoading] = useState(true); // verifying token on boot

  // On mount: verify existing token
  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    getMeRequest(token)
      .then(({ user }) => setUser(user))
      .catch(() => {
        // Token invalid/expired — clear it
        localStorage.removeItem(TOKEN_KEY);
        setToken(null);
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /**
   * Called after a successful login API response
   */
  const saveAuth = useCallback((newToken, newUser) => {
    localStorage.setItem(TOKEN_KEY, newToken);
    setToken(newToken);
    setUser(newUser);
  }, []);

  /**
   * Logout
   */
  const logout = useCallback(async () => {
    if (token) {
      try { await logoutRequest(token); } catch (_) { /* ignore */ }
    }
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
  }, [token]);

  const isAdmin    = user?.role === "super_admin";
  const isCustomer = user?.role === "customer";
  const isLoggedIn = !!user;

  return (
    <AuthContext.Provider value={{ user, token, loading, saveAuth, logout, isAdmin, isCustomer, isLoggedIn }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
