/**
 * URL Safety utilities
 */

// Mock blacklist of dangerous domains
const DOMAIN_BLACKLIST = [
  'localhost',
  '127.0.0.1',
  '192.168.',
  '10.',
  '172.16.',
  '172.31.',
];

/**
 * Check if URL contains credentials (username:password)
 * @param {string} url - URL to check
 * @returns {boolean} True if contains credentials
 */
function hasCredentials(url) {
  try {
    const parsed = new URL(url);
    return !!parsed.username || !!parsed.password;
  } catch {
    return false;
  }
}

/**
 * Strip credentials from URL
 * @param {string} url - URL to clean
 * @returns {string} URL without credentials
 */
function stripCredentials(url) {
  try {
    const parsed = new URL(url);
    parsed.username = '';
    parsed.password = '';
    return parsed.href;
  } catch {
    return url;
  }
}

/**
 * Check if URL is accessing private/local network
 * @param {string} url - URL to check
 * @returns {boolean} True if accessing private network
 */
function isPrivateNetwork(url) {
  try {
    const parsed = new URL(url);
    const hostname = parsed.hostname.toLowerCase();

    return DOMAIN_BLACKLIST.some((entry) => hostname.includes(entry));
  } catch {
    return false;
  }
}

module.exports = {
  hasCredentials,
  stripCredentials,
  isPrivateNetwork,
};
