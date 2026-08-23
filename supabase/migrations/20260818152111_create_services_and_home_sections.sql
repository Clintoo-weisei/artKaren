/*
# Create services and home_sections tables for admin-editable content

## Overview
This migration makes the "What We Do" services section and the "Studio" intro section
on the homepage fully editable from the admin dashboard. Previously these were hardcoded
in content.ts; now they are database-driven so the site owner can add, edit, and remove
services and change the studio intro text/images without touching code.

## New Tables

### services
- `id` (uuid, primary key)
- `slug` (text, unique) — URL-friendly identifier used in routes (e.g. "stained-glass")
- `title` (text) — service name
- `short_description` (text) — one-line summary shown on service cards
- `description` (text) — full description shown on service detail page
- `image` (text) — service image URL
- `icon` (text) — icon identifier (kept for compatibility, not currently rendered)
- `features` (text[]) — list of included features
- `process` (jsonb) — array of { step, detail } objects
- `sort_order` (integer, default 0) — display order
- `created_at` (timestamptz)

### home_sections
- `id` (text, primary key) — singleton-style key, e.g. "studio_intro"
- `eyebrow` (text) — small label above the section title
- `title` (text) — section heading
- `paragraph_1` (text) — first paragraph
- `paragraph_2` (text) — second paragraph
- `image_1` (text) — first image URL
- `image_2` (text) — second image URL
- `image_3` (text) — third image URL
- `image_4` (text) — fourth image URL
- `button_text` (text) — CTA button label
- `button_link` (text) — CTA button URL
- `updated_at` (timestamptz)

## Security (RLS)
Both tables: public SELECT (anon + authenticated), authenticated-only INSERT/UPDATE/DELETE.
This matches the existing artworks/blog_posts/hero_slides pattern — public visitors read,
admin writes.

## Seed Data
Initial rows seeded from the previous hardcoded content.ts values so the site looks
identical before the owner makes changes.
*/

-- services table
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  short_description text,
  description text,
  image text,
  icon text,
  features text[] DEFAULT '{}',
  process jsonb DEFAULT '[]'::jsonb,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE services ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_select_services" ON services;
CREATE POLICY "public_select_services" ON services FOR SELECT
  TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_services" ON services;
CREATE POLICY "auth_insert_services" ON services FOR INSERT
  TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_services" ON services;
CREATE POLICY "auth_update_services" ON services FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_services" ON services;
CREATE POLICY "auth_delete_services" ON services FOR DELETE
  TO authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_services_sort_order ON services (sort_order);
CREATE INDEX IF NOT EXISTS idx_services_slug ON services (slug);

-- home_sections table (singleton-style, keyed by section name)
CREATE TABLE IF NOT EXISTS home_sections (
  id text PRIMARY KEY,
  eyebrow text,
  title text,
  paragraph_1 text,
  paragraph_2 text,
  image_1 text,
  image_2 text,
  image_3 text,
  image_4 text,
  button_text text,
  button_link text,
  updated_at timestamptz DEFAULT now()
);
ALTER TABLE home_sections ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_select_home_sections" ON home_sections;
CREATE POLICY "public_select_home_sections" ON home_sections FOR SELECT
  TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_home_sections" ON home_sections;
CREATE POLICY "auth_insert_home_sections" ON home_sections FOR INSERT
  TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_home_sections" ON home_sections;
CREATE POLICY "auth_update_home_sections" ON home_sections FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_home_sections" ON home_sections;
CREATE POLICY "auth_delete_home_sections" ON home_sections FOR DELETE
  TO authenticated USING (true);

