// In-memory sliding window. Good for a single Node instance and local dev.
// On serverless / multi-instance hosting, swap `hit` for Redis/Upstash (same signature).
const buckets = new Map<string, number[]>();

export function hit(key: string, limit: number, windowMs: number): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const arr = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (arr.length >= limit) {
    buckets.set(key, arr);
    return { allowed: false, retryAfterSec: Math.ceil((windowMs - (now - arr[0])) / 1000) };
  }
  arr.push(now);
  buckets.set(key, arr);
  if (buckets.size > 5000) for (const [k, v] of buckets) if (!v.some((t) => now - t < windowMs)) buckets.delete(k);
  return { allowed: true, retryAfterSec: 0 };
}
