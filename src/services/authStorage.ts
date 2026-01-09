const TOKEN_KEY = "sniffsense_auth_token";
const USER_KEY = "sniffsense_auth_user";

export function setAuthToken(token: string | undefined | null) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
}
export function getAuthToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}
export function clearAuthToken() {
  localStorage.removeItem(TOKEN_KEY);
}
export function setAuthUser(
  user: { id: number | string; username: string } | undefined | null
) {
  if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
}
export function getAuthUser(): {
  id: number | string;
  username: string;
} | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
export function clearAuthUser() {
  localStorage.removeItem(USER_KEY);
}
