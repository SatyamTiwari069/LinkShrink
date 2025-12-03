-- Supabase SQL schema for LinkShrink
-- Run this in the Supabase SQL editor to set up tables

-- Create links table
CREATE TABLE IF NOT EXISTS links (
  id BIGSERIAL PRIMARY KEY,
  slug VARCHAR(50) UNIQUE NOT NULL,
  brand VARCHAR(50),
  target TEXT NOT NULL,
  clicks INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create index on slug for fast lookups
CREATE INDEX IF NOT EXISTS idx_links_slug ON links(slug);

-- Create index on brand+slug for branded links
CREATE INDEX IF NOT EXISTS idx_links_brand_slug ON links(brand, slug);

-- Create brands table
CREATE TABLE IF NOT EXISTS brands (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(50) UNIQUE NOT NULL,
  vanity_domain VARCHAR(255),
  verified BOOLEAN DEFAULT FALSE,
  verify_token VARCHAR(100) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create index on name
CREATE INDEX IF NOT EXISTS idx_brands_name ON brands(name);

-- Create index on verify_token
CREATE INDEX IF NOT EXISTS idx_brands_verify_token ON brands(verify_token);

-- Enable Row Level Security (RLS)
ALTER TABLE links ENABLE ROW LEVEL SECURITY;
ALTER TABLE brands ENABLE ROW LEVEL SECURITY;

-- Create RLS policies (allow all for now - can be restricted later)
CREATE POLICY "Allow all access to links" ON links FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all access to brands" ON brands FOR ALL USING (true) WITH CHECK (true);
