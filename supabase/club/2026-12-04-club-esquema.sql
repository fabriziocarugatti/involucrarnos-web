-- Club de las Ideas — esquema del proyecto Supabase propio del Club (no el de Involucrarnos).
-- Socios con cuenta (Supabase Auth, mail + contraseña, sin confirmación por mail) e inscripciones a actividades.
-- RLS: cada socio ve y toca solo lo suyo. El equipo mira todo desde el panel de Supabase (vista club_inscriptos).

create table if not exists public.club_socios (
  id uuid primary key references auth.users (id) on delete cascade,
  nombre text not null check (char_length(nombre) between 2 and 120),
  celular text check (celular is null or char_length(celular) <= 40),
  barrio text check (barrio is null or char_length(barrio) <= 80),
  created_at timestamptz not null default now()
);

create table if not exists public.club_inscripciones (
  id uuid primary key default gen_random_uuid(),
  socio_id uuid not null default auth.uid() references public.club_socios (id) on delete cascade,
  actividad text not null check (char_length(actividad) between 1 and 60),
  status text not null default 'pendiente' check (status in ('pendiente', 'confirmado', 'cancelado', 'asistio')),
  created_at timestamptz not null default now(),
  unique (socio_id, actividad)
);

alter table public.club_socios enable row level security;
alter table public.club_inscripciones enable row level security;

-- socios: cada uno su fila
create policy "socio ve su ficha" on public.club_socios
  for select to authenticated using (id = (select auth.uid()));
create policy "socio crea su ficha" on public.club_socios
  for insert to authenticated with check (id = (select auth.uid()));
create policy "socio edita su ficha" on public.club_socios
  for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- inscripciones: cada uno las suyas; se anota en pendiente y puede darse de baja
create policy "socio ve sus inscripciones" on public.club_inscripciones
  for select to authenticated using (socio_id = (select auth.uid()));
create policy "socio se anota" on public.club_inscripciones
  for insert to authenticated with check (socio_id = (select auth.uid()) and status = 'pendiente');
create policy "socio se da de baja" on public.club_inscripciones
  for delete to authenticated using (socio_id = (select auth.uid()));

grant select, insert, update on public.club_socios to authenticated;
grant select, insert, delete on public.club_inscripciones to authenticated;
revoke all on public.club_socios from anon;
revoke all on public.club_inscripciones from anon;

-- Para el equipo (panel de Supabase / SQL): quién se anotó a qué, con mail. NO se expone por la API.
create or replace view public.club_inscriptos as
  select i.created_at, i.actividad, i.status, s.nombre, u.email, s.celular, s.barrio
  from public.club_inscripciones i
  join public.club_socios s on s.id = i.socio_id
  join auth.users u on u.id = s.id
  order by i.created_at desc;
revoke all on public.club_inscriptos from anon, authenticated;
