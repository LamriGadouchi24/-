-- =====================================================================
-- Madar Press («مدار برس») — Production Supabase Schema & RLS Policies
-- Pipeline: Google AI Studio -> GitHub (main) -> Vercel -> Supabase
-- Idempotent migration: safe to run on fresh OR existing databases.
-- =====================================================================

-- 1. Required extensions
create extension if not exists "pgcrypto";

-- 2. Base User Profiles Table (linked strictly 1:1 to auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text not null default '',
  phone text,
  desk_interest text not null default 'national',
  affiliation text not null default '',
  role text not null default 'reader',
  verified_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- Idempotent 2027 Profile Identity & Account Management Columns
alter table public.profiles add column if not exists first_name text;
alter table public.profiles add column if not exists middle_name text;
alter table public.profiles add column if not exists last_name text;
alter table public.profiles add column if not exists display_name text;
alter table public.profiles add column if not exists username text;
alter table public.profiles add column if not exists username_updated_at timestamptz;
alter table public.profiles add column if not exists bio text not null default '';
alter table public.profiles add column if not exists wilaya text not null default '';
alter table public.profiles add column if not exists avatar_url text;
alter table public.profiles add column if not exists preferred_language text not null default 'ar';
alter table public.profiles add column if not exists profile_visibility text not null default 'public';
alter table public.profiles add column if not exists preferences jsonb not null default '{}'::jsonb;
alter table public.profiles add column if not exists account_status text not null default 'active';
alter table public.profiles add column if not exists deactivated_at timestamptz;

-- Ensure account_status check constraint exists safely
do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'profiles_account_status_check'
  ) then
    alter table public.profiles
      add constraint profiles_account_status_check
      check (account_status in ('active', 'deactivated', 'deletion_requested'));
  end if;
  if not exists (
    select 1 from pg_constraint where conname = 'profiles_profile_visibility_check'
  ) then
    alter table public.profiles
      add constraint profiles_profile_visibility_check
      check (profile_visibility in ('public', 'private'));
  end if;
  if not exists (
    select 1 from pg_constraint where conname = 'profiles_role_check'
  ) then
    alter table public.profiles
      add constraint profiles_role_check
      check (role in ('reader', 'pending_contributor', 'contributor', 'editor', 'admin'));
  end if;
end $$;

-- Case-insensitive unique username index (allows NULL for legacy rows until chosen)
create unique index if not exists idx_profiles_username_lower_unique
  on public.profiles (lower(username))
  where username is not null and btrim(username) <> '';

create index if not exists idx_profiles_role on public.profiles (role);
create index if not exists idx_profiles_desk on public.profiles (desk_interest);
create index if not exists idx_profiles_phone on public.profiles (phone) where phone is not null;

-- 3. Articles Table (CMS, Contributor Submissions, Cinema & Investigations)
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  author_id uuid references auth.users (id) on delete set null,
  title text not null,
  slug text unique,
  excerpt text not null default '',
  body text not null default '',
  section text not null default 'national',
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

-- 5. Helper: checks if caller is editor/admin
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

-- 6. Public Username Availability Check (safe: exposes NO emails, phones, or PII)
create or replace function public.is_username_available(candidate text)
returns boolean
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  cleaned text;
  reserved text[] := array[
    'admin', 'administrator', 'madar', 'madarpress', 'support',
    'root', 'moderator', 'mod', 'aps', 'system', 'official',
    'editor', 'staff', 'newsroom', 'help', 'security', 'api', 'auth'
  ];
begin
  cleaned := lower(trim(regexp_replace(coalesce(candidate, ''), '^@', '')));
  -- Format validation: 3..24 chars, a-z 0-9 . _, no leading/trailing . or _, no consecutive ..
  if char_length(cleaned) < 3 or char_length(cleaned) > 24 then
    return false;
  end if;
  if cleaned !~ '^[a-z0-9](?:[a-z0-9_]|[.](?!\.)){1,22}[a-z0-9]$' then
    return false;
  end if;
  if cleaned = any(reserved) then
    return false;
  end if;

  return not exists (
    select 1
    from public.profiles
    where lower(username) = cleaned
      and (auth.uid() is null or id <> auth.uid())
  );
end;
$$;

grant execute on function public.is_username_available(text) to anon, authenticated;

-- 7. Login Identifier Lookup (resolves @username or +213 phone -> email for password sign-in)
-- Note: Pair with Turnstile / reCAPTCHA and Supabase Auth rate limits in production.
create or replace function public.lookup_login_email(p_identifier text)
returns text
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  cleaned text;
  resolved_email text;
begin
  cleaned := lower(trim(coalesce(p_identifier, '')));
  if cleaned = '' then
    return null;
  end if;

  if cleaned like '%@%.%' then
    return cleaned;
  end if;

  -- Strip leading @ for username lookup
  cleaned := regexp_replace(cleaned, '^@', '');
  select email into resolved_email
  from public.profiles
  where lower(username) = cleaned
     or (phone is not null and regexp_replace(phone, '\s+', '', 'g') = regexp_replace(cleaned, '\s+', '', 'g'))
  limit 1;

  return resolved_email;
end;
$$;

grant execute on function public.lookup_login_email(text) to anon, authenticated;

-- 8. Deactivate / Reactivate / Delete Account RPCs
create or replace function public.deactivate_own_account()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is null then
    raise exception 'Authentication required.';
  end if;

  update public.profiles
  set account_status = 'deactivated',
      deactivated_at = timezone('utc', now()),
      updated_at = timezone('utc', now())
  where id = auth.uid();

  return jsonb_build_object('ok', true, 'status', 'deactivated');
