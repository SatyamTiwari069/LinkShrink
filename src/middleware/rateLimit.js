const { checkRateLimit } = require('../services/upstashRateLimiter');

/**
 * Rate limit middleware
 * Rate limits based on client IP: max 10 shortened URLs per hour
 */
async function rateLimitMiddleware(req, res, next) {
  // Get client IP
  const ip = req.ip || req.connection.remoteAddress || 'unknown';

  try {
    const allowed = await checkRateLimit(ip);

    if (!allowed) {
      return res.status(429).json({
        error: 'Too many requests. Rate limit: 10 URLs per hour per IP.',
      });
    }

    next();
  } catch (err) {
    console.error('Rate limit check error:', err);
    // On error, allow request to proceed (fail open)
    next();
  }
}

module.exports = rateLimitMiddleware;
