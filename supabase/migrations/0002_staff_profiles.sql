-- Public-facing stylist profile fields managed by salon admins.
alter table public.staff add column if not exists photo_url text not null default '';
alter table public.staff add column if not exists title_ar text not null default 'أخصائية تجميل';
alter table public.staff add column if not exists title_en text not null default 'Beauty specialist';
alter table public.staff add column if not exists sort_order integer not null default 0;
