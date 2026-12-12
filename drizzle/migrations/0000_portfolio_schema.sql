-- Roles
create type public.app_role as enum ('admin', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

create policy "Users can read their own roles"
on public.user_roles for select to authenticated
using (user_id = auth.uid());

-- Owner email becomes admin on signup
create or replace function public.grant_owner_admin()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if lower(new.email) = 'haseebsafdardev@gmail.com' then
    insert into public.user_roles (user_id, role) values (new.id, 'admin')
    on conflict do nothing;
  end if;
  return new;
end;
$$;

create trigger on_auth_user_created_grant_owner
after insert on auth.users
for each row execute function public.grant_owner_admin();

-- Portfolio content (single row JSON document)
create table public.portfolio_content (
  id int primary key default 1,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint single_row check (id = 1)
);
grant select on public.portfolio_content to anon, authenticated;
grant insert, update on public.portfolio_content to authenticated;
grant all on public.portfolio_content to service_role;
alter table public.portfolio_content enable row level security;

create policy "Anyone can read portfolio"
on public.portfolio_content for select to anon, authenticated using (true);
create policy "Admins can insert portfolio"
on public.portfolio_content for insert to authenticated
with check (public.has_role(auth.uid(), 'admin'));
create policy "Admins can update portfolio"
on public.portfolio_content for update to authenticated
using (public.has_role(auth.uid(), 'admin'))
with check (public.has_role(auth.uid(), 'admin'));

insert into public.portfolio_content (id, data) values (1, '{}'::jsonb);

-- Contact messages
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100),
  email text not null check (char_length(email) between 3 and 255),
  subject text check (subject is null or char_length(subject) <= 150),
  message text not null check (char_length(message) between 1 and 2000),
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);
grant insert on public.contact_messages to anon, authenticated;
grant select, update, delete on public.contact_messages to authenticated;
grant all on public.contact_messages to service_role;
alter table public.contact_messages enable row level security;

create policy "Anyone can send a message"
on public.contact_messages for insert to anon, authenticated
with check (is_read = false);
create policy "Admins can read messages"
on public.contact_messages for select to authenticated
using (public.has_role(auth.uid(), 'admin'));
create policy "Admins can update messages"
on public.contact_messages for update to authenticated
using (public.has_role(auth.uid(), 'admin'));
create policy "Admins can delete messages"
on public.contact_messages for delete to authenticated
using (public.has_role(auth.uid(), 'admin'));