type Bucket = { count: number; resetAt: number }

/**
 * Fixed-window limiter held in memory. Enough for a single-instance VPS;
 * swap for a shared store if the site ever runs on more than one process.
 */
export const createRateLimiter = ({ limit, windowMs }: { limit: number; windowMs: number }) => {
  const buckets = new Map<string, Bucket>()
  return (key: string, now = Date.now()): boolean => {
    const bucket = buckets.get(key)
    if (!bucket || bucket.resetAt <= now) {
      if (buckets.size > 10_000) {
        for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k)
      }
      buckets.set(key, { count: 1, resetAt: now + windowMs })
      return true
    }
    bucket.count += 1
    return bucket.count <= limit
  }
}
