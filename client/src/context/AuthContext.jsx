import { createContext, useContext, useEffect, useMemo, useState, useRef } from "react";
import authService from "../services/authService";
import api from "../services/api";

const AuthContext = createContext(null);

const decodeToken = (token) => {
  try {
    const [, payload] = token.split(".");
    const decoded = JSON.parse(atob(payload));
    return decoded;
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });
  const pendingAuthResolve = useRef(null);

  useEffect(() => {
    if (token) {
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
      localStorage.setItem("token", token);
    } else {
      delete api.defaults.headers.common.Authorization;
      localStorage.removeItem("token");
    }
  }, [token]);

  // Resolve pending promise after state changes (token/user)
  useEffect(() => {
    if (pendingAuthResolve.current) {
      pendingAuthResolve.current();
      pendingAuthResolve.current = null;
    }
  }, [token, user]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  const login = async (credentials) => {
    const res = await authService.login(credentials);
    const t = res.token;
    const u = res.user;
    // apply immediately so navigation after login sees auth set
    api.defaults.headers.common.Authorization = `Bearer ${t}`;
    localStorage.setItem("token", t);
    localStorage.setItem("user", JSON.stringify(u));
    setToken(t);
    setUser(u);

    // return a promise that resolves after React state updates
    return new Promise((resolve) => {
      pendingAuthResolve.current = resolve;
    }).then(() => res);
  };

  const signup = async (payload) => {
    const res = await authService.signup(payload);
    const t = res.token;
    const u = res.user;
    api.defaults.headers.common.Authorization = `Bearer ${t}`;
    localStorage.setItem("token", t);
    localStorage.setItem("user", JSON.stringify(u));
    setToken(t);
    setUser(u);
    return new Promise((resolve) => {
      pendingAuthResolve.current = resolve;
    }).then(() => res);
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    delete api.defaults.headers.common.Authorization;
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    return new Promise((resolve) => {
      pendingAuthResolve.current = resolve;
    });
  };

  const value = useMemo(
    () => ({ token, user, login, signup, logout, decoded: token ? decodeToken(token) : null }),
    [token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

