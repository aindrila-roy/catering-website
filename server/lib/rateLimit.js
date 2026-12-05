const buckets = new Map();

/**
 * Per-instance sliding-window rate limiter keyed by client IP and route bucket.
 *
 * Limitation in serverless deployments: in-memory state is not shared across
 * independent serverless function instances. To enforce global distributed rate
 * limits across Vercel instances, configure Upstash Redis (UPSTASH_REDIS_REST_URL
 * and UPSTASH_REDIS_REST_TOKEN) or Vercel WAF rate-limiting rules.
 */
export function createRateLimiter({ windowMs = 60_000, maxRequests = 15, keyPrefix = 'api' } = {}) {
  return function rateLimitMiddleware(req, res, next) {
    const forwarded = req.headers['x-forwarded-for'];
    const rawIp = Array.isArray(forwarded)
      ? forwarded[0]
      : typeof forwarded === 'string'
        ? forwarded.split(',')[0].trim()
        : req.ip || req.socket?.remoteAddress || 'unknown';

    const key = `${keyPrefix}:${rawIp}`;
    const now = Date.now();
    const cutoff = now - windowMs;

    const history = (buckets.get(key) || []).filter((ts) => ts > cutoff);
    if (history.length >= maxRequests) {
      const oldest = history[0] || now;
      const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
      res.setHeader('Retry-After', String(retryAfterSec));
      return res.status(429).json({
        error: 'Too many requests. Please wait a moment and try again.',
        code: 'RATE_LIMITED',
      });
    }

    history.push(now);
    buckets.set(key, history);

    if (buckets.size > 5000) {
      for (const [k, timestamps] of buckets.entries()) {
        if (timestamps.every((ts) => ts <= cutoff)) {
          buckets.delete(k);
        }
      }
    }

    return next();
  };
}
