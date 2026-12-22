import { createHmac, timingSafeEqual } from "node:crypto";

export const PRO_COOKIE = "aether_pro_session";
const SESSION_SECONDS = 60 * 60 * 8;

function signature(payload: string, secret: string) {
  return createHmac("sha256", secret).update(payload).digest("hex");
}

export function createProSession() {
  const secret = process.env.AETHER_PRO_SESSION_SECRET;
  if (!secret) throw new Error("AETHER_PRO_SESSION_SECRET is not configured");
  const expires = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  const payload = String(expires);
  return { value: payload + "." + signature(payload, secret), maxAge: SESSION_SECONDS };
}

export function verifyProSession(value?: string) {
  const secret = process.env.AETHER_PRO_SESSION_SECRET;
  if (!secret || !value) return false;
  const [payload, supplied, extra] = value.split(".");
  if (!payload || !supplied || extra || !/^\d+$/.test(payload)) return false;
  if (Number(payload) <= Math.floor(Date.now() / 1000)) return false;
  const expected = signature(payload, secret);
  const a = Buffer.from(supplied, "hex");
  const b = Buffer.from(expected, "hex");
  return a.length === b.length && timingSafeEqual(a, b);
}

export function passwordMatches(candidate: string) {
  const expected = process.env.AETHER_PRO_PASSWORD;
  if (!expected) return false;
  const a = Buffer.from(candidate);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
