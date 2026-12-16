export type AdminSession = {
  email: string;
  name: string;
  loggedInAt: string;
};

const ADMIN_SESSION_KEY = "keris_admin_session";
const AUTH_CHANGE_EVENT = "keris:admin-auth-change";

let cachedRawSession: string | null = null;
let cachedAdminSession: AdminSession | null = null;

export function readAdminSession(): AdminSession | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(ADMIN_SESSION_KEY);
  if (!raw) {
    cachedRawSession = null;
    cachedAdminSession = null;
    return null;
  }
  if (raw === cachedRawSession) {
    return cachedAdminSession;
  }
  cachedRawSession = raw;
  try {
    const parsed = JSON.parse(raw) as Partial<AdminSession>;
    if (parsed.email && parsed.name && parsed.loggedInAt) {
      cachedAdminSession = {
        email: parsed.email,
        name: parsed.name,
        loggedInAt: parsed.loggedInAt,
      };
      return cachedAdminSession;
    }
    cachedAdminSession = null;
    return null;
  } catch {
    cachedAdminSession = null;
    return null;
  }
}

export function writeAdminSession(session: AdminSession): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session));
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}

export function clearAdminSession(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(ADMIN_SESSION_KEY);
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}

export function subscribeAdminSession(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(AUTH_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(AUTH_CHANGE_EVENT, callback);
  };
}

export function getServerAdminSnapshot(): AdminSession | null {
  return null;
}
