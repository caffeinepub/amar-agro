export const ADMIN_STORAGE_KEY = "amar_agro_admin_credentials";

const DEFAULT_USERNAME = "amaragro1144";
const DEFAULT_PASSWORD = "amar@1144";

export interface AdminCredentials {
  username: string;
  password: string;
}

export function loadCredentials(): AdminCredentials {
  try {
    const stored = localStorage.getItem(ADMIN_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.username && parsed.password) {
        return parsed;
      }
    }
  } catch {
    // ignore
  }
  return { username: DEFAULT_USERNAME, password: DEFAULT_PASSWORD };
}

export function saveCredentials(credentials: AdminCredentials): void {
  localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(credentials));
}

export function verifyCredentials(username: string, password: string): boolean {
  const stored = loadCredentials();
  return (
    stored.username === username.trim() && stored.password === password.trim()
  );
}

export function verifyCurrentPassword(password: string): boolean {
  const stored = loadCredentials();
  return stored.password === password.trim();
}
