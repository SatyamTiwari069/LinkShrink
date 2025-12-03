const { getSupabaseClient } = require('../config/db');

/**
 * Find a link by slug (optionally filtered by brand)
 */
async function findLink(slug, brand = null) {
  const supabase = getSupabaseClient();

  let query = supabase.from('links').select('*').eq('slug', slug);

  if (brand) {
    query = query.eq('brand', brand);
  } else {
    query = query.is('brand', null);
  }

  const { data, error } = await query.single();

  if (error && error.code !== 'PGRST116') {
    // PGRST116 = no rows found
    throw error;
  }

  return data || null;
}

/**
 * Create a new link
 */
async function createLink(slug, target, brand = null) {
  const supabase = getSupabaseClient();

  const { data, error } = await supabase
    .from('links')
    .insert([
      {
        slug: slug.toLowerCase(),
        target,
        brand: brand ? brand.toLowerCase() : null,
        clicks: 0,
      },
    ])
    .select()
    .single();

  if (error) {
    if (error.code === '23505') {
      // Unique constraint violation
      const err = new Error('Slug already in use');
      err.statusCode = 409;
      throw err;
    }
    throw error;
  }

  return data;
}

/**
 * Find link and increment clicks (atomic)
 */
async function findAndIncrementClicks(slug, brand = null) {
  const supabase = getSupabaseClient();

  // Get the link first
  const link = await findLink(slug, brand);

  if (!link) {
    return null;
  }

  // Increment clicks
  const { error } = await supabase
    .from('links')
    .update({ clicks: link.clicks + 1 })
    .eq('id', link.id);

  if (error) {
    throw error;
  }

  return link;
}

/**
 * Check if slug exists
 */
async function slugExists(slug) {
  const supabase = getSupabaseClient();

  const { data, error } = await supabase
    .from('links')
    .select('id')
    .eq('slug', slug)
    .limit(1)
    .single();

  if (error && error.code !== 'PGRST116') {
    throw error;
  }

  return !!data;
}

module.exports = {
  findLink,
  createLink,
  findAndIncrementClicks,
  slugExists,
};

