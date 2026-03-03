import { useState, useEffect } from "react";
import {
  verifyCredentials,
  loadCredentials,
  ADMIN_STORAGE_KEY,
} from "@/config/adminAuth";

const SESSION_KEY = "amar_agro_admin_session";
const OLD_DEFAULT_USERNAME = "admin";
const OLD_DEFAULT_PASSWORD = "admin123";

export function useAdminAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Clear stale old-default credentials
    try {
      const stored = localStorage.getItem(ADMIN_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (
          parsed.username === OLD_DEFAULT_USERNAME &&
          parsed.password === OLD_DEFAULT_PASSWORD
        ) {
          localStorage.removeItem(ADMIN_STORAGE_KEY);
        }
      }
    } catch {
      // ignore
    }

    // Restore session
    const session = sessionStorage.getItem(SESSION_KEY);
    if (session === "authenticated") {
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (username: string, password: string) => {
    setIsLoading(true);
    setError(null);
    await new Promise((r) => setTimeout(r, 300));
    const valid = verifyCredentials(username.trim(), password.trim());
    if (valid) {
      setIsAuthenticated(true);
      sessionStorage.setItem(SESSION_KEY, "authenticated");
    } else {
      setError("Invalid username or password");
    }
    setIsLoading(false);
  };

  const logout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem(SESSION_KEY);
  };

  return { isAuthenticated, isLoading, error, login, logout };
}
