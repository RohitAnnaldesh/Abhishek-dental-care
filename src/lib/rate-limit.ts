export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export interface RateLimitOptions {
  maxRequests?: number;
  windowMs?: number;
}

const DEFAULT_MAX_REQUESTS = 8;
const DEFAULT_WINDOW_MS = 60_000;
const PRUNE_INTERVAL_MS = 60_000;
const MAX_BUCKETS_BEFORE_PRUNE = 500;

const buckets = new Map<string, number[]>();
let lastPrunedAt = 0;

function pruneStaleBuckets(now: number, windowMs: number): void {
  if (
    now - lastPrunedAt < PRUNE_INTERVAL_MS &&
    buckets.size < MAX_BUCKETS_BEFORE_PRUNE
  ) {
    return;
  }

  lastPrunedAt = now;
  const cutoff = now - windowMs;
  for (const [key, timestamps] of buckets.entries()) {
    const active = timestamps.filter((ts) => ts > cutoff);
    if (active.length === 0) {
      buckets.delete(key);
    } else if (active.length !== timestamps.length) {
      buckets.set(key, active);
    }
  }
}

/**
 * In-memory sliding-window rate limiter keyed by `${route}:${ip}`.
 * Auto-prunes stale entries and returns retry timing in whole seconds.
 */
export function checkRateLimit(
  route: string,
  ip: string,
  options: RateLimitOptions = {}
): RateLimitResult {
  const maxRequests = options.maxRequests ?? DEFAULT_MAX_REQUESTS;
  const windowMs = options.windowMs ?? DEFAULT_WINDOW_MS;
  const now = Date.now();

  pruneStaleBuckets(now, windowMs);

  const key = `${route}:${ip}`;
  const cutoff = now - windowMs;
  const existing = buckets.get(key) ?? [];
  const active = existing.filter((ts) => ts > cutoff);

  if (active.length >= maxRequests) {
    const oldest = active[0] ?? now;
    const retryAfterMs = Math.max(1000, oldest + windowMs - now);
    buckets.set(key, active);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
    };
  }

  active.push(now);
  buckets.set(key, active);

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - active.length),
    retryAfterSeconds: 0,
  };
}
