import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";

const COOKIE_NAME = "admin_session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function getSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (!secret || secret.length < 16) {
    return new TextEncoder().encode("obele-dev-secret-change-me");
  }
  return new TextEncoder().encode(secret);
}

export function getAdminCredentials() {
  return {
    passwordHash: process.env.ADMIN_PASSWORD_HASH?.trim() ?? null,
    plainPassword: process.env.ADMIN_PASSWORD?.trim() ?? null,
  };
}

export async function verifyAdminPassword(password) {
  const creds = getAdminCredentials();

  if (creds.passwordHash) {
    return bcrypt.compare(password, creds.passwordHash);
  }

  if (creds.plainPassword) {
    return password === creds.plainPassword;
  }

  return password === "obele-admin";
}

export async function createAdminSession() {
  return new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE}s`)
    .sign(getSecret());
}

export async function verifyAdminSession(token) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecret());
    return payload;
  } catch {
    return null;
  }
}

export function getSessionCookieOptions() {
  return {
    name: COOKIE_NAME,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  };
}

export { COOKIE_NAME };
