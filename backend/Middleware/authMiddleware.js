import { jwtVerify } from "jose";
import { webcrypto } from "node:crypto";

if (!globalThis.crypto) {
    globalThis.crypto = webcrypto;
}

const JWT_SECRET = process.env.SECRET_KEY || "dev-secret-change-me";
const secret = new TextEncoder().encode(JWT_SECRET);

// 1. Middleware pour vérifier si l'utilisateur est connecté (Token valide)
export async function requireKeycloakAuth(req, res, next) {
    try {
        const auth = req.headers.authorization || "";
        const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;

        if (!token) {
            return res.status(401).json({ message: "Missing token" });
        }

        const { payload } = await jwtVerify(token, secret);

        // On stocke les infos de l'utilisateur (id, rôles, etc.) dans req.user
        req.user = payload; 
        next();
    } catch (e) {
        console.error("Auth Error:", e?.message || e);
        return res.status(401).json({ message: "Invalid token" });
    }
}

// 2. Middleware pour vérifier si l'utilisateur a un rôle spécifique (ex: ADMIN)
// J'ai gardé une seule version ici pour éviter l'erreur de duplication
// Au lieu d'avoir requireRole défini deux fois, gardez UNE SEULE version :
export function requireRole(role) {
    return (req, res, next) => {
        const roles = req.user?.realm_access?.roles || [];
        
        if (!roles.includes(role)) {
            return res.status(403).json({ message: "Forbidden" });
        }
        
        next();
    };
}