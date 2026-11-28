import { createHmac, timingSafeEqual } from "node:crypto";

export const SESSION_COOKIE = "ml_session";

export function sessionSecret() {
  const value = process.env.SESSION_SECRET || "";
  if (value.length < 16) {
    throw new Error("SESSION_SECRET must be set to at least 16 characters.");
  }
  return value;
}

export function sealSessionToken(token: string) {
  const mac = createHmac("sha256", sessionSecret()).update(token).digest("base64url");
  return `v1.${token}.${mac}`;
}

export function unsealSessionToken(value: string | null | undefined) {
  if (!value) return null;
  const parts = value.split(".");
  if (parts.length !== 3 || parts[0] !== "v1") return null;
  const token = parts[1];
  const mac = parts[2];
  if (!token || !mac) return null;
  const expected = createHmac("sha256", sessionSecret()).update(token).digest("base64url");
  const left = Buffer.from(mac);
  const right = Buffer.from(expected);
  if (left.length !== right.length || !timingSafeEqual(left, right)) return null;
  return token;
}

export function sessionCookieOptions(env: Record<string, string | undefined> = process.env) {
  const domain = env.COOKIE_DOMAIN?.trim();
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
    ...(domain ? { domain } : {}),
  };
}
