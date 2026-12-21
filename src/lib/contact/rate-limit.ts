type RateLimitEntry = { count: number; resetAt: number };

const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;
const entries = new Map<string, RateLimitEntry>();

/** Process-local fallback limiter. Use a shared edge or KV limiter for multi-instance deployments. */
export function checkContactRateLimit(key: string, now = Date.now()): number | null {
  if (entries.size >= 10_000) {
    for (const [entryKey, entry] of entries) {
      if (entry.resetAt <= now) entries.delete(entryKey);
    }
  }

  if (entries.size >= 10_000 && !entries.has(key)) return 60;

  const entry = entries.get(key);
  if (!entry || entry.resetAt <= now) {
    entries.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return null;
  }

  if (entry.count >= MAX_REQUESTS) return Math.ceil((entry.resetAt - now) / 1000);
  entry.count += 1;
  return null;
}

export function resetContactRateLimitsForTests() {
  entries.clear();
}
