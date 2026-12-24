-- MeowGlam: esquema, RLS y bucket de fotos
create table if not exists admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

create or replace function is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from admins where user_id = auth.uid());
$$;

create table if not exists services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null check (category in ('nails', 'brows')),
  description text,
  duration_minutes int not null check (duration_minutes > 0),
  price numeric(10, 2),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists appointments (
  id uuid primary key default gen_random_uuid(),
  service_id uuid not null references services(id),
  client_name text not null check (char_length(client_name) between 2 and 80),
  client_phone text not null,
  client_email text,
  appointment_date date not null,
  start_time time not null,
  status text not null default 'pendiente'
    check (status in ('pendiente', 'confirmada', 'completada', 'cancelada')),
  notes text check (notes is null or char_length(notes) <= 300),
  created_at timestamptz not null default now()
);

-- Evita dobles reservas: un mismo día y hora solo puede tener una cita activa
create unique index if not exists appointments_slot_unique
  on appointments (appointment_date, start_time)
  where status <> 'cancelada';

create table if not exists gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null check (category in ('nails', 'brows')),
  technique text,
  image_url text not null,
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

alter table admins enable row level security;
alter table services enable row level security;
alter table appointments enable row level security;
alter table gallery_items enable row level security;

-- services: lectura pública solo de activos; gestión solo admin
create policy "public read active services" on services
  for select using (is_active);
create policy "admin manage services" on services
  for all using (is_admin()) with check (is_admin());

-- gallery_items: lectura pública; gestión solo admin
create policy "public read gallery" on gallery_items
  for select using (true);
create policy "admin manage gallery" on gallery_items
  for all using (is_admin()) with check (is_admin());

-- appointments: sin acceso público. Las reservas entran por la API con la
-- service role key (solo servidor). El admin puede leer y cambiar estado.
create policy "admin read appointments" on appointments
  for select using (is_admin());
create policy "admin update appointments" on appointments
  for update using (is_admin()) with check (is_admin());

-- admins: sin políticas; se administra desde el SQL editor o service role.

-- Bucket de fotos del portafolio (público para lectura)
insert into storage.buckets (id, name, public)
values ('portfolio', 'portfolio', true)
on conflict (id) do nothing;

create policy "public read portfolio" on storage.objects
  for select using (bucket_id = 'portfolio');
create policy "admin upload portfolio" on storage.objects
  for insert with check (bucket_id = 'portfolio' and is_admin());
create policy "admin delete portfolio" on storage.objects
  for delete using (bucket_id = 'portfolio' and is_admin());

-- Servicios de ejemplo (reemplazar con los reales)
insert into services (name, category, description, duration_minutes, price, is_active) values
  ('Manicure — por definir', 'nails', 'Descripción por definir.', 60, null, true),
  ('Esmaltado en gel — por definir', 'nails', 'Descripción por definir.', 60, null, true),
  ('Diseño de uñas — por definir', 'nails', 'Descripción por definir.', 90, null, true),
  ('Diseño de cejas — por definir', 'brows', 'Descripción por definir.', 45, null, true);

-- Después de crear tu usuario admin en Supabase Auth, ejecuta:
-- insert into admins (user_id) select id from auth.users where email = 'TU_CORREO_ADMIN';
