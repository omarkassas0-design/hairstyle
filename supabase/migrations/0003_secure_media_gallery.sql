-- Salon portfolio media: uploaded through authenticated server routes only.
alter table public.gallery
  add column if not exists media_type text not null default 'image' check (media_type in ('image','video')),
  add column if not exists storage_path text,
  add column if not exists poster_path text,
  add column if not exists file_size_bytes bigint,
  add column if not exists mime_type text,
  add column if not exists title_ar text not null default '',
  add column if not exists title_en text not null default '';

create index if not exists gallery_published_sort_idx
  on public.gallery(is_published, sort_order, created_at desc);

-- Private bucket: public pages receive short-lived signed URLs for published items only.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('salon-gallery', 'salon-gallery', false, 41943040,
        array['image/webp','image/jpeg','image/png','video/mp4','video/webm'])
on conflict (id) do update set public=false, file_size_limit=41943040,
  allowed_mime_types=excluded.allowed_mime_types;

-- No direct browser upload/read policies are added. The server verifies the
-- Supabase access token and admin role before using its service-role client.
