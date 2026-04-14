import { useEffect, useState } from "react";
import keycloak, { REFRESH_TOKEN_KEY, saveAuthTokens, clearAuthTokens } from "./keycloak";

// Prevent multiple initializations
let isInitialized = false;

export default function KeycloakProvider({ children }) {
    const [ready, setReady] = useState(isInitialized);

    useEffect(() => {
        // Only initialize if not already done
        if (!isInitialized) {
            isInitialized = true;
            const storedRefreshToken = localStorage.getItem(REFRESH_TOKEN_KEY) || undefined;

            keycloak.onAuthSuccess = () => saveAuthTokens();
            keycloak.onAuthRefreshSuccess = () => saveAuthTokens();
            keycloak.onAuthLogout = () => clearAuthTokens();
            keycloak.onTokenExpired = async () => {
                try {
                    await keycloak.updateToken(30);
                    saveAuthTokens();
                } catch {
                    clearAuthTokens();
                }
            };

            keycloak
                .init({
                    onLoad: "check-sso",
                    pkceMethod: "S256",
                    checkLoginIframe: false,
                    refreshToken: storedRefreshToken,
                })
                .then(() => {
                    if (keycloak.authenticated) {
                        saveAuthTokens();
                    } else {
                        clearAuthTokens();
                    }
                    setReady(true);
                })
                .catch((err) => {
                    console.error("Erreur Keycloak:", err);
                    clearAuthTokens();
                    setReady(true);
                });
        }
    }, []);

    if (!ready) return <p style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>Chargement sécurité...</p>;

    return children;
}