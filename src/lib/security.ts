export interface TurnstileVerificationResult {
  ok: boolean;
  skipped?: boolean;
  error?: string;
}

export type JsonBodyReadResult =
  | { ok: true; data: Record<string, unknown> }
  | { ok: false; status: 400 | 413; error: string };

const UNSAFE_CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const FORMULA_PREFIX_RAW = /^[=+\-@\t\r]/;
const FORMULA_PREFIX_TRIMMED = /^[=+\-@]/;

/**
 * Strips unsafe control characters, normalizes line endings, trims whitespace,
 * and enforces an optional maximum character length.
 */
export function sanitizeText(value: string, maxLen?: number): string {
  const cleaned = value
    .replace(UNSAFE_CONTROL_CHARS, "")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();

  if (typeof maxLen === "number" && maxLen >= 0 && cleaned.length > maxLen) {
    return cleaned.slice(0, maxLen).trim();
  }
  return cleaned;
}

/**
 * Neutralizes spreadsheet formula injection (CSV/Google Sheets) by prefixing
 * values starting with =, +, -, @, tab, or carriage return with a single quote.
 */
export function sanitizeForSheets(value: string): string {
  const noNulls = value.replace(UNSAFE_CONTROL_CHARS, "");
  const normalized = noNulls.replace(/\r\n/g, "\n");
  const startsDangerous = FORMULA_PREFIX_RAW.test(normalized);
  const cleaned = normalized.replace(/\r/g, " ").replace(/[ \t]{2,}/g, " ").trim();

  if (!cleaned) {
    return "";
  }
  if (startsDangerous || FORMULA_PREFIX_TRIMMED.test(cleaned)) {
    return `'${cleaned}`;
  }
  return cleaned;
}

/**
 * Formats a normalized 10-digit Indian mobile number as plain text for Google Sheets.
 */
export function formatPhoneForSheets(digits10: string): string {
  const cleanDigits = digits10.replace(/\D/g, "");
  return `'${cleanDigits}`;
}

/**
 * Verifies a Cloudflare Turnstile token when TURNSTILE_SECRET_KEY is configured.
 * Cleanly skips verification in local/preview environments when the secret is unset.
 */
export async function verifyTurnstileIfConfigured(
  token: string | undefined,
  remoteIp: string
): Promise<TurnstileVerificationResult> {
  const secretRaw = process.env.TURNSTILE_SECRET_KEY;
  const secret = typeof secretRaw === "string" ? secretRaw.trim() : "";

  if (!secret) {
    return { ok: true, skipped: true };
  }

  const trimmedToken = typeof token === "string" ? token.trim() : "";
  if (!trimmedToken) {
    return {
      ok: false,
      error: "Please complete the security verification check and try again.",
    };
  }

  try {
    const formData = new URLSearchParams();
    formData.set("secret", secret);
    formData.set("response", trimmedToken);
    if (remoteIp && remoteIp !== "unknown") {
      formData.set("remoteip", remoteIp);
    }

    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData.toString(),
        signal: AbortSignal.timeout(6000),
      }
    );

    if (!response.ok) {
      return {
        ok: false,
        error: "Security verification service was temporarily unavailable. Please try again.",
      };
    }

    const payload = (await response.json()) as { success?: boolean };
    if (payload.success === true) {
      return { ok: true };
    }

    return {
      ok: false,
      error: "Security verification failed. Please reload the check and try again.",
    };
  } catch {
    return {
      ok: false,
      error: "Unable to complete security verification. Please try again.",
    };
  }
}

/**
 * Extracts the client IP address from standard proxy headers without trusting arbitrary strings.
 */
export function getClientIp(request: Request): string {
  const cfIp = request.headers.get("cf-connecting-ip");
  if (cfIp && cfIp.trim()) {
    return cfIp.trim().slice(0, 64);
  }

  const xForwardedFor = request.headers.get("x-forwarded-for");
  if (xForwardedFor) {
    const first = xForwardedFor.split(",")[0]?.trim();
    if (first) {
      return first.slice(0, 64);
    }
  }

  const xRealIp = request.headers.get("x-real-ip");
  if (xRealIp && xRealIp.trim()) {
    return xRealIp.trim().slice(0, 64);
  }

  return "unknown";
}

/**
 * Anti-bot minimum submit delay check.
 * Allows requests where formLoadedAt is omitted (e.g., non-JS/direct API clients),
 * and requires at least 1,200 ms elapsed when provided.
 */
export function checkMinSubmitDelay(formLoadedAt?: number): boolean {
  if (formLoadedAt === undefined) {
    return true;
  }
  if (typeof formLoadedAt !== "number" || !Number.isFinite(formLoadedAt)) {
    return false;
  }
  return Date.now() - formLoadedAt >= 1200;
}

/**
 * Reads and parses a JSON request body while strictly enforcing a maximum raw byte size.
 */
export async function readLimitedJsonBody(
  request: Request,
  maxBytes = 16 * 1024
): Promise<JsonBodyReadResult> {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredBytes = Number(contentLengthHeader);
    if (Number.isFinite(declaredBytes) && declaredBytes > maxBytes) {
      return {
        ok: false,
        status: 413,
        error: "Request payload is too large.",
      };
    }
  }

  let rawText = "";
  try {
    if (request.body) {
      const reader = request.body.getReader();
      const decoder = new TextDecoder("utf-8", { fatal: false });
      let totalBytes = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          break;
        }
        if (value) {
          totalBytes += value.byteLength;
          if (totalBytes > maxBytes) {
            await reader.cancel().catch(() => undefined);
            return {
              ok: false,
              status: 413,
              error: "Request payload is too large.",
            };
          }
          rawText += decoder.decode(value, { stream: true });
        }
      }
      rawText += decoder.decode();
    } else {
      rawText = await request.text();
      if (new TextEncoder().encode(rawText).byteLength > maxBytes) {
        return {
          ok: false,
          status: 413,
          error: "Request payload is too large.",
        };
      }
    }
  } catch {
    return {
      ok: false,
      status: 400,
      error: "Unable to read request body.",
    };
  }

  if (!rawText.trim()) {
    return {
      ok: false,
      status: 400,
      error: "Request body cannot be empty.",
    };
  }

  try {
    const parsed: unknown = JSON.parse(rawText);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return {
        ok: false,
        status: 400,
        error: "Request body must be a valid JSON object.",
      };
    }
    return { ok: true, data: parsed as Record<string, unknown> };
  } catch {
    return {
      ok: false,
      status: 400,
      error: "Malformed JSON request body.",
    };
  }
}

/**
 * Formats an IST ISO-like timestamp (YYYY-MM-DD HH:mm:ss IST) for clinic sheets.
 */
export function getIsoTimestampIST(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "00";
  return `${get("year")}-${get("month")}-${get("day")} ${get("hour")}:${get("minute")}:${get("second")} IST`;
}

/**
 * Generates a short human-readable reference code using Web Crypto.
 */
export function generateReferenceCode(prefix: string, now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);

  const y = parts.find((p) => p.type === "year")?.value ?? "2026";
  const m = parts.find((p) => p.type === "month")?.value ?? "01";
  const d = parts.find((p) => p.type === "day")?.value ?? "01";

  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  let suffix = "";
  for (let i = 0; i < bytes.length; i += 1) {
    suffix += alphabet[bytes[i] % alphabet.length];
  }
  return `${prefix}-${y}${m}${d}-${suffix}`;
}
