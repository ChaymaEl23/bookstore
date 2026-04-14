import Keycloak from "keycloak-js";

// On crée l'instance une seule fois à l'extérieur
const keycloakConfig = {
  url: "http://localhost:8083",
  realm: "bookstore-realm",
  clientId: "bookstore-frontend",
};

const keycloak = new Keycloak(keycloakConfig);

export const AUTH_TOKEN_KEY = "bookstore_access_token";
export const REFRESH_TOKEN_KEY = "bookstore_refresh_token";

export function saveAuthTokens() {
  if (keycloak.token) {
    localStorage.setItem(AUTH_TOKEN_KEY, keycloak.token);
  }
  if (keycloak.refreshToken) {
    localStorage.setItem(REFRESH_TOKEN_KEY, keycloak.refreshToken);
  }
}

export function clearAuthTokens() {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

export default keycloak;