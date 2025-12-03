const { customAlphabet } = require('nanoid');

const alphabet = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

/**
 * Generate a random slug of specified length
 * @param {number} length - Length of the slug (default: 7)
 * @returns {string} Generated slug
 */
function generateSlug(length = 7) {
  const nanoid = customAlphabet(alphabet, length);
  return nanoid();
}

module.exports = { generateSlug };
