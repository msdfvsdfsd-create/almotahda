/**
 * Lightweight hand-rolled input validation + rate limiting for API routes.
 * No external dependencies; designed for Route Handlers under cacheComponents.
 */

export type ValidationResult =
  | { ok: true; value: string }
  | { ok: false; error: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Egyptian mobile: 010/011/012/015 + 8 digits (with or without +20). */
const PHONE_RE = /^(?:\+?20|0)?1[0125]\d{8}$/;
/** Control characters (NULL..US) — stripped from free text. */
const CONTROL_RE = /[\u0000-\u001F\u007F]/g;

export function validateEmail(input: unknown): ValidationResult {
  if (typeof input !== "string" || !input.trim())
    return { ok: false, error: "البريد الإلكتروني مطلوب." };
  const value = input.trim().toLowerCase();
  if (value.length > 254 || !EMAIL_RE.test(value))
    return { ok: false, error: "صيغة البريد الإلكتروني غير صحيحة." };
  return { ok: true, value };
}

export function validatePhone(input: unknown): ValidationResult {
  if (typeof input !== "string" || !input.trim())
    return { ok: false, error: "رقم الهاتف مطلوب." };
  const value = input.replace(/[\s()-]/g, "");
  if (!PHONE_RE.test(value))
    return { ok: false, error: "رقم هاتف مصري غير صحيح (مثال: 01037102101)." };
  return { ok: true, value };
}

export function validateText(
  input: unknown,
  { label, min, max }: { label: string; min: number; max: number },
): ValidationResult {
  if (typeof input !== "string")
    return { ok: false, error: `${label} مطلوب.` };
  const value = input.replace(CONTROL_RE, " ").replace(/\s+/g, " ").trim();
  if (value.length < min)
    return { ok: false, error: `${label} قصير جدًا (الحد الأدنى ${min} أحرف).` };
  if (value.length > max)
    return { ok: false, error: `${label} طويل جدًا (الحد الأقصى ${max} حرفًا).` };
  return { ok: true, value };
}

/** Honeypot field: hidden from humans, tempting for bots. */
export function isSpam(honeypot: unknown): boolean {
  return typeof honeypot === "string" && honeypot.trim().length > 0;
}

/**
 * In-memory fixed-window rate limiter keyed by client IP.
 * Suitable for a single-instance deployment; swap for Redis/KV at scale.
 */
const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;
const buckets = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(ip: string): boolean {
  const now = Date.now();
  const bucket = buckets.get(ip);

  if (!bucket || bucket.resetAt <= now) {
    buckets.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    // Opportunistic cleanup to avoid unbounded growth.
    if (buckets.size > 500) {
      for (const [key, b] of buckets) {
        if (b.resetAt <= now) buckets.delete(key);
      }
    }
    return true;
  }

  if (bucket.count >= MAX_REQUESTS) return false;
  bucket.count += 1;
  return true;
}

export function getClientIp(headers: Headers): string {
  return (
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headers.get("x-real-ip") ||
    "unknown"
  );
}
