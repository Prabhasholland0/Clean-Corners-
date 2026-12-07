create table public.cc_pricing (
 id text primary key check (id = 'main'),
 data jsonb not null
);
create table public.cc_enquiries (
 id text primary key,
 request_id uuid unique not null,
 created_at timestamptz not null default now(),
 data jsonb not null
);
create index cc_enquiries_created_at_idx on public.cc_enquiries(created_at desc, id desc);
alter table public.cc_pricing enable row level security;
alter table public.cc_enquiries enable row level security;
revoke all on public.cc_pricing, public.cc_enquiries from anon, authenticated;
grant select, insert, update on public.cc_pricing, public.cc_enquiries to service_role;
create function public.cc_update_enquiry(record_id text, patch jsonb) returns jsonb
language plpgsql security invoker set search_path = '' as $$
declare updated jsonb;
begin
 update public.cc_enquiries set data = data || patch where id = record_id returning data into updated;
 return updated;
end;
$$;
revoke all on function public.cc_update_enquiry(text,jsonb) from public, anon, authenticated;
grant execute on function public.cc_update_enquiry(text,jsonb) to service_role;
