-- ============================================================
-- Union Era Enterprises — product catalogue schema + seed
-- Applied to Supabase project yukggqemqkkcfxdqmdep (Union Era account).
-- Run this whole file once on an EMPTY database, then migrations/002.
--
-- Scope: wires ONLY what already exists in the platform UI:
--   - Add/Edit Product popups: name, category, description, visuals
--   - Product table: image, name + sku, category
--   - Shop cards: image, name, category, badge, description
-- No price/stock/inventory fields — none exist in the UI.
-- Seed data below is DEMO content: replace with real products later.
-- ============================================================

-- 1) Products table -------------------------------------------------------
CREATE TABLE products (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text        NOT NULL,
  category    text        NOT NULL,
  description text        DEFAULT '',
  badge       text        DEFAULT NULL,   -- shop card ribbon (already in UI)
  sku         text        DEFAULT NULL,   -- product table row label (already in UI)
  images      jsonb       NOT NULL DEFAULT '[]'::jsonb,  -- visual URLs (first = thumbnail)
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- 2) Categories table (powers Manage Categories + popup dropdown) --------
CREATE TABLE categories (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name       text        NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 3) Row Level Security --------------------------------------------------
alter table products   enable row level security;
alter table categories enable row level security;

-- Everyone (public storefront) may read the catalogue
create policy "products are readable by everyone"
  on products for select using (true);
create policy "categories are readable by everyone"
  on categories for select using (true);

-- Only signed-in dashboard users (admin login) may modify
create policy "signed-in users can insert products"
  on products for insert to authenticated with check (true);
create policy "signed-in users can update products"
  on products for update to authenticated using (true) with check (true);
create policy "signed-in users can delete products"
  on products for delete to authenticated using (true);

create policy "signed-in users can insert categories"
  on categories for insert to authenticated with check (true);
create policy "signed-in users can update categories"
  on categories for update to authenticated using (true) with check (true);
create policy "signed-in users can delete categories"
  on categories for delete to authenticated using (true);

-- 3b) Table privileges (newer Supabase projects no longer auto-grant) ----
grant select on products, categories to anon, authenticated;
grant insert, update, delete on products, categories to authenticated;

-- 4) Storage bucket for the Product Visuals upload zone ------------------
insert into storage.buckets (id, name, public)
values ('product-visuals', 'product-visuals', true)
on conflict (id) do nothing;

-- Everyone may view uploaded visuals (consistent with public storefront)
create policy "product visuals are publicly readable"
  on storage.objects for select using (bucket_id = 'product-visuals');
-- Uploads/management limited to signed-in dashboard users
create policy "signed-in users can upload product visuals"
  on storage.objects for insert to authenticated with check (bucket_id = 'product-visuals');
create policy "signed-in users can update product visuals"
  on storage.objects for update to authenticated using (bucket_id = 'product-visuals');
create policy "signed-in users can delete product visuals"
  on storage.objects for delete to authenticated using (bucket_id = 'product-visuals');

-- 5) Seed categories (demo) ----------------------------------------------
INSERT INTO categories (name) VALUES
  ('Team Uniforms'),
  ('Activewear'),
  ('Fitness Apparel'),
  ('Streetwear'),
  ('Sports Gloves'),
  ('Sports Goods');

-- 6) Seed products (demo) -------------------------------------------------
INSERT INTO products (name, category, description, badge, sku, images, created_at) VALUES
  ('PRO SUBLIMATED FOOTBALL KIT', 'Team Uniforms',
   'Full-sublimated jersey and shorts set in breathable mesh. Any design, names and numbers included.',
   'BEST SELLER', 'UE-TU-001', '["/images/placeholders/jersey.svg"]'::jsonb, now() - interval '1 day'),
  ('CHEERLEADING UNIFORM', 'Team Uniforms',
   'Available in all colours and sizes. Fabric, design and branding fully customisable.',
   'CUSTOM', 'UE-TU-002', '["/images/placeholders/cheer-uniform.svg"]'::jsonb, now() - interval '2 days'),
  ('ELITE TRACK JACKET', 'Activewear',
   'Lightweight full-zip track jacket with contrast panels and embroidered logo.',
   'NEW', 'UE-AW-001', '["/images/placeholders/track-jacket.svg"]'::jsonb, now() - interval '3 days'),
  ('PERFORMANCE TRAINING SHORTS', 'Activewear',
   'Quick-dry four-way stretch shorts with elastic waistband and zip pocket.',
   NULL, 'UE-AW-002', '["/images/placeholders/shorts.svg"]'::jsonb, now() - interval '5 days'),
  ('COMPRESSION LONG SLEEVE', 'Fitness Apparel',
   'Second-skin compression top with flatlock seams for gym and match day.',
   NULL, 'UE-FA-001', '["/images/placeholders/compression.svg"]'::jsonb, now() - interval '7 days'),
  ('HEAVYWEIGHT FLEECE HOODIE', 'Streetwear',
   '400 GSM brushed fleece hoodie, ready for screen print, puff print or chenille patches.',
   'PRIVATE LABEL', 'UE-SW-001', '["/images/placeholders/hoodie.svg"]'::jsonb, now() - interval '9 days'),
  ('OVERSIZED GRAPHIC TEE', 'Streetwear',
   'Drop-shoulder cotton tee with DTG / DTF printing for detailed artwork.',
   NULL, 'UE-SW-002', '["/images/placeholders/jersey.svg"]'::jsonb, now() - interval '11 days'),
  ('PRO GOALKEEPER GLOVES', 'Sports Gloves',
   'Latex palm with negative cut and custom-branded backhand.',
   NULL, 'UE-SG-001', '["/images/placeholders/goalkeeper-gloves.svg"]'::jsonb, now() - interval '13 days'),
  ('MATCH FOOTBALL', 'Sports Goods',
   'Thermo-bonded match ball, size 5, custom printed with your club crest.',
   NULL, 'UE-GD-001', '["/images/placeholders/match-ball.svg"]'::jsonb, now() - interval '15 days');
