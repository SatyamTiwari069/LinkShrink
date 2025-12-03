const { env } = require('../config/env');

/**
 * In-memory rate limiter for development
 */
class InMemoryRateLimiter {
  constructor(maxRequests = 10, windowMs = 60 * 60 * 1000) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
    this.requests = new Map();
  }

  /**
   * Check if request is allowed
   * @param {string} key - Rate limit key (usually IP)
   * @returns {boolean} True if allowed
   */
  isAllowed(key) {
    const now = Date.now();
    const entry = this.requests.get(key) || { count: 0, resetTime: now + this.windowMs };

    // If window expired, reset
    if (now >= entry.resetTime) {
      entry.count = 0;
      entry.resetTime = now + this.windowMs;
    }

    entry.count += 1;

    this.requests.set(key, entry);

    return entry.count <= this.maxRequests;
  }

  /**
   * Get remaining requests
   * @param {string} key - Rate limit key
   * @returns {number} Remaining requests
   */
  getRemaining(key) {
    const entry = this.requests.get(key);
    if (!entry) {
      return this.maxRequests;
    }

    const now = Date.now();
    if (now >= entry.resetTime) {
      return this.maxRequests;
    }

    return Math.max(0, this.maxRequests - entry.count);
  }
}

const limiter = new InMemoryRateLimiter(10, 60 * 60 * 1000);

/**
 * Check rate limit with Upstash if available, else in-memory
 * @param {string} key - Rate limit key
 * @returns {Promise<boolean>} True if allowed
 */
async function checkRateLimit(key) {
  // If Upstash is configured, use it
  if (env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN) {
    try {
      return await checkUpstashRateLimit(key);
    } catch (err) {
      console.warn('Upstash rate limit check failed, falling back to in-memory:', err.message);
      return limiter.isAllowed(key);
    }
  }

  // Fall back to in-memory limiter
  return limiter.isAllowed(key);
}

/**
 * Check rate limit using Upstash Redis REST API
 * @param {string} key - Rate limit key
 * @returns {Promise<boolean>} True if allowed
 */
async function checkUpstashRateLimit(key) {
  const url = `${env.UPSTASH_REDIS_REST_URL}/incr/rl:${key}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.UPSTASH_REDIS_REST_TOKEN}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Upstash API error: ${response.status}`);
  }

  const data = await response.json();
  const count = data.result || 0;

  // First request in window, set expiry
  if (count === 1) {
    const ttlUrl = `${env.UPSTASH_REDIS_REST_URL}/expire/rl:${key}/3600`;
    await fetch(ttlUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.UPSTASH_REDIS_REST_TOKEN}`,
      },
    });
  }

  return count <= 10;
}

module.exports = { checkRateLimit };
