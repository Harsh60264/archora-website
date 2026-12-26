create table if not exists public.archora_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.archora_admins enable row level security;
revoke all on public.archora_admins from anon, authenticated;

create or replace function public.is_archora_admin()
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select exists (
    select 1
    from public.archora_admins
    where user_id = auth.uid()
  );
$$;

revoke all on function public.is_archora_admin() from public;
grant execute on function public.is_archora_admin() to anon, authenticated;

create table if not exists public.journal_articles (
  id text primary key,
  slug text not null unique,
  status text not null check (status in ('draft', 'published')),
  article_data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.journal_articles enable row level security;
grant select on public.journal_articles to anon, authenticated;
grant insert, update, delete on public.journal_articles to authenticated;

drop policy if exists "Published journal articles are public" on public.journal_articles;
create policy "Published journal articles are public"
  on public.journal_articles for select
  to anon, authenticated
  using (status = 'published' or public.is_archora_admin());

drop policy if exists "Admins insert journal articles" on public.journal_articles;
create policy "Admins insert journal articles"
  on public.journal_articles for insert
  to authenticated
  with check (public.is_archora_admin());

drop policy if exists "Admins update journal articles" on public.journal_articles;
create policy "Admins update journal articles"
  on public.journal_articles for update
  to authenticated
  using (public.is_archora_admin())
  with check (public.is_archora_admin());

drop policy if exists "Admins delete journal articles" on public.journal_articles;
create policy "Admins delete journal articles"
  on public.journal_articles for delete
  to authenticated
  using (public.is_archora_admin());

create table if not exists public.consultation_inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null check (char_length(full_name) between 1 and 140),
  phone text not null check (char_length(phone) between 1 and 40),
  email text not null default '' check (char_length(email) = 0 or char_length(email) between 3 and 254),
  city text not null default '',
  facility_type text not null default '',
  bed_scale text not null default '',
  project_stage text not null default '',
  brief text not null default '',
  status text not null default 'New'
    check (status in ('New', 'Reviewed', 'Scheduled', 'Archived'))
);

alter table public.consultation_inquiries enable row level security;
grant insert on public.consultation_inquiries to anon, authenticated;
grant select, update, delete on public.consultation_inquiries to authenticated;

drop policy if exists "Visitors submit new inquiries" on public.consultation_inquiries;
create policy "Visitors submit new inquiries"
  on public.consultation_inquiries for insert
  to anon, authenticated
  with check (status = 'New');

drop policy if exists "Admins read inquiries" on public.consultation_inquiries;
create policy "Admins read inquiries"
  on public.consultation_inquiries for select
  to authenticated
  using (public.is_archora_admin());

drop policy if exists "Admins update inquiries" on public.consultation_inquiries;
create policy "Admins update inquiries"
  on public.consultation_inquiries for update
  to authenticated
  using (public.is_archora_admin())
  with check (public.is_archora_admin());

drop policy if exists "Admins delete inquiries" on public.consultation_inquiries;
create policy "Admins delete inquiries"
  on public.consultation_inquiries for delete
  to authenticated
  using (public.is_archora_admin());

insert into storage.buckets (id, name, public)
values ('journal-covers', 'journal-covers', true)
on conflict (id) do update set public = excluded.public;

drop policy if exists "Journal covers are publicly readable" on storage.objects;
create policy "Journal covers are publicly readable"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'journal-covers');

drop policy if exists "Admins upload journal covers" on storage.objects;
create policy "Admins upload journal covers"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'journal-covers' and public.is_archora_admin());

drop policy if exists "Admins update journal covers" on storage.objects;
create policy "Admins update journal covers"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'journal-covers' and public.is_archora_admin())
  with check (bucket_id = 'journal-covers' and public.is_archora_admin());

drop policy if exists "Admins delete journal covers" on storage.objects;
create policy "Admins delete journal covers"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'journal-covers' and public.is_archora_admin());
