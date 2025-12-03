const BrandModel = require('../models/Brand');
const { validateBrandName } = require('../utils/validators');
const { customAlphabet } = require('nanoid');

const verifyTokenAlphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const genToken = customAlphabet(verifyTokenAlphabet, 32);

/**
 * POST /api/brands/verify
 * Request domain verification for a brand
 */
async function verify(req, res, next) {
  try {
    const { name, vanityDomain } = req.body;

    // Validate input
    if (!name) {
      return res.status(400).json({ error: 'Brand name is required' });
    }

    if (!validateBrandName(name)) {
      return res.status(400).json({ error: 'Invalid brand name format' });
    }

    if (!vanityDomain || typeof vanityDomain !== 'string') {
      return res.status(400).json({ error: 'Vanity domain is required' });
    }

    const lowerName = name.toLowerCase();

    // Check if brand already exists
    const existing = await BrandModel.findBrandByName(lowerName);
    if (existing) {
      return res.status(409).json({ error: 'Brand already exists' });
    }

    // Generate verify token
    const verifyToken = `token_${genToken()}`;

    // Create brand
    const brand = await BrandModel.createBrand(lowerName, vanityDomain, verifyToken);

    res.status(200).json({
      verifyToken,
      vanityDomain,
      instructions: `Add DNS TXT record to ${vanityDomain}: linkshrink-verify=${verifyToken}`,
    });
  } catch (err) {
    if (err.statusCode === 409) {
      return res.status(409).json({ error: err.message });
    }
    next(err);
  }
}

/**
 * GET /api/brands/verify-status?domain=...
 * Mock verification endpoint (checks if brand is verified)
 */
async function verifyStatus(req, res, next) {
  try {
    const { domain } = req.query;

    if (!domain || typeof domain !== 'string') {
      return res.status(400).json({ error: 'Domain is required' });
    }

    const brand = await BrandModel.findBrandByDomain(domain);

    if (!brand) {
      return res.status(404).json({ error: 'Brand not found' });
    }

    // In a real implementation, this would check DNS TXT records
    // For now, mock verification after 10 seconds
    const createdAt = new Date(brand.created_at);
    const ageSeconds = (Date.now() - createdAt.getTime()) / 1000;
    const verified = ageSeconds > 10; // Mock: verified after 10 seconds

    if (verified && !brand.verified) {
      await BrandModel.updateBrandVerification(brand.id, true);
    }

    res.json({
      brand: brand.name,
      vanityDomain: brand.vanity_domain,
      verified: verified || brand.verified,
      createdAt: brand.created_at,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { verify, verifyStatus };
