const LinkModel = require('../models/Link');

/**
 * GET /:slug
 * Redirect to original URL and increment clicks
 */
async function redirect(req, res, next) {
  try {
    const { slug } = req.params;

    if (!slug || typeof slug !== 'string') {
      return res.status(400).json({ error: 'Invalid slug' });
    }

    // Find and increment clicks
    const link = await LinkModel.findAndIncrementClicks(slug.toLowerCase());

    if (!link) {
      return res.status(404).json({ error: 'Link not found' });
    }

    // 302 redirect
    res.redirect(302, link.target);
  } catch (err) {
    next(err);
  }
}

/**
 * GET /:brand/:slug
 * Redirect using brand/vanity domain and increment clicks
 */
async function redirectWithBrand(req, res, next) {
  try {
    const { brand, slug } = req.params;

    if (!brand || !slug) {
      return res.status(400).json({ error: 'Invalid brand or slug' });
    }

    // Find and increment clicks
    const link = await LinkModel.findAndIncrementClicks(slug.toLowerCase(), brand.toLowerCase());

    if (!link) {
      return res.status(404).json({ error: 'Link not found' });
    }

    // 302 redirect
    res.redirect(302, link.target);
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/stats/:slug
 * Get statistics for a shortened link
 */
async function stats(req, res, next) {
  try {
    const { slug } = req.params;

    if (!slug || typeof slug !== 'string') {
      return res.status(400).json({ error: 'Invalid slug' });
    }

    const link = await LinkModel.findLink(slug.toLowerCase());

    if (!link) {
      return res.status(404).json({ error: 'Link not found' });
    }

    res.json({
      slug: link.slug,
      brand: link.brand,
      target: link.target,
      clicks: link.clicks,
      createdAt: link.created_at,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { redirect, redirectWithBrand, stats };
