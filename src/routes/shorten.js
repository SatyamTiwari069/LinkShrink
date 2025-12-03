const LinkModel = require('../models/Link');
const { generateSlug } = require('../utils/slug');
const { validateURL, validateSlug, validateBrandName } = require('../utils/validators');
const { hasCredentials, stripCredentials, isPrivateNetwork } = require('../utils/urlSafety');
const { env } = require('../config/env');

/**
 * POST /api/shorten
 * Shorten a URL with optional custom slug and brand
 */
async function shorten(req, res, next) {
  try {
    const { url, brand, preferredSlug } = req.body;

    // Validate URL
    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    const validatedUrl = validateURL(url);
    if (!validatedUrl) {
      return res.status(400).json({ error: 'Invalid URL format' });
    }

    // Security checks
    if (hasCredentials(validatedUrl)) {
      return res.status(400).json({ error: 'URLs with credentials are not allowed' });
    }

    if (isPrivateNetwork(validatedUrl)) {
      return res.status(400).json({ error: 'Private network URLs are not allowed' });
    }

    // Validate and sanitize brand
    let validBrand = null;
    if (brand) {
      if (!validateBrandName(brand)) {
        return res.status(400).json({ error: 'Invalid brand name format' });
      }
      validBrand = brand.toLowerCase();
    }

    // Handle preferred slug
    let slug = preferredSlug;

    if (slug) {
      if (!validateSlug(slug)) {
        return res.status(400).json({ error: 'Invalid slug format (3-50 chars, alphanumeric, hyphen, underscore)' });
      }

      slug = slug.toLowerCase();

      // Check if slug already exists
      const exists = await LinkModel.slugExists(slug);
      if (exists) {
        return res.status(409).json({ error: 'Slug already in use' });
      }
    } else {
      // Generate random slug until we find an available one
      let attempts = 0;
      while (!slug && attempts < 10) {
        const candidate = generateSlug();
        const exists = await LinkModel.slugExists(candidate);
        if (!exists) {
          slug = candidate;
        }
        attempts += 1;
      }

      if (!slug) {
        return res.status(500).json({ error: 'Failed to generate unique slug' });
      }
    }

    // Create link
    const link = await LinkModel.createLink(slug, validatedUrl, validBrand);

    // Build short URL with proper domain format
    const baseUrl = env.BASE_URL || `http://localhost:${env.PORT}`;
    const shortUrl = validBrand
      ? `${baseUrl}/${validBrand}/${slug}`
      : `${baseUrl}/${slug}`;

    res.status(200).json({
      short: shortUrl,
      slug,
      brand: validBrand,
      targetUrl: validatedUrl,
    });
  } catch (err) {
    if (err.statusCode === 409) {
      return res.status(409).json({ error: err.message });
    }
    next(err);
  }
}

module.exports = shorten;

