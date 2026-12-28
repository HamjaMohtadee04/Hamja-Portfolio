-- Kind words: database setup.
-- Run once in Supabase > SQL Editor, AFTER creating your own user in
-- Authentication > Users. It is safe to run again.

begin;

create schema if not exists private;
revoke all on schema private from anon, authenticated;

create table if not exists private.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

-- The only existing user becomes the admin. Later sign-ups never do.
do $$
begin
  if not exists (select 1 from private.admins) then
    if (select count(*) from auth.users) <> 1 then
      raise exception 'Expected exactly one user in Authentication > Users, found %. Keep only your own user, then run this again.',
        (select count(*) from auth.users);
    end if;
    insert into private.admins select id from auth.users;
  end if;
end $$;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from private.admins where user_id = (select auth.uid())) $$;
revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null default 'waiting' check (status in ('waiting', 'approved', 'hidden')),
  name text not null check (char_length(btrim(name)) between 1 and 80),
  email text check (char_length(email) between 3 and 254),
  relation text not null check (relation in ('Colleague', 'Manager or team lead', 'Classmate', 'Friend')),
  role text check (char_length(role) <= 80),
  company text check (char_length(company) <= 80),
  message text not null check (char_length(btrim(message)) between 1 and 800),
  -- A small square JPEG, resized in the browser before sending.
  photo text check (char_length(photo) <= 90000 and photo ~ '^data:image/jpeg;base64,[A-Za-z0-9+/]+=*$'),
  consent boolean not null check (consent)
);

-- Email became optional later; this updates a table made before that.
alter table public.testimonials alter column email drop not null;

-- Stops a flood of spam from filling the database.
create or replace function private.limit_testimonials() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if (select count(*) from public.testimonials where created_at > now() - interval '1 hour') >= 20 then
    raise exception 'Too many notes right now. Please try again later.';
  end if;
  return new;
end $$;
drop trigger if exists limit_testimonials on public.testimonials;
create trigger limit_testimonials before insert on public.testimonials
  for each row execute function private.limit_testimonials();

alter table public.testimonials enable row level security;
revoke all on public.testimonials from anon, authenticated;

-- Visitors: send a note, and read approved ones. Never the email address.
grant insert (name, email, relation, role, company, message, photo, consent) on public.testimonials to anon, authenticated;
grant select (id, created_at, status, name, relation, role, company, message, photo) on public.testimonials to anon;
-- Signed in: the policies below limit this to the admin.
grant select, delete on public.testimonials to authenticated;
grant update (status) on public.testimonials to authenticated;

drop policy if exists "send a note" on public.testimonials;
create policy "send a note" on public.testimonials for insert to anon, authenticated with check (status = 'waiting');
drop policy if exists "read approved notes" on public.testimonials;
create policy "read approved notes" on public.testimonials for select to anon using (status = 'approved');
drop policy if exists "admin reads" on public.testimonials;
create policy "admin reads" on public.testimonials for select to authenticated using ((select public.is_admin()));
drop policy if exists "admin updates" on public.testimonials;
create policy "admin updates" on public.testimonials for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
drop policy if exists "admin deletes" on public.testimonials;
create policy "admin deletes" on public.testimonials for delete to authenticated using ((select public.is_admin()));

commit;

notify pgrst, 'reload schema';
