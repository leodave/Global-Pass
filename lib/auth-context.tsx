"use client";

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { User } from "./types";

interface AuthContextType {
  user: User | null;
  token: string | null;
  setUser: (user: User | null) => void;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = "gp_user";
const TOKEN_KEY = "gp_token";
const SESSION_KEY = "gp_session_at";
const SESSION_MAX_AGE = 24 * 60 * 60 * 1000; // 24 hours

function safeParseUser(raw: string | null): User | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.id === "number" && typeof parsed.email === "string") {
      return parsed as User;
    }
    return null;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<User | null>(null);
  const [token, setTokenState] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = safeParseUser(localStorage.getItem(STORAGE_KEY));
    const storedToken = localStorage.getItem(TOKEN_KEY);
    const sessionAt = localStorage.getItem(SESSION_KEY);
    if (stored && storedToken) {
      if (sessionAt && (Date.now() - parseInt(sessionAt, 10)) > SESSION_MAX_AGE) {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(SESSION_KEY);
      } else {
        setUserState(stored);
        setTokenState(storedToken);
        if (!sessionAt) localStorage.setItem(SESSION_KEY, String(Date.now()));
      }
    }
    setIsLoading(false);
  }, []);

  const setAuth = useCallback((newUser: User, newToken: string) => {
    setUserState(newUser);
    setTokenState(newToken);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    localStorage.setItem(TOKEN_KEY, newToken);
    localStorage.setItem(SESSION_KEY, String(Date.now()));
  }, []);

  const setUser = useCallback((newUser: User | null) => {
    setUserState(newUser);
    if (newUser) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
      localStorage.setItem(SESSION_KEY, String(Date.now()));
    } else {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(SESSION_KEY);
      setTokenState(null);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    window.location.href = "/login";
  }, [setUser]);

  return (
    <AuthContext.Provider value={{ user, token, setUser, setAuth, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
