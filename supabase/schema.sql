-- =====================================================================
-- Madar Press («مدار برس») — Production Supabase Schema & RLS Policies
-- Pipeline: Google AI Studio -> GitHub (main) -> Vercel -> Supabase
-- Safe to run idempotently in the Supabase SQL Editor.
-- =====================================================================

-- 1. Helper extension for UUID generation
create extension if not exists "pgcrypto";

-- 2. User Profiles Table (linked strictly 1:1 to auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text not null default '',
  phone text,
  desk_interest text not null default 'national' check (
    desk_interest in (
      'national',
      'local',
      'international',
      'politics',
      'economy',
      'history',
      'education',
      'culture',
      'amazigh_identity',
      'women_affairs',
      'religion_thought',
      'society',
      'sports',
      'investigations',
      'cinema'
    )
  ),
  affiliation text not null default '',
  role text not null default 'reader' check (
    role in ('reader', 'pending_contributor', 'contributor', 'editor', 'admin')
  ),
  verified_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- Index for fast editorial roster / desk queries
create index if not exists idx_profiles_role on public.profiles (role);
create index if not exists idx_profiles_desk on public.profiles (desk_interest);

-- 3. Articles Table (CMS, Contributor Submissions, Cinema & Investigations)
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  author_id uuid references auth.users (id) on delete set null,
  title text not null,
  slug text unique,
  excerpt text not null default '',
  body text not null default '',
  section text not null default 'national' check (
    section in (
      'national',
      'local',
      'international',
      'politics',
      'economy',
      'history',
      'education',
      'culture',
      'amazigh_identity',
      'women_affairs',
      'religion_thought',
      'society',
      'sports',
      'investigations',
      'cinema',
      'live_app'
    )
  ),
  format text not null default 'الخبر الإلكتروني',
  language text not null default 'ar',
  cover_image_url text,
  status text not null default 'draft' check (
    status in ('draft', 'under_review', 'published', 'archived')
  ),
  editorial_tag text not null default 'human_draft' check (
    editorial_tag in ('human_draft', 'semi_factual', 'ai_illustrated')
  ),
  published_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_articles_section_status on public.articles (section, status);
create index if not exists idx_articles_author on public.articles (author_id);

-- 4. Saved Reading Bookmarks Table
create table if not exists public.bookmarks (
  user_id uuid not null references auth.users (id) on delete cascade,
  article_id text not null,
  created_at timestamptz not null default timezone('utc', now()),
  primary key (user_id, article_id)
);

-- 5. Helper function: checks if current caller is an editor or admin
create or replace function public.is_editorial_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role in ('editor', 'admin')
  );
$$;

-- 6. Automatic updated_at timestamp trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists trg_articles_updated_at on public.articles;
create trigger trg_articles_updated_at
  before update on public.articles
  for each row execute function public.set_updated_at();

-- 7. Security trigger: NEVER allow client-side self-elevation of role
create or replace function public.prevent_role_self_escalation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role is distinct from old.role then
    if not public.is_editorial_staff() then
      raise exception 'Role modification requires administrator authorization.';
    end if;
    -- Only admin may assign admin/editor roles
    if new.role in ('admin', 'editor') then
      if not exists (
        select 1 from public.profiles where id = auth.uid() and role = 'admin'
      ) then
        raise exception 'Only administrators may assign elevated editorial roles.';
      end if;
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_profiles_role_guard on public.profiles;
create trigger trg_profiles_role_guard
  before update on public.profiles
  for each row execute function public.prevent_role_self_escalation();

-- 8. Auto-provision profile on auth.users signup (strictly safe role mapping)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  requested_role text;
  safe_role text;
  requested_desk text;
  safe_desk text;
begin
  requested_role := lower(coalesce(new.raw_user_meta_data ->> 'requested_role', 'reader'));
  -- Explicitly disallow client-side elevation to contributor, editor, or admin
  if requested_role = 'pending_contributor' then
    safe_role := 'pending_contributor';
  else
    safe_role := 'reader';
  end if;

  requested_desk := lower(coalesce(new.raw_user_meta_data ->> 'desk_interest', 'national'));
  if requested_desk in (
    'national','local','international','politics','economy','history',
    'education','culture','amazigh_identity','women_affairs',
    'religion_thought','society','sports','investigations','cinema'
  ) then
    safe_desk := requested_desk;
  else
    safe_desk := 'national';
  end if;

  insert into public.profiles (
    id,
    email,
    full_name,
    phone,
    desk_interest,
    affiliation,
    role,
    verified_at
  )
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(
      nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''),
      nullif(trim(new.raw_user_meta_data ->> 'name'), ''),
      split_part(coalesce(new.email, 'reader'), '@', 1)
    ),
    nullif(trim(new.raw_user_meta_data ->> 'phone'), ''),
    safe_desk,
    coalesce(trim(new.raw_user_meta_data ->> 'affiliation'), ''),
    safe_role,
    new.email_confirmed_at
  )
  on conflict (id) do update set
    email = excluded.email,
    phone = coalesce(excluded.phone, public.profiles.phone),
    verified_at = coalesce(excluded.verified_at, public.profiles.verified_at);

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 9. Sync email verification timestamp when user confirms OTP
create or replace function public.handle_user_verified()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.email_confirmed_at is not null and old.email_confirmed_at is null then
    update public.profiles
    set verified_at = new.email_confirmed_at
    where id = new.id;
  end if;
  return new;
end;
$$;

drop trigger if exists on_auth_user_verified on auth.users;
create trigger on_auth_user_verified
  after update of email_confirmed_at on auth.users
  for each row execute function public.handle_user_verified();

-- 10. Enable Strict Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.articles enable row level security;
alter table public.bookmarks enable row level security;

-- PROFILES POLICIES
drop policy if exists "profiles_select_own_or_staff" on public.profiles;
create policy "profiles_select_own_or_staff"
  on public.profiles for select
  using (auth.uid() = id or public.is_editorial_staff());

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "profiles_insert_own_safe" on public.profiles;
create policy "profiles_insert_own_safe"
  on public.profiles for insert
  with check (
    auth.uid() = id
    and role in ('reader', 'pending_contributor')
  );

-- ARTICLES POLICIES
drop policy if exists "articles_read_published_or_own_or_staff" on public.articles;
create policy "articles_read_published_or_own_or_staff"
  on public.articles for select
  using (
    status = 'published'
    or auth.uid() = author_id
    or public.is_editorial_staff()
  );

drop policy if exists "articles_insert_authenticated_draft" on public.articles;
create policy "articles_insert_authenticated_draft"
  on public.articles for insert
  with check (
    auth.uid() = author_id
    and (
      status in ('draft', 'under_review')
      or public.is_editorial_staff()
    )
  );

drop policy if exists "articles_update_own_draft_or_staff" on public.articles;
create policy "articles_update_own_draft_or_staff"
  on public.articles for update
  using (
    (auth.uid() = author_id and status in ('draft', 'under_review'))
    or public.is_editorial_staff()
  )
  with check (
    (auth.uid() = author_id and status in ('draft', 'under_review'))
    or public.is_editorial_staff()
  );

drop policy if exists "articles_delete_own_draft_or_admin" on public.articles;
create policy "articles_delete_own_draft_or_admin"
  on public.articles for delete
  using (
    (auth.uid() = author_id and status = 'draft')
    or exists (
      select 1 from public.profiles where id = auth.uid() and role = 'admin'
    )
  );

-- BOOKMARKS POLICIES
drop policy if exists "bookmarks_manage_own" on public.bookmarks;
create policy "bookmarks_manage_own"
  on public.bookmarks for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