end;
$$;

grant execute on function public.deactivate_own_account() to authenticated;

create or replace function public.reactivate_own_account()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is null then
    raise exception 'Authentication required.';
  end if;

  update public.profiles
  set account_status = 'active',
      deactivated_at = null,
      updated_at = timezone('utc', now())
  where id = auth.uid()
    and account_status = 'deactivated';

  return jsonb_build_object('ok', true, 'status', 'active');
end;
$$;

grant execute on function public.reactivate_own_account() to authenticated;

create or replace function public.delete_user_account()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  target_id uuid := auth.uid();
begin
  if target_id is null then
    raise exception 'Authentication required.';
  end if;

  -- Clean user bookmarks & profile records owned by caller
  delete from public.bookmarks where user_id = target_id;
  update public.articles set author_id = null where author_id = target_id;
  delete from public.profiles where id = target_id;

  -- Remove auth.users row (succeeds when function owner has permission on auth schema)
  begin
    delete from auth.users where id = target_id;
    return jsonb_build_object('ok', true, 'deleted', true, 'status', 'deleted');
  exception when others then
    -- If direct auth.users deletion is restricted by role permissions, keep honest status
    return jsonb_build_object(
      'ok', true,
      'deleted', false,
      'status', 'deletion_requested',
      'detail', 'Profile data removed; final auth record purge requires a service-role Edge Function.'
    );
  end;
end;
$$;

grant execute on function public.delete_user_account() to authenticated;

-- 9. Updated timestamp trigger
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

-- 10. Security trigger: NEVER allow client-side self-elevation of role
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

-- 11. Auto-provision profile on auth.users signup (strictly safe role mapping)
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
  v_first text;
  v_middle text;
  v_last text;
  v_display text;
  v_username text;
begin
  requested_role := lower(coalesce(new.raw_user_meta_data ->> 'requested_role', 'reader'));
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

  v_first := nullif(trim(coalesce(new.raw_user_meta_data ->> 'first_name', '')), '');
  v_middle := nullif(trim(coalesce(new.raw_user_meta_data ->> 'middle_name', '')), '');
  v_last := nullif(trim(coalesce(new.raw_user_meta_data ->> 'last_name', '')), '');
  v_display := coalesce(
    nullif(trim(coalesce(new.raw_user_meta_data ->> 'display_name', '')), ''),
    nullif(trim(coalesce(new.raw_user_meta_data ->> 'full_name', '')), ''),
    nullif(trim(concat_ws(' ', v_first, v_middle, v_last)), ''),
    nullif(trim(coalesce(new.raw_user_meta_data ->> 'name', '')), ''),
    split_part(coalesce(new.email, 'reader'), '@', 1)
  );
  v_username := nullif(lower(trim(regexp_replace(coalesce(new.raw_user_meta_data ->> 'username', ''), '^@', ''))), '');

  if v_username is not null and not public.is_username_available(v_username) then
    v_username := null;
  end if;

  insert into public.profiles (
    id,
    email,
    first_name,
    middle_name,
    last_name,
    display_name,
    full_name,
    username,
    phone,
    desk_interest,
    affiliation,
    role,
    account_status,
    verified_at
  )
  values (
    new.id,
    coalesce(new.email, ''),
    v_first,
    v_middle,
    v_last,
    v_display,
    v_display,
    v_username,
    nullif(trim(coalesce(new.raw_user_meta_data ->> 'phone', '')), ''),
    safe_desk,
    coalesce(trim(coalesce(new.raw_user_meta_data ->> 'affiliation', '')), ''),
    safe_role,
    'active',
    new.email_confirmed_at
  )
  on conflict (id) do update set
    email = excluded.email,
    first_name = coalesce(excluded.first_name, public.profiles.first_name),
    middle_name = coalesce(excluded.middle_name, public.profiles.middle_name),
    last_name = coalesce(excluded.last_name, public.profiles.last_name),
    display_name = coalesce(excluded.display_name, public.profiles.display_name),
    full_name = coalesce(excluded.full_name, public.profiles.full_name),
    username = coalesce(public.profiles.username, excluded.username),
    phone = coalesce(excluded.phone, public.profiles.phone),
    verified_at = coalesce(excluded.verified_at, public.profiles.verified_at);

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 12. Sync email verification timestamp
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

-- 13. Strict Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.articles enable row level security;
alter table public.bookmarks enable row level security;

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

drop policy if exists "bookmarks_manage_own" on public.bookmarks;
create policy "bookmarks_manage_own"
  on public.bookmarks for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 14. Optional Supabase Storage Bucket for User Avatars
-- Run once if Storage is enabled in your Supabase project:
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

drop policy if exists "avatars_public_read" on storage.objects;
create policy "avatars_public_read"
  on storage.objects for select
  using (bucket_id = 'avatars');

drop policy if exists "avatars_owner_upload" on storage.objects;
create policy "avatars_owner_upload"
  on storage.objects for insert
  with check (
    bucket_id = 'avatars'
    and auth.uid() is not null
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "avatars_owner_update" on storage.objects;
create policy "avatars_owner_update"
  on storage.objects for update
  using (
    bucket_id = 'avatars'
    and auth.uid() is not null
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "avatars_owner_delete" on storage.objects;
create policy "avatars_owner_delete"
  on storage.objects for delete
  using (
    bucket_id = 'avatars'
    and auth.uid() is not null
    and (storage.foldername(name))[1] = auth.uid()::text
  );
