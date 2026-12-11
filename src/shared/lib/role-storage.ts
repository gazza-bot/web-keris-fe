export type WorkspaceRole = "analyst" | "cs" | "admin";

const STORAGE_KEY = "keris_workspace_role";
const ROLE_CHANGE_EVENT = "keris:role-change";

export function readStoredRole(): WorkspaceRole {
  if (typeof window === "undefined") return "analyst";
  const value = window.localStorage.getItem(STORAGE_KEY);
  if (value === "analyst" || value === "cs" || value === "admin") {
    return value;
  }
  return "analyst";
}

export function writeStoredRole(role: WorkspaceRole): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, role);
  window.dispatchEvent(new Event(ROLE_CHANGE_EVENT));
}

export function subscribeRole(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(ROLE_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(ROLE_CHANGE_EVENT, callback);
  };
}

export function getServerRoleSnapshot(): WorkspaceRole {
  return "analyst";
}
