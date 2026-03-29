-- SwarmCast initial schema
-- Tables: users, apiaries, hives, inspections, inspection_photos, threat_reports
-- All user tables have RLS enabled

-- Users (extends Supabase auth.users)
create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  name text,
  county text,
  state text,
  role text not null default 'beekeeper' check (role in ('beekeeper', 'researcher', 'club_officer', 'admin')),
  data_consent boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.users enable row level security;

create policy "Users can read own profile"
  on public.users for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.users for update
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.users for insert
  with check (auth.uid() = id);

-- Apiaries
create table public.apiaries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  lat double precision,
  lng double precision,
  county text,
  state text,
  status text not null default 'active' check (status in ('active', 'inactive')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_apiaries_user_id on public.apiaries(user_id);
create index idx_apiaries_location on public.apiaries(lat, lng);

alter table public.apiaries enable row level security;

create policy "Users can read own apiaries"
  on public.apiaries for select
  using (auth.uid() = user_id);

create policy "Users can insert own apiaries"
  on public.apiaries for insert
  with check (auth.uid() = user_id);

create policy "Users can update own apiaries"
  on public.apiaries for update
  using (auth.uid() = user_id);

create policy "Users can delete own apiaries"
  on public.apiaries for delete
  using (auth.uid() = user_id);

-- Hives
create table public.hives (
  id uuid primary key default gen_random_uuid(),
  apiary_id uuid not null references public.apiaries(id) on delete cascade,
  name text not null,
  type text not null default 'langstroth' check (type in ('langstroth', 'top_bar', 'warre', 'horizontal', 'other')),
  status text not null default 'active' check (status in ('active', 'dead', 'sold', 'combined', 'inactive')),
  queen_year int,
  queen_source text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_hives_apiary_id on public.hives(apiary_id);

alter table public.hives enable row level security;

create policy "Users can read own hives"
  on public.hives for select
  using (
    exists (
      select 1 from public.apiaries
      where apiaries.id = hives.apiary_id
        and apiaries.user_id = auth.uid()
    )
  );

create policy "Users can insert own hives"
  on public.hives for insert
  with check (
    exists (
      select 1 from public.apiaries
      where apiaries.id = apiary_id
        and apiaries.user_id = auth.uid()
    )
  );

create policy "Users can update own hives"
  on public.hives for update
  using (
    exists (
      select 1 from public.apiaries
      where apiaries.id = hives.apiary_id
        and apiaries.user_id = auth.uid()
    )
  );

create policy "Users can delete own hives"
  on public.hives for delete
  using (
    exists (
      select 1 from public.apiaries
      where apiaries.id = hives.apiary_id
        and apiaries.user_id = auth.uid()
    )
  );

-- Inspections
create table public.inspections (
  id uuid primary key default gen_random_uuid(),
  hive_id uuid not null references public.hives(id) on delete cascade,
  inspected_at timestamptz not null default now(),
  weather_json jsonb,
  queen_status text check (queen_status in ('seen', 'not_seen', 'eggs_only', 'queen_cells', 'queenless', 'supersedure', 'swarm_cells')),
  brood_json jsonb,
  population int,
  stores_json jsonb,
  temperament text check (temperament in ('calm', 'nervous', 'defensive', 'aggressive')),
  health_json jsonb,
  actions_json jsonb,
  mite_count int,
  mite_method text check (mite_method in ('sugar_shake', 'alcohol_wash', 'sticky_board', 'visual', 'other')),
  mite_percentage numeric(5,2),
  mite_assessment text check (mite_assessment in ('safe', 'warning', 'treat')),
  notes text,
  voice_transcript text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_inspections_hive_id on public.inspections(hive_id);
create index idx_inspections_inspected_at on public.inspections(inspected_at);

alter table public.inspections enable row level security;

create policy "Users can read own inspections"
  on public.inspections for select
  using (
    exists (
      select 1 from public.hives
      join public.apiaries on apiaries.id = hives.apiary_id
      where hives.id = inspections.hive_id
        and apiaries.user_id = auth.uid()
    )
  );

create policy "Users can insert own inspections"
  on public.inspections for insert
  with check (
    exists (
      select 1 from public.hives
      join public.apiaries on apiaries.id = hives.apiary_id
      where hives.id = hive_id
        and apiaries.user_id = auth.uid()
    )
  );

create policy "Users can update own inspections"
  on public.inspections for update
  using (
    exists (
      select 1 from public.hives
      join public.apiaries on apiaries.id = hives.apiary_id
      where hives.id = inspections.hive_id
        and apiaries.user_id = auth.uid()
    )
  );

create policy "Users can delete own inspections"
  on public.inspections for delete
  using (
    exists (
      select 1 from public.hives
      join public.apiaries on apiaries.id = hives.apiary_id
      where hives.id = inspections.hive_id
        and apiaries.user_id = auth.uid()
    )
  );

-- Inspection photos
create table public.inspection_photos (
  id uuid primary key default gen_random_uuid(),
  inspection_id uuid not null references public.inspections(id) on delete cascade,
  storage_path text not null,
  ai_analysis_json jsonb,
  created_at timestamptz not null default now()
);

create index idx_inspection_photos_inspection_id on public.inspection_photos(inspection_id);

alter table public.inspection_photos enable row level security;

create policy "Users can read own inspection photos"
  on public.inspection_photos for select
  using (
    exists (
      select 1 from public.inspections
      join public.hives on hives.id = inspections.hive_id
      join public.apiaries on apiaries.id = hives.apiary_id
      where inspections.id = inspection_photos.inspection_id
        and apiaries.user_id = auth.uid()
    )
  );

create policy "Users can insert own inspection photos"
  on public.inspection_photos for insert
  with check (
    exists (
      select 1 from public.inspections
      join public.hives on hives.id = inspections.hive_id
      join public.apiaries on apiaries.id = hives.apiary_id
      where inspections.id = inspection_id
        and apiaries.user_id = auth.uid()
    )
  );

-- Threat reports (system-managed, read by all authenticated)
create table public.threat_reports (
  id uuid primary key default gen_random_uuid(),
  region_id text not null,
  report_date date not null,
  threat_type text not null check (threat_type in ('mite', 'disease', 'pesticide', 'colony_loss')),
  severity text not null check (severity in ('clear', 'elevated', 'high', 'critical')),
  source_count int not null default 0,
  data_json jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index idx_threat_reports_region on public.threat_reports(region_id);
create index idx_threat_reports_date on public.threat_reports(report_date);
create index idx_threat_reports_type on public.threat_reports(threat_type);

alter table public.threat_reports enable row level security;

create policy "Authenticated users can read threat reports"
  on public.threat_reports for select
  using (auth.role() = 'authenticated');

-- Auto-update updated_at timestamps
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_updated_at before update on public.users
  for each row execute function public.handle_updated_at();

create trigger set_updated_at before update on public.apiaries
  for each row execute function public.handle_updated_at();

create trigger set_updated_at before update on public.hives
  for each row execute function public.handle_updated_at();

create trigger set_updated_at before update on public.inspections
  for each row execute function public.handle_updated_at();
