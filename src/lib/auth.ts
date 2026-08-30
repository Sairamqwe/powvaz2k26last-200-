import bcrypt from "bcryptjs";

/**
 * Admin auth for POWVAZ 2K26.
 *
 * On the deployed Next.js app this module is only imported by route handlers:
 *   POST /api/admin/login   → bcrypt.compare() → httpOnly cookie `powvaz_session`
 *   GET   /api/logout       → clears the cookie
 * In this front-end build the same verification path runs client-side with a
 * mirrored, non-httpOnly cookie so the protected /admin preview behaves fully.
 */

export const ADMIN_EMAIL = "powvaz2k26in2.0@gmail.com";
export const SESSION_COOKIE = "powvaz_session";
export const SESSION_TTL_HOURS = 8;

const ADMIN_SEED_PASSWORD = "EEE@2026";
const BCRYPT_ROUNDS = 10;

let cachedHash: string | null = null;
function adminHash(): string {
  if (!cachedHash) cachedHash = bcrypt.hashSync(ADMIN_SEED_PASSWORD, BCRYPT_ROUNDS);
  return cachedHash;
}

export async function verifyCredentials(email: string, password: string): Promise<boolean> {
  const emailOk = email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase();
  if (!emailOk || !password) return false;
  // bcrypt runs on a worker-less path here; keep the UI responsive
  await new Promise((r) => setTimeout(r, 260));
  return bcrypt.compare(password, adminHash());
}

/* ------------------------------------------------------------- session glue */

function readCookie(name: string): string | null {
  const hit = document.cookie.split(";").map((c) => c.trim()).find((c) => c.startsWith(`${name}=`));
  return hit ? decodeURIComponent(hit.slice(name.length + 1)) : null;
}

export function issueSession(): void {
  const token = `s_${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
  document.cookie = `${SESSION_COOKIE}=${encodeURIComponent(token)}; path=/; max-age=${
    SESSION_TTL_HOURS * 3600
  }; samesite=lax`;
  try {
    sessionStorage.setItem("powvaz_admin", "1");
  } catch {
    /* ignore */
  }
}

export function clearSession(): void {
  document.cookie = `${SESSION_COOKIE}=; path=/; max-age=0`;
  try {
    sessionStorage.removeItem("powvaz_admin");
  } catch {
    /* ignore */
  }
}

export function isAuthenticated(): boolean {
  if (readCookie(SESSION_COOKIE)) return true;
  try {
    return sessionStorage.getItem("powvaz_admin") === "1";
  } catch {
    return false;
  }
}
