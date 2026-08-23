/*
# Create artworks, blog_posts tables and storage bucket for Karen Mixed Arts

## Overview
This migration creates the database schema for the Karen Mixed Arts glass studio website.
It includes tables for artworks (portfolio pieces) and blog posts, plus a Supabase Storage
bucket for image uploads. An admin user (the site owner) logs in via Supabase email/password
auth to manage content; public visitors can read everything without logging in.

## New Tables

### artworks
- `id` (uuid, primary key)
- `title` (text, not null) — name of the artwork
- `category` (text, not null) — e.g. "Stained Glass", "Sculpture", "Lighting", "Tableware"
- `image` (text) — URL of the artwork image (Supabase Storage public URL or external URL)
- `description` (text) — detailed description
- `year` (text) — year created
- `medium` (text) — materials used
- `dimensions` (text) — physical dimensions
- `price` (text) — price or "On request"
- `status` (text, default 'available') — 'available', 'sold', or 'commission'
- `sort_order` (integer, default 0) — manual ordering
- `created_at` (timestamptz, default now())

### blog_posts
- `id` (uuid, primary key)
- `slug` (text, unique, not null) — URL-friendly identifier
- `title` (text, not null)
- `excerpt` (text) — short summary
- `content` (jsonb) — array of paragraph strings
- `image` (text) — hero image URL
- `author` (text) — author name
- `author_role` (text) — author's role/title
- `date` (text) — publication date as string
- `read_time` (text) — e.g. "5 min read"
- `category` (text) — e.g. "Craft", "Heritage"
- `published` (boolean, default true) — draft/published toggle
- `created_at` (timestamptz, default now())

## Storage
- Creates a public bucket `artwork-images` for storing uploaded images.
- Storage policies allow public read; authenticated users can upload, update, delete.

## Security (RLS)

### artworks
- SELECT: public (anon + authenticated) — all visitors can view the portfolio.
- INSERT/UPDATE/DELETE: authenticated only — only logged-in admin can modify.

### blog_posts
- SELECT: public (anon + authenticated) — all visitors can read published posts.
- INSERT/UPDATE/DELETE: authenticated only — only logged-in admin can modify.

### Storage policies
- SELECT: public — anyone can view images.
- INSERT/UPDATE/DELETE: authenticated only — only logged-in admin can upload/manage images.

## Important Notes
1. The admin user must sign up via the admin login page using Supabase email/password auth.
2. Public visitors never need to log in — they can browse all content freely.
3. Image uploads go to the `artwork-images` storage bucket and return public URLs.
4. The `content` column on blog_posts is JSONB to store an array of paragraph strings.
*/
-- Create artworks table
CREATE TABLE IF NOT EXISTS artworks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  category text NOT NULL,
  image text,
  description text,
  year text,
  medium text,
  dimensions text,
  price text,
  status text NOT NULL DEFAULT 'available',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create blog_posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  excerpt text,
  content jsonb DEFAULT '[]'::jsonb,
  image text,
  author text,
  author_role text,
  date text,
  read_time text,
  category text,
  published boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS on both tables
ALTER TABLE artworks ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

-- Artworks policies
DROP POLICY IF EXISTS "public_select_artworks" ON artworks;
CREATE POLICY "public_select_artworks"
  ON artworks FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_artworks" ON artworks;
CREATE POLICY "auth_insert_artworks"
  ON artworks FOR INSERT TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_artworks" ON artworks;
CREATE POLICY "auth_update_artworks"
  ON artworks FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_artworks" ON artworks;
CREATE POLICY "auth_delete_artworks"
  ON artworks FOR DELETE TO authenticated USING (true);

-- Blog posts policies
DROP POLICY IF EXISTS "public_select_blog_posts" ON blog_posts;
CREATE POLICY "public_select_blog_posts"
  ON blog_posts FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_blog_posts" ON blog_posts;
CREATE POLICY "auth_insert_blog_posts"
  ON blog_posts FOR INSERT TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_blog_posts" ON blog_posts;
CREATE POLICY "auth_update_blog_posts"
  ON blog_posts FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_blog_posts" ON blog_posts;
CREATE POLICY "auth_delete_blog_posts"
  ON blog_posts FOR DELETE TO authenticated USING (true);

-- Create storage bucket for artwork images
INSERT INTO storage.buckets (id, name, public)
VALUES ('artwork-images', 'artwork-images', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies: public read, authenticated write
DROP POLICY IF EXISTS "public_read_artwork_images" ON storage.objects;
CREATE POLICY "public_read_artwork_images"
  ON storage.objects FOR SELECT TO anon, authenticated
  USING (bucket_id = 'artwork-images');

DROP POLICY IF EXISTS "auth_insert_artwork_images" ON storage.objects;
CREATE POLICY "auth_insert_artwork_images"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'artwork-images');

DROP POLICY IF EXISTS "auth_update_artwork_images" ON storage.objects;
CREATE POLICY "auth_update_artwork_images"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'artwork-images') WITH CHECK (bucket_id = 'artwork-images');

DROP POLICY IF EXISTS "auth_delete_artwork_images" ON storage.objects;
CREATE POLICY "auth_delete_artwork_images"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'artwork-images');

-- Add index for sorting artworks
CREATE INDEX IF NOT EXISTS idx_artworks_sort_order ON artworks (sort_order);
CREATE INDEX IF NOT EXISTS idx_blog_posts_created_at ON blog_posts (created_at DESC);
