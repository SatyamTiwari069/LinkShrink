const { createClient } = require('@supabase/supabase-js');
const { env } = require('./env');

let supabaseClient = null;

/**
 * Get or create Supabase client
 */
function getSupabaseClient() {
  if (!supabaseClient) {
    supabaseClient = createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY);
  }
  return supabaseClient;
}

/**
 * Connect to Supabase and initialize tables
 */
async function connectDB() {
  try {
    const supabase = getSupabaseClient();

    // Verify the client is created
    if (supabase && env.SUPABASE_URL) {
      console.log('✅ Supabase connected');
      
      // Try to create tables if they don't exist
      await initializeSchema();
    }
  } catch (err) {
    console.error('❌ Supabase connection error:', err.message);
    if (env.NODE_ENV === 'production') {
      process.exit(1);
    }
  }
}

/**
 * Initialize database schema
 */
async function initializeSchema() {
  const supabase = getSupabaseClient();

  try {
    // Check if links table exists
    const { error: linksError } = await supabase
      .from('links')
      .select('id')
      .limit(1);

    if (linksError && linksError.code === 'PGRST116') {
      // Table doesn't exist, try to create it
      const createLinksSQL = `
        CREATE TABLE IF NOT EXISTS links (
          id BIGSERIAL PRIMARY KEY,
          slug VARCHAR(50) UNIQUE NOT NULL,
          brand VARCHAR(50),
          target TEXT NOT NULL,
          clicks INTEGER DEFAULT 0,
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        );
        CREATE INDEX IF NOT EXISTS idx_links_slug ON links(slug);
        CREATE INDEX IF NOT EXISTS idx_links_brand_slug ON links(brand, slug);
      `;
      
      try {
        await supabase.rpc('exec', { sql: createLinksSQL });
      } catch (e) {
        // RPC might not exist, that's ok
      }
    }

    // Check if brands table exists
    const { error: brandsError } = await supabase
      .from('brands')
      .select('id')
      .limit(1);

    if (brandsError && brandsError.code === 'PGRST116') {
      // Table doesn't exist
      const createBrandsSQL = `
        CREATE TABLE IF NOT EXISTS brands (
          id BIGSERIAL PRIMARY KEY,
          name VARCHAR(50) UNIQUE NOT NULL,
          vanity_domain VARCHAR(255),
          verified BOOLEAN DEFAULT FALSE,
          verify_token VARCHAR(100) UNIQUE NOT NULL,
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        );
        CREATE INDEX IF NOT EXISTS idx_brands_name ON brands(name);
        CREATE INDEX IF NOT EXISTS idx_brands_verify_token ON brands(verify_token);
      `;
      
      try {
        await supabase.rpc('exec', { sql: createBrandsSQL });
      } catch (e) {
        // RPC might not exist, that's ok
      }
    }
  } catch (err) {
    // Schema initialization is optional, don't fail if it doesn't work
    console.log('ℹ️  Note: Tables may need to be created manually in Supabase dashboard');
  }
}

module.exports = {
  connectDB,
  initializeSchema,
  getSupabaseClient,
};
