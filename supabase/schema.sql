-- Central de Estudos — esquema inicial para Supabase
-- Execute no SQL Editor do projeto Supabase após criar o projeto.
-- Row Level Security garante que cada usuário acesse apenas seus próprios registros.

create extension if not exists pgcrypto;

create table if not exists public.study_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  due_date date,
  due_time time,
  category text not null default 'Estudos',
  priority text not null default 'Normal' check (priority in ('Baixa','Normal','Alta')),
  completed boolean not null default false,
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.study_subjects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  unit text not null default '',
  chapter text not null default '',
  pages text not null default '',
  status text not null default 'Não iniciado',
  notes text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.study_opportunities (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  kind text not null default 'Outra',
  priority text not null default 'Média',
  status text not null default 'Monitorar',
  deadline date,
  eligibility text not null default '',
  source_url text not null default '',
  notes text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.study_grades (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  subject text not null,
  assessment text not null,
  score numeric not null check (score >= 0),
  maximum numeric not null check (maximum > 0 and score <= maximum),
  weight numeric not null default 1 check (weight > 0),
  assessment_date date not null default current_date,
  created_at timestamptz not null default now()
);

create table if not exists public.study_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  study_date date not null default current_date,
  subject text not null,
  topic text not null,
  minutes integer not null check (minutes > 0),
  confidence integer not null check (confidence between 1 and 5),
  notes text not null default '',
  created_at timestamptz not null default now()
);

alter table public.study_tasks enable row level security;
alter table public.study_subjects enable row level security;
alter table public.study_opportunities enable row level security;
alter table public.study_grades enable row level security;
alter table public.study_logs enable row level security;

drop policy if exists "Users manage their own tasks" on public.study_tasks;
create policy "Users manage their own tasks" on public.study_tasks
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "Users manage their own subjects" on public.study_subjects;
create policy "Users manage their own subjects" on public.study_subjects
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "Users manage their own opportunities" on public.study_opportunities;
create policy "Users manage their own opportunities" on public.study_opportunities
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "Users manage their own grades" on public.study_grades;
create policy "Users manage their own grades" on public.study_grades
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "Users manage their own study logs" on public.study_logs;
create policy "Users manage their own study logs" on public.study_logs
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create index if not exists study_tasks_user_date_idx on public.study_tasks(user_id, due_date);
create index if not exists study_subjects_user_idx on public.study_subjects(user_id);
create index if not exists study_opportunities_user_deadline_idx on public.study_opportunities(user_id, deadline);
create index if not exists study_grades_user_date_idx on public.study_grades(user_id, assessment_date);
create index if not exists study_logs_user_date_idx on public.study_logs(user_id, study_date);
