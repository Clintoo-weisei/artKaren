/*
# Create content management tables for site-wide editable content

## Overview
This migration creates tables for managing hero slider slides, testimonials, studio stats,
and site settings (footer text, contact info, social links) from the admin dashboard.
Previously these were hardcoded in content.ts; now they are database-driven so the site
owner can edit everything without touching code.

## New Tables

### hero_slides
- `id` (uuid, primary key)
- `image` (text) — background image URL
- `title` (text) — slide headline
- `subtitle` (text) — slide subheading
- `category` (text) — category label
- `sort_order` (integer, default 0) — display order
- `created_at` (timestamptz)

### testimonials
- `id` (uuid, primary key)
- `name` (text) — client name
- `role` (text) — client role/title
- `quote` (text) — testimonial text
- `rating` (integer, default 5) — star rating 1-5
- `sort_order` (integer, default 0)
- `created_at` (timestamptz)

### studio_stats
- `id` (uuid, primary key)
- `value` (text) — e.g. "25+"
- `label` (text) — e.g. "Years of Craft"
- `sort_order` (integer, default 0)
- `created_at` (timestamptz)

### site_settings
- `id` (uuid, primary key) — single-row table, always id = 'singleton'
- `footer_tagline` (text) — brand tagline in footer
- `footer_description` (text) — brand description paragraph
- `contact_address` (text) — studio address (multi-line)
- `contact_phone` (text) — phone number
- `contact_email` (text) — email address
- `social_instagram` (text) — Instagram URL
- `social_facebook` (text) — Facebook URL
- `social_youtube` (text) — YouTube URL
- `updated_at` (timestamptz)

## Security (RLS)
All tables: public SELECT (anon + authenticated), authenticated-only INSERT/UPDATE/DELETE.
This matches the existing artworks/blog_posts pattern — public visitors read, admin writes.

## Seed Data
Initial rows seeded from the previous hardcoded content.ts values so the site looks
identical before the owner makes changes.
*/

