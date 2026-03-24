create extension if not exists "pgcrypto";

create type user_role as enum ('admin', 'technician', 'attendant');
create type service_order_status as enum ('aberta', 'em_andamento', 'aguardando_peca', 'aprovada', 'concluida', 'cancelada');
create type warranty_status as enum ('ativa', 'vencida', 'sem_garantia');

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  phone text,
  role user_role not null default 'technician',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  address text not null,
  neighborhood text not null,
  city text not null,
  zip_code text not null,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.service_orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null,
  opened_at timestamptz not null default now(),
  client_id uuid not null references public.clients(id),
  technician_id uuid not null references public.users(id),
  product text not null,
  brand text not null,
  model text not null,
  voltage text not null,
  serial_number text,
  reported_issue text not null,
  technical_diagnosis text not null,
  executed_service text not null,
  replaced_parts_text text not null,
  technician_name text not null,
  status service_order_status not null default 'aberta',
  travel_fee numeric(10,2) not null default 0,
  service_fee numeric(10,2) not null default 0,
  discount numeric(10,2) not null default 0,
  total_amount numeric(10,2) not null default 0,
  payment_method text not null default 'Não informado',
  concluded_at timestamptz,
  warranty_days integer not null default 0,
  warranty_start date,
  warranty_end date,
  warranty_status warranty_status not null default 'sem_garantia',
  internal_notes text,
  customer_signature_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.service_order_history (
  id uuid primary key default gen_random_uuid(),
  service_order_id uuid not null references public.service_orders(id) on delete cascade,
  changed_by uuid references public.users(id),
  action text not null,
  old_data jsonb,
  new_data jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.service_order_attachments (
  id uuid primary key default gen_random_uuid(),
  service_order_id uuid not null references public.service_orders(id) on delete cascade,
  file_url text not null,
  file_name text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.service_order_parts (
  id uuid primary key default gen_random_uuid(),
  service_order_id uuid not null references public.service_orders(id) on delete cascade,
  part_name text not null,
  quantity integer not null default 1,
  unit_price numeric(10,2) not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  service_order_id uuid not null references public.service_orders(id) on delete cascade,
  amount numeric(10,2) not null,
  payment_method text not null,
  paid_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create sequence if not exists service_order_number_seq start 1;

create or replace function public.generate_order_number()
returns text
language plpgsql
as $$
declare
  next_number integer;
begin
  next_number := nextval('service_order_number_seq');
  return 'OS-' || extract(year from now())::text || '-' || lpad(next_number::text, 6, '0');
end;
$$;

create or replace function public.handle_service_order_defaults()
returns trigger
language plpgsql
as $$
begin
  if new.order_number is null or new.order_number = '' then
    new.order_number := public.generate_order_number();
  end if;

  if new.opened_at is null then
    new.opened_at := now();
  end if;

  new.total_amount := coalesce(new.travel_fee, 0) + coalesce(new.service_fee, 0) - coalesce(new.discount, 0);

  if coalesce(new.warranty_days, 0) > 0 then
    new.warranty_start := coalesce(new.warranty_start, current_date);
    new.warranty_end := new.warranty_start + new.warranty_days;
    new.warranty_status := case
      when new.warranty_end >= current_date then 'ativa'
      else 'vencida'
    end;
  else
    new.warranty_start := null;
    new.warranty_end := null;
    new.warranty_status := 'sem_garantia';
  end if;

  if new.status = 'concluida' and new.concluded_at is null then
    new.concluded_at := now();
  end if;

  new.updated_at := now();
  return new;
end;
$$;

create or replace function public.log_service_order_history()
returns trigger
language plpgsql
as $$
begin
  insert into public.service_order_history (service_order_id, changed_by, action, old_data, new_data)
  values (
    coalesce(new.id, old.id),
    auth.uid(),
    tg_op,
    to_jsonb(old),
    to_jsonb(new)
  );
  return coalesce(new, old);
end;
$$;

drop trigger if exists trg_service_order_defaults on public.service_orders;
create trigger trg_service_order_defaults
before insert or update on public.service_orders
for each row execute function public.handle_service_order_defaults();

drop trigger if exists trg_service_order_history on public.service_orders;
create trigger trg_service_order_history
after insert or update or delete on public.service_orders
for each row execute function public.log_service_order_history();

alter table public.users enable row level security;
alter table public.clients enable row level security;
alter table public.service_orders enable row level security;
alter table public.service_order_history enable row level security;
alter table public.service_order_attachments enable row level security;
alter table public.service_order_parts enable row level security;
alter table public.payments enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select exists (
    select 1 from public.users
    where id = auth.uid()
      and role = 'admin'
  );
$$;

create policy "users can read own profile or admin all"
on public.users
for select
using (id = auth.uid() or public.is_admin());

create policy "admin manages users"
on public.users
for all
using (public.is_admin())
with check (public.is_admin());

create policy "admin and attendant manage clients"
on public.clients
for all
using (
  public.is_admin() or exists (
    select 1 from public.users u
    where u.id = auth.uid() and u.role = 'attendant'
  )
)
with check (
  public.is_admin() or exists (
    select 1 from public.users u
    where u.id = auth.uid() and u.role = 'attendant'
  )
);

create policy "technician can read clients"
on public.clients
for select
using (auth.uid() is not null);

create policy "admin full access orders"
on public.service_orders
for all
using (public.is_admin())
with check (public.is_admin());

create policy "technician own orders"
on public.service_orders
for all
using (
  technician_id = auth.uid() or exists (
    select 1 from public.users u where u.id = auth.uid() and u.role = 'attendant'
  )
)
with check (
  technician_id = auth.uid() or exists (
    select 1 from public.users u where u.id = auth.uid() and u.role = 'attendant'
  )
);

create policy "read history by related order"
on public.service_order_history
for select
using (
  public.is_admin()
  or exists (
    select 1 from public.service_orders so
    where so.id = service_order_id
      and so.technician_id = auth.uid()
  )
);
