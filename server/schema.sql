-- Run once in Supabase SQL Editor. Backend uses service role only.
create table if not exists public.reports (
 id uuid primary key, created_at timestamptz not null default now(), report jsonb not null
);
create table if not exists public.leads (
 id uuid primary key, report_id uuid not null references public.reports(id),
 email text not null, company text, role text, spend_band text,
 interest text not null check (interest in ('report','call','alerts')),
 consent boolean not null check(consent), created_at timestamptz not null default now()
);
create table if not exists public.intake_budget (
 day date primary key, calls integer not null check(calls between 0 and 80)
);
alter table public.reports enable row level security;
alter table public.leads enable row level security;
alter table public.intake_budget enable row level security;
revoke all on public.reports,public.leads,public.intake_budget from anon,authenticated;
grant select,insert on public.reports,public.leads to service_role;
grant select,insert,update on public.intake_budget to service_role;
create or replace function public.reserve_intake() returns boolean
language plpgsql security definer set search_path = public as $$
declare accepted integer;
begin
 insert into public.intake_budget(day,calls) values ((now() at time zone 'utc')::date,1)
 on conflict (day) do update set calls=intake_budget.calls+1 where intake_budget.calls<80
 returning calls into accepted;
 return accepted is not null;
end;
$$;
revoke all on function public.reserve_intake() from public, anon, authenticated;
grant execute on function public.reserve_intake() to service_role;
