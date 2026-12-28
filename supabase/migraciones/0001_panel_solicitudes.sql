-- =====================================================================
-- Kadsup · Panel de solicitudes de presupuesto
-- Ejecutar una sola vez en Supabase: panel del proyecto → SQL Editor → pegar → Run.
--
-- Seguridad:
--  - Las tablas tienen RLS activado. Los visitantes (rol anon) no tienen ningún permiso:
--    las solicitudes las inserta el servidor de la web con la clave secreta.
--  - Solo los usuarios dados de alta en public.administradores pueden ver, cambiar o borrar solicitudes.
--  - Las fotos van a un almacén privado: solo se ven con enlaces temporales firmados.
-- =====================================================================

-- Estados por los que pasa una solicitud
create type public.estado_solicitud as enum ('nueva', 'contactado', 'presupuesto', 'aceptada', 'descartada');

create table public.solicitudes (
  id uuid primary key default gen_random_uuid(),
  creada_en timestamptz not null default now(),
  -- Se actualiza sola en cada cambio: sirve como "último contacto" para el plazo de conservación
  actualizada_en timestamptz not null default now(),
  estado public.estado_solicitud not null default 'nueva',
  nombre text not null check (char_length(nombre) between 2 and 80),
  telefono text not null check (char_length(telefono) between 9 and 30),
  correo text check (correo is null or char_length(correo) <= 120),
  servicio text not null check (char_length(servicio) <= 80),
  codigo_postal text not null check (codigo_postal ~ '^[0-9]{5}$'),
  descripcion text not null check (char_length(descripcion) <= 1500),
  -- Rutas de las fotos dentro del almacén "fotos-solicitudes"
  fotos text[] not null default '{}',
  -- Notas internas del negocio (no las ve el cliente)
  notas text not null default '' check (char_length(notas) <= 3000)
);

create index solicitudes_creada_en_idx on public.solicitudes (creada_en desc);
create index solicitudes_estado_idx on public.solicitudes (estado);

create table public.administradores (
  user_id uuid primary key references auth.users (id) on delete cascade,
  creado_en timestamptz not null default now()
);

alter table public.solicitudes enable row level security;
alter table public.administradores enable row level security;

-- ¿El usuario que hace la petición es administrador?
create or replace function public.es_administrador()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.administradores where user_id = (select auth.uid()));
$$;

revoke all on function public.es_administrador() from public, anon;
grant execute on function public.es_administrador() to authenticated;

create policy "Administradores leen las solicitudes" on public.solicitudes
  for select to authenticated using ((select public.es_administrador()));

create policy "Administradores actualizan las solicitudes" on public.solicitudes
  for update to authenticated using ((select public.es_administrador())) with check ((select public.es_administrador()));

create policy "Administradores borran las solicitudes" on public.solicitudes
  for delete to authenticated using ((select public.es_administrador()));

create policy "Cada administrador ve su propia fila" on public.administradores
  for select to authenticated using (user_id = (select auth.uid()));

-- Mantener actualizada_en al día
create or replace function public.tocar_actualizada_en()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.actualizada_en = now();
  return new;
end;
$$;

create trigger solicitudes_actualizada_en
  before update on public.solicitudes
  for each row execute function public.tocar_actualizada_en();

-- Almacén privado de fotos (máx. 1,5 MB por foto, solo JPG, PNG y WebP)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fotos-solicitudes', 'fotos-solicitudes', false, 1500000, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

create policy "Administradores ven las fotos" on storage.objects
  for select to authenticated using (bucket_id = 'fotos-solicitudes' and (select public.es_administrador()));

create policy "Administradores borran las fotos" on storage.objects
  for delete to authenticated using (bucket_id = 'fotos-solicitudes' and (select public.es_administrador()));

-- =====================================================================
-- Dar de alta a un administrador (después de crear su usuario en Authentication → Users → Add user):
--
--   insert into public.administradores (user_id)
--   select id from auth.users where email = 'correo-del-cliente@ejemplo.com';
-- =====================================================================
