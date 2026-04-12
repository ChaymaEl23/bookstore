import { createRemoteJWKSet, jwtVerify } from "jose";

const KEYCLOAK_URL = "http://localhost:8080";
const REALM = "bookstore-realm"; 

// Configuration pour récupérer les clés publiques de Keycloak
const jwks = createRemoteJWKSet(
    new URL(`${KEYCLOAK_URL}/realms/${REALM}/protocol/openid-connect/certs`)
);

// 1. Middleware pour vérifier si l'utilisateur est connecté (Token valide)
export async function requireKeycloakAuth(req, res, next) {
    try {
        const auth = req.headers.authorization || "";
        const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;

        if (!token) {
            return res.status(401).json({ message: "Missing token" });
        }

        const { payload } = await jwtVerify(token, jwks, {
            issuer: `${KEYCLOAK_URL}/realms/${REALM}`,
        });

        // On stocke les infos de l'utilisateur (id, rôles, etc.) dans req.user
        req.user = payload; 
        next();
    } catch (e) {
        console.error("Auth Error:", e.message);
        return res.status(401).json({ message: "Invalid token" });
    }
}

// 2. Middleware pour vérifier si l'utilisateur a un rôle spécifique (ex: ADMIN)
// J'ai gardé une seule version ici pour éviter l'erreur de duplication
export function requireRole(role) {
    return (req, res, next) => {
        const roles = req.user?.realm_access?.roles || [];
        
        if (!roles.includes(role)) {
            return res.status(403).json({ message: "Forbidden" });
        }
        
        next();
    };
}