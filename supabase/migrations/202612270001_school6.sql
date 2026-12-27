-- Apply once on a staging clone first. No existing policies are changed.
create table public.family6 (
 guardian uuid references auth.users on delete cascade,
 student uuid references auth.users on delete cascade,
 primary key(guardian,student), check(guardian<>student)
);
create table public.ai_access6 (
 account uuid primary key references auth.users on delete cascade,
 enabled boolean not null default false
);
create table public.ai_usage6 (
 account uuid references auth.users on delete cascade,
 day date not null, calls integer not null, primary key(account,day)
);
alter table public.family6 enable row level security;
alter table public.ai_access6 enable row level security;
alter table public.ai_usage6 enable row level security;
revoke all on public.family6, public.ai_access6,public.ai_usage6 from anon,authenticated,public;
grant select on public.family6 to authenticated;
create policy family_self on public.family6 for select to authenticated using (guardian=auth.uid());

create function public.reserve_ai6(account_id uuid, class_number integer, teaching boolean)
returns boolean language plpgsql security definer set search_path='' as $$
begin
 if not exists(select from public.ai_access6 where account=account_id and enabled)
 or not exists(select from public.class_members m where m.user_id=account_id
 and m.member_role::text=case when teaching then 'teacher' else 'student' end
 and m.class_code::text ~ ('^'||class_number::text||'([^0-9]|$)')) then return false; end if;
 insert into public.ai_usage6 as u values(account_id,current_date,1)
 on conflict(account,day) do update set calls=u.calls+1 where u.calls<20;
 return found;
end $$;
revoke all on function public.reserve_ai6(uuid,integer,boolean) from public,anon,authenticated;
grant execute on function public.reserve_ai6(uuid,integer,boolean) to service_role;

create table public.practice6 (
 id uuid primary key default gen_random_uuid(),
 student uuid not null default auth.uid() references auth.users on delete cascade,
 classroom text not null, skill text not null check(skill in ('+','-','*')),
 a integer not null check(a between 0 and 1000),
 b integer not null check(b between 0 and 1000),
 answer integer not null check(answer between -1000000 and 1000000),
 correct boolean generated always as (answer=case skill when '+' then a+b when '-' then a-b else a*b end) stored,
 created_at timestamptz not null default now()
);
create index practice6_recent on public.practice6(student,created_at desc);
alter table public.practice6 enable row level security;
revoke all on public.practice6 from public,anon,authenticated;
grant select,insert(classroom,skill,a,b,answer) on public.practice6 to authenticated;
create policy practice_owner on public.practice6 for insert to authenticated with check (
 student=auth.uid() and exists(select from public.class_members m where m.user_id=auth.uid()
 and m.class_code=classroom and m.member_role='student'));
create policy read_practice on public.practice6 for select to authenticated using (
 student=auth.uid() or exists(select from public.family6 f where f.guardian=auth.uid() and f.student=practice6.student)
 or exists(select from public.class_members m where m.user_id=auth.uid() and m.member_role='teacher' and m.class_code=classroom));