-- hero_slides
CREATE TABLE IF NOT EXISTS hero_slides (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  image text,
  title text NOT NULL,
  subtitle text,
  category text,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE hero_slides ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_select_hero_slides" ON hero_slides;
CREATE POLICY "public_select_hero_slides" ON hero_slides FOR SELECT
  TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_hero_slides" ON hero_slides;
CREATE POLICY "auth_insert_hero_slides" ON hero_slides FOR INSERT
  TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_hero_slides" ON hero_slides;
CREATE POLICY "auth_update_hero_slides" ON hero_slides FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_hero_slides" ON hero_slides;
CREATE POLICY "auth_delete_hero_slides" ON hero_slides FOR DELETE
  TO authenticated USING (true);

-- testimonials
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text,
  quote text,
  rating integer NOT NULL DEFAULT 5,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_select_testimonials" ON testimonials;
CREATE POLICY "public_select_testimonials" ON testimonials FOR SELECT
  TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_testimonials" ON testimonials;
CREATE POLICY "auth_insert_testimonials" ON testimonials FOR INSERT
  TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_testimonials" ON testimonials;
CREATE POLICY "auth_update_testimonials" ON testimonials FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_testimonials" ON testimonials;
CREATE POLICY "auth_delete_testimonials" ON testimonials FOR DELETE
  TO authenticated USING (true);

-- studio_stats
CREATE TABLE IF NOT EXISTS studio_stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  value text NOT NULL,
  label text NOT NULL,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE studio_stats ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_select_studio_stats" ON studio_stats;
CREATE POLICY "public_select_studio_stats" ON studio_stats FOR SELECT
  TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_studio_stats" ON studio_stats;
CREATE POLICY "auth_insert_studio_stats" ON studio_stats FOR INSERT
  TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_studio_stats" ON studio_stats;
CREATE POLICY "auth_update_studio_stats" ON studio_stats FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_studio_stats" ON studio_stats;
CREATE POLICY "auth_delete_studio_stats" ON studio_stats FOR DELETE
  TO authenticated USING (true);

-- site_settings (singleton row)
CREATE TABLE IF NOT EXISTS site_settings (
  id text PRIMARY KEY DEFAULT 'singleton',
  footer_tagline text,
  footer_description text,
  contact_address text,
  contact_phone text,
  contact_email text,
  social_instagram text,
  social_facebook text,
  social_youtube text,
  updated_at timestamptz DEFAULT now()
);
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_select_site_settings" ON site_settings;
CREATE POLICY "public_select_site_settings" ON site_settings FOR SELECT
  TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_site_settings" ON site_settings;
CREATE POLICY "auth_insert_site_settings" ON site_settings FOR INSERT
  TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_site_settings" ON site_settings;
CREATE POLICY "auth_update_site_settings" ON site_settings FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_site_settings" ON site_settings;
CREATE POLICY "auth_delete_site_settings" ON site_settings FOR DELETE
  TO authenticated USING (true);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_hero_slides_sort_order ON hero_slides (sort_order);
CREATE INDEX IF NOT EXISTS idx_testimonials_sort_order ON testimonials (sort_order);
CREATE INDEX IF NOT EXISTS idx_studio_stats_sort_order ON studio_stats (sort_order);

-- Seed hero slides
INSERT INTO hero_slides (image, title, subtitle, category, sort_order) VALUES
  ('https://images.pexels.com/photos/15937497/pexels-photo-15937497.jpeg?auto=compress&cs=tinysrgb&w=1920', 'Light Through Color', 'Bespoke stained glass windows crafted to transform any space', 'Stained Glass', 0),
  ('https://images.pexels.com/photos/29893062/pexels-photo-29893062.jpeg?auto=compress&cs=tinysrgb&w=1920', 'Forged in Fire', 'Hand-blown sculptures shaped by master artisans at the furnace', 'Glass Blowing', 1),
  ('https://images.pexels.com/photos/35687707/pexels-photo-35687707.jpeg?auto=compress&cs=tinysrgb&w=1920', 'Murano Dreams', 'Luminous chandeliers inspired by centuries-old Venetian tradition', 'Lighting', 2),
  ('https://images.pexels.com/photos/3026207/pexels-photo-3026207.jpeg?auto=compress&cs=tinysrgb&w=1920', 'Sculpted Wonder', 'Contemporary art pieces that capture light, color, and emotion', 'Sculpture', 3),
  ('https://images.pexels.com/photos/31280744/pexels-photo-31280744.jpeg?auto=compress&cs=tinysrgb&w=1920', 'Functional Art', 'Handmade vessels and tableware for the discerning collector', 'Tableware', 4)
ON CONFLICT DO NOTHING;

-- Seed testimonials
INSERT INTO testimonials (name, role, quote, rating, sort_order) VALUES
  ('James Whitford', 'Architect, Whitford & Co.', 'The stained glass panel they created for our project transformed the entire space. The craftsmanship is extraordinary — every piece of glass feels intentional, alive with light.', 5, 0),
  ('Amara Okafor', 'Interior Designer', 'I have worked with many glass studios, but none match the level of artistry and professionalism here. Their custom chandelier is the centerpiece of my client''s home.', 5, 1),
  ('Father Thomas Brennan', 'St. Augustine Parish', 'The restoration of our 19th-century windows was handled with reverence and expertise. The studio understood the history and preserved it beautifully for future generations.', 5, 2),
  ('Lena Hoffmann', 'Gallery Owner', 'Their sculptural pieces consistently sell out in my gallery. The combination of technical mastery and artistic vision is rare and remarkable.', 5, 3)
ON CONFLICT DO NOTHING;

-- Seed studio stats
INSERT INTO studio_stats (value, label, sort_order) VALUES
  ('25+', 'Years of Craft', 0),
  ('1,200+', 'Pieces Created', 1),
  ('40+', 'Exhibitions', 2),
  ('8', 'Master Artisans', 3)
ON CONFLICT DO NOTHING;

-- Seed site settings
INSERT INTO site_settings (id, footer_tagline, footer_description, contact_address, contact_phone, contact_email, social_instagram, social_facebook, social_youtube) VALUES
  ('singleton',
   'Crafted with light, color, and patience.',
   'A glass art studio crafting bespoke stained glass, sculpture, and lighting since 2000. Where light becomes art.',
   '14 Artisan Lane\nPortland, OR 97205',
   '(503) 555-0142',
   'hello@karenmixedarts.studio',
   '#',
   '#',
   '#')
ON CONFLICT DO NOTHING;