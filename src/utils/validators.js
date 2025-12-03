/**
 * Validate and canonicalize a URL
 * @param {string} url - URL to validate
 * @returns {string|null} Canonical URL or null if invalid
 */
function validateURL(url) {
  if (!url || typeof url !== 'string') {
    return null;
  }

  try {
    const parsed = new URL(url);

    // Only allow http and https
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return null;
    }

    // Return canonical form
    const canonical = parsed.href;
    return canonical;
  } catch (err) {
    return null;
  }
}

/**
 * Validate slug format
 * @param {string} slug - Slug to validate
 * @returns {boolean} True if valid
 */
function validateSlug(slug) {
  if (!slug || typeof slug !== 'string') {
    return false;
  }

  // Allow alphanumeric, hyphen, underscore (3-50 chars)
  return /^[a-zA-Z0-9_-]{3,50}$/.test(slug);
}

/**
 * Validate brand name
 * @param {string} name - Brand name to validate
 * @returns {boolean} True if valid
 */
function validateBrandName(name) {
  if (!name || typeof name !== 'string') {
    return false;
  }

  return /^[a-z0-9-]{3,50}$/i.test(name);
}

module.exports = {
  validateURL,
  validateSlug,
  validateBrandName,
};
