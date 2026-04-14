export const AUTH_TOKEN_KEY = "bookstore_access_token";
export const AUTH_USER_KEY = "bookstore_auth_user";

export function saveSession(token, user) {
  localStorage.setItem(AUTH_TOKEN_KEY, token);
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user || {}));
  window.dispatchEvent(new Event("auth-changed"));
}

export function clearSession() {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(AUTH_USER_KEY);
  window.dispatchEvent(new Event("auth-changed"));
}

export function getToken() {
  return localStorage.getItem(AUTH_TOKEN_KEY);
}

export function getUser() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_USER_KEY) || "{}");
  } catch {
    return {};
  }
}

export function isAuthenticated() {
  return !!getToken();
}
