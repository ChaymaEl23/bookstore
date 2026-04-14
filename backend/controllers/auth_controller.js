import { SignJWT } from "jose";
import { webcrypto } from "node:crypto";

if (!globalThis.crypto) {
  globalThis.crypto = webcrypto;
}

const JWT_SECRET = process.env.SECRET_KEY || "dev-secret-change-me";
const secret = new TextEncoder().encode(JWT_SECRET);

const USERS = [
  { username: "admin", password: "admin123", roles: ["ADMIN", "CLIENT"] },
  { username: "client", password: "client123", roles: ["CLIENT"] },
];

async function signToken({ username, roles }) {
  return new SignJWT({
    preferred_username: username,
    realm_access: { roles },
  })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setSubject(username)
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(secret);
}

export async function login(req, res) {
  try {
    const { username, password } = req.body || {};
    const user = USERS.find((u) => u.username === username && u.password === password);

    if (!user) {
      return res.status(401).json({ message: "Identifiants invalides" });
    }

    const token = await signToken(user);
    return res.status(200).json({
      token,
      user: { username: user.username, roles: user.roles },
    });
  } catch (error) {
    return res.status(500).json({ message: "Erreur login", error: error.message });
  }
}

export async function guest(req, res) {
  try {
    const token = await signToken({ username: "guest", roles: ["CLIENT"] });
    return res.status(200).json({
      token,
      user: { username: "guest", roles: ["CLIENT"] },
    });
  } catch (error) {
    return res.status(500).json({ message: "Erreur session invité", error: error.message });
  }
}
