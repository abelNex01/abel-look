-- Abel Look Beauty Salon CMS Schema & RLS Policies
-- Run this in your Supabase SQL Editor

-- 1. Site Settings (global settings, social links, SEO, chatbot knowledge)
CREATE TABLE IF NOT EXISTS public.site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  draft_value jsonb NOT NULL DEFAULT '{}'::jsonb,
  published_value jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by uuid REFERENCES auth.users(id)
);

-- 2. Page Sections (hero_slides, about, editorial_strip, contact, footer)
CREATE TABLE IF NOT EXISTS public.page_sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_slug text NOT NULL,
  section_key text NOT NULL,
  draft_content jsonb NOT NULL DEFAULT '{}'::jsonb,
  published_content jsonb NOT NULL DEFAULT '{}'::jsonb,
  status text NOT NULL DEFAULT 'published',
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(page_slug, section_key)
);

-- 3. Services & Packages
CREATE TABLE IF NOT EXISTS public.services (
  id text PRIMARY KEY,
  number text NOT NULL,
  name text NOT NULL,
  category text NOT NULL,
  subcategory text NOT NULL,
  image_url text NOT NULL,
  description text NOT NULL,
  services_list jsonb NOT NULL DEFAULT '[]'::jsonb,
  price text,
  price_note text,
  tag text,
  sort_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 4. Season Looks
CREATE TABLE IF NOT EXISTS public.season_looks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  index_label text NOT NULL,
  title text NOT NULL,
  category text NOT NULL,
  image_url text NOT NULL,
  note text NOT NULL,
  focal_point text NOT NULL DEFAULT '50% 20%',
  sort_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 5. Gallery Items
CREATE TABLE IF NOT EXISTS public.gallery_items (
  id text PRIMARY KEY,
  title text NOT NULL,
  image_url text NOT NULL,
  alt_text text,
  category text DEFAULT 'Bridal',
  sort_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 6. Reviews
CREATE TABLE IF NOT EXISTS public.reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author text NOT NULL,
  role_or_event text NOT NULL,
  location text DEFAULT 'Calgary, AB',
  quote text NOT NULL,
  rating integer NOT NULL DEFAULT 5,
  sort_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.reviews ADD COLUMN IF NOT EXISTS location text DEFAULT 'Calgary, AB';

-- 7. FAQs
CREATE TABLE IF NOT EXISTS public.faqs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL,
  question text NOT NULL,
  answer text NOT NULL,
  sort_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 8. Media Assets
CREATE TABLE IF NOT EXISTS public.media_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  file_name text NOT NULL,
  storage_path text NOT NULL,
  public_url text NOT NULL,
  mime_type text NOT NULL,
  file_size integer NOT NULL DEFAULT 0,
  alt_text text DEFAULT '',
  folder text DEFAULT 'general',
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 9. Publication Logs (Version History)
CREATE TABLE IF NOT EXISTS public.publication_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  published_by uuid REFERENCES auth.users(id),
  summary text NOT NULL,
  snapshot jsonb NOT NULL DEFAULT '{}'::jsonb,
  status text NOT NULL DEFAULT 'success',
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.page_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.season_looks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.publication_logs ENABLE ROW LEVEL SECURITY;

-- Public READ policies (published content only)
CREATE POLICY "Public read site_settings" ON public.site_settings FOR SELECT USING (true);
CREATE POLICY "Public read page_sections" ON public.page_sections FOR SELECT USING (true);
CREATE POLICY "Public read services" ON public.services FOR SELECT USING (is_published = true OR auth.role() = 'authenticated');
CREATE POLICY "Public read season_looks" ON public.season_looks FOR SELECT USING (is_published = true OR auth.role() = 'authenticated');
CREATE POLICY "Public read gallery_items" ON public.gallery_items FOR SELECT USING (is_published = true OR auth.role() = 'authenticated');
CREATE POLICY "Public read reviews" ON public.reviews FOR SELECT USING (is_published = true OR auth.role() = 'authenticated');
CREATE POLICY "Public read faqs" ON public.faqs FOR SELECT USING (is_published = true OR auth.role() = 'authenticated');
CREATE POLICY "Public read media_assets" ON public.media_assets FOR SELECT USING (true);
CREATE POLICY "Auth read publication_logs" ON public.publication_logs FOR SELECT USING (auth.role() = 'authenticated');

-- Admin WRITE policies (authenticated users only)
CREATE POLICY "Auth write site_settings" ON public.site_settings FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Auth write page_sections" ON public.page_sections FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Auth write services" ON public.services FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Auth write season_looks" ON public.season_looks FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Auth write gallery_items" ON public.gallery_items FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Auth write reviews" ON public.reviews FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Auth write faqs" ON public.faqs FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Auth write media_assets" ON public.media_assets FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Auth write publication_logs" ON public.publication_logs FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

-- Storage bucket setup (run if not created via UI)
INSERT INTO storage.buckets (id, name, public)
VALUES ('site-media', 'site-media', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read site-media" ON storage.objects FOR SELECT USING (bucket_id = 'site-media');
CREATE POLICY "Auth upload site-media" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'site-media' AND auth.role() = 'authenticated');
CREATE POLICY "Auth update site-media" ON storage.objects FOR UPDATE USING (bucket_id = 'site-media' AND auth.role() = 'authenticated');
CREATE POLICY "Auth delete site-media" ON storage.objects FOR DELETE USING (bucket_id = 'site-media' AND auth.role() = 'authenticated');