-- Seed services from previous hardcoded data
INSERT INTO services (slug, title, short_description, description, image, icon, features, process, sort_order) VALUES
  ('stained-glass', 'Stained Glass Windows', 'Bespoke stained glass panels and windows for homes, churches, and commercial spaces.', 'From traditional ecclesiastical restorations to contemporary architectural installations, our stained glass studio brings centuries of technique to every commission. Each panel is hand-cut, leaded, and finished to last generations.', 'https://images.pexels.com/photos/206935/pexels-photo-206935.jpeg?auto=compress&cs=tinysrgb&w=1200', 'PanelsTopLeft', ARRAY['Custom design consultation','Hand-cut and leaded construction','Historical restoration & repair','Architectural installation','Protective glazing options'], '[{"step":"Consultation","detail":"We discuss your vision, space, and light conditions to develop a concept."},{"step":"Design","detail":"Full-scale cartoons and color samples are created for your approval."},{"step":"Fabrication","detail":"Glass is hand-cut, painted, fired, and leaded by master craftsmen."},{"step":"Installation","detail":"Professional installation with protective framing and weatherproofing."}]'::jsonb, 0),
  ('glass-blowing', 'Glass Blowing & Sculpture', 'Hand-blown sculptures, vessels, and art pieces shaped at the furnace.', 'Our hot shop is the heart of the studio. Using techniques passed down through generations, our artisans transform molten glass into sculptures, vessels, and one-of-a-kind art pieces that capture light and emotion.', 'https://images.pexels.com/photos/29893062/pexels-photo-29893062.jpeg?auto=compress&cs=tinysrgb&w=1200', 'Flame', ARRAY['Sculptural commissions','Hand-blown vessels & vases','Gallery exhibition pieces','Collaborative artist editions','Studio demonstrations'], '[{"step":"Concept","detail":"We explore form, color, and scale to define your sculptural vision."},{"step":"Prototyping","detail":"Test pieces are created to refine technique and aesthetics."},{"step":"Production","detail":"Final pieces are blown and shaped at the furnace by our team."},{"step":"Finishing","detail":"Cold-working, polishing, and signing of the completed work."}]'::jsonb, 1),
  ('lighting', 'Custom Lighting', 'Murano-inspired chandeliers and sculptural lighting installations.', 'Our lighting atelier creates chandeliers and sculptural light pieces that are as much art as illumination. Each fixture is composed of individually blown glass elements, assembled around custom-designed frames.', 'https://images.pexels.com/photos/36299919/pexels-photo-36299919.jpeg?auto=compress&cs=tinysrgb&w=1200', 'Lightbulb', ARRAY['Murano-style chandeliers','Sculptural pendant lighting','Architectural light features','LED-integrated designs','Restoration of vintage fixtures'], '[{"step":"Site Visit","detail":"We assess your space, ceiling structure, and lighting needs."},{"step":"Design","detail":"Renderings and material samples define the fixture concept."},{"step":"Glasswork","detail":"Each glass element is blown, colored, and finished by hand."},{"step":"Assembly","detail":"Elements are wired, mounted, and tested before delivery."}]'::jsonb, 2),
  ('tableware', 'Handmade Tableware', 'Functional art for the table — vessels, bowls, and decorative pieces.', 'Our tableware line bridges the gap between functional objects and fine art. Each piece is individually crafted, making every vase, bowl, and vessel a unique expression of the artisan''s hand.', 'https://images.pexels.com/photos/31280744/pexels-photo-31280744.jpeg?auto=compress&cs=tinysrgb&w=1200', 'Wine', ARRAY['Hand-blown vases & vessels','Decorative bowls & plates','Limited edition collections','Custom dinnerware sets','Gift & corporate pieces'], '[{"step":"Selection","detail":"Choose from our collection or commission a custom set."},{"step":"Production","detail":"Pieces are blown in batches to ensure cohesive style."},{"step":"Quality","detail":"Each piece is inspected, polished, and signed."},{"step":"Delivery","detail":"Carefully packaged and delivered with certificate of authenticity."}]'::jsonb, 3),
  ('restoration', 'Restoration & Repair', 'Expert restoration of historic stained glass and antique pieces.', 'We bring new life to historic stained glass and antique glass pieces. Our restoration team combines traditional techniques with modern conservation methods to preserve the integrity of every piece.', 'https://images.pexels.com/photos/19850125/pexels-photo-19850125.jpeg?auto=compress&cs=tinysrgb&w=1200', 'Hammer', ARRAY['Historic stained glass restoration','Lead came replacement','Glass crack repair & epoxy','Protective glazing installation','Documentation & appraisal'], '[{"step":"Assessment","detail":"We document the piece''s condition and historical context."},{"step":"Treatment Plan","detail":"A detailed restoration plan is developed and approved."},{"step":"Restoration","detail":"Damaged elements are repaired or replaced with matching materials."},{"step":"Reinstallation","detail":"The restored piece is reinstalled with protective measures."}]'::jsonb, 4),
  ('workshops', 'Workshops & Classes', 'Hands-on glassmaking experiences for all skill levels.', 'Experience the magic of glassmaking firsthand. Our studio offers workshops and classes led by master artisans, from beginner introductions to advanced techniques for practicing artists.', 'https://images.pexels.com/photos/10166995/pexels-photo-10166995.jpeg?auto=compress&cs=tinysrgb&w=1200', 'GraduationCap', ARRAY['Beginner glass blowing intro','Stained glass fundamentals','Lampworking & bead making','Advanced master classes','Private group experiences'], '[{"step":"Book","detail":"Choose a workshop date and skill level that suits you."},{"step":"Safety Briefing","detail":"We begin with studio safety and tool orientation."},{"step":"Hands-on","detail":"Work directly with glass under expert guidance."},{"step":"Take Home","detail":"Your finished pieces are annealed and ready for pickup."}]'::jsonb, 5)
ON CONFLICT (slug) DO NOTHING;

-- Seed home_sections: studio intro
INSERT INTO home_sections (id, eyebrow, title, paragraph_1, paragraph_2, image_1, image_2, image_3, image_4, button_text, button_link) VALUES
  ('studio_intro',
   'The Studio',
   'Where molten glass becomes lasting art',
   'For over 25 years, Karen Mixed Arts has been a sanctuary for the ancient craft of glassmaking. Our artisans blend time-honored techniques with contemporary vision, creating pieces that capture light and tell stories.',
   'From bespoke stained glass windows to hand-blown sculptures and Murano-inspired chandeliers, every piece that leaves our studio carries the mark of individual craftsmanship — no two are ever alike.',
   'https://images.pexels.com/photos/7519287/pexels-photo-7519287.jpeg?auto=compress&cs=tinysrgb&w=800',
   'https://images.pexels.com/photos/942322/pexels-photo-942322.jpeg?auto=compress&cs=tinysrgb&w=800',
   'https://images.pexels.com/photos/6775410/pexels-photo-6775410.jpeg?auto=compress&cs=tinysrgb&w=800',
   'https://images.pexels.com/photos/7518810/pexels-photo-7518810.jpeg?auto=compress&cs=tinysrgb&w=800',
   'Our Story',
   '/about')
ON CONFLICT (id) DO NOTHING;