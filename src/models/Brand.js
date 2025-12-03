const { getSupabaseClient } = require('../config/db');

/**
 * Find a brand by name
 */
async function findBrandByName(name) {
  const supabase = getSupabaseClient();

  const { data, error } = await supabase
    .from('brands')
    .select('*')
    .eq('name', name.toLowerCase())
    .single();

  if (error && error.code !== 'PGRST116') {
    throw error;
  }

  return data || null;
}

/**
 * Find a brand by vanity domain
 */
async function findBrandByDomain(domain) {
  const supabase = getSupabaseClient();

  const { data, error } = await supabase
    .from('brands')
    .select('*')
    .eq('vanity_domain', domain)
    .single();

  if (error && error.code !== 'PGRST116') {
    throw error;
  }

  return data || null;
}

/**
 * Create a new brand
 */
async function createBrand(name, vanityDomain, verifyToken) {
  const supabase = getSupabaseClient();

  const { data, error } = await supabase
    .from('brands')
    .insert([
      {
        name: name.toLowerCase(),
        vanity_domain: vanityDomain,
        verify_token: verifyToken,
        verified: false,
      },
    ])
    .select()
    .single();

  if (error) {
    if (error.code === '23505') {
      // Unique constraint violation
      const err = new Error('Brand name already in use');
      err.statusCode = 409;
      throw err;
    }
    throw error;
  }

  return data;
}

/**
 * Update brand verification status
 */
async function updateBrandVerification(brandId, verified) {
  const supabase = getSupabaseClient();

  const { data, error } = await supabase
    .from('brands')
    .update({ verified })
    .eq('id', brandId)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}

module.exports = {
  findBrandByName,
  findBrandByDomain,
  createBrand,
  updateBrandVerification,
};

