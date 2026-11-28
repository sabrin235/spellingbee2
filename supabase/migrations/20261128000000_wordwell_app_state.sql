create table if not exists public.wordwell_profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role text not null default 'student'
    check (role in ('admin', 'organizer', 'judge', 'student')),
  display_name text not null default '',
  participant_id text,
  created_at timestamptz not null default now()
);

alter table public.wordwell_profiles enable row level security;
revoke all on public.wordwell_profiles from anon, authenticated;
grant select, update on public.wordwell_profiles to authenticated;

create or replace function public.wordwell_current_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role
  from public.wordwell_profiles
  where user_id = auth.uid()
$$;

revoke all on function public.wordwell_current_role() from public;
grant execute on function public.wordwell_current_role() to authenticated;

drop policy if exists "Users read own profile and admins read all" on public.wordwell_profiles;
create policy "Users read own profile and admins read all"
  on public.wordwell_profiles for select
  to authenticated
  using (user_id = auth.uid() or public.wordwell_current_role() = 'admin');

drop policy if exists "Admins manage profiles" on public.wordwell_profiles;
create policy "Admins manage profiles"
  on public.wordwell_profiles for update
  to authenticated
  using (public.wordwell_current_role() = 'admin')
  with check (public.wordwell_current_role() = 'admin');

create or replace function public.wordwell_create_profile()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.wordwell_profiles (user_id, display_name)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''), split_part(new.email, '@', 1))
  )
  on conflict (user_id) do nothing;
  return new;
end;
$$;

drop trigger if exists wordwell_auth_user_created on auth.users;
create trigger wordwell_auth_user_created
  after insert on auth.users
  for each row execute function public.wordwell_create_profile();

create table if not exists public.wordwell_app_state (
  id text primary key check (id = 'workspace'),
  state jsonb not null check (jsonb_typeof(state) = 'object'),
  revision bigint not null default 0 check (revision >= 0),
  updated_at timestamptz not null default now()
);

alter table public.wordwell_app_state enable row level security;
revoke all on public.wordwell_app_state from public, anon, authenticated;

drop policy if exists "Allow public workspace reads" on public.wordwell_app_state;
drop policy if exists "Allow public workspace creation" on public.wordwell_app_state;
drop policy if exists "Allow public workspace updates" on public.wordwell_app_state;
drop policy if exists "Staff read shared workspace" on public.wordwell_app_state;
create policy "Staff read shared workspace"
  on public.wordwell_app_state for select
  to authenticated
  using (public.wordwell_current_role() in ('admin', 'organizer', 'judge'));

drop policy if exists "Staff update shared workspace" on public.wordwell_app_state;

create or replace function public.wordwell_update_workspace(
  p_state jsonb,
  p_expected_revision bigint
)
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  caller_role text := public.wordwell_current_role();
  current_participant_id text;
  other_sessions jsonb;
  new_revision bigint;
begin
  if auth.uid() is null or caller_role not in ('admin', 'organizer', 'judge', 'student') then
    raise exception 'An assigned Wordwell account is required.';
  end if;
  if jsonb_typeof(p_state) <> 'object'
      or jsonb_typeof(p_state -> 'participants') <> 'array'
      or jsonb_typeof(p_state -> 'words') <> 'array'
      or jsonb_typeof(p_state -> 'practiceSessions') <> 'array' then
    raise exception 'The workspace state is invalid.';
  end if;
  select participant_id into current_participant_id
  from public.wordwell_profiles
  where user_id = auth.uid();
  if exists (
    select 1
    from jsonb_array_elements(p_state -> 'practiceSessions') as sessions(value)
    where value ->> 'ownerId' is distinct from auth.uid()::text
      or (
        caller_role = 'student'
        and value ->> 'participantId' is distinct from current_participant_id
      )
  ) then
    raise exception 'Practice history can only be saved for the signed-in user and assigned participant.';
  end if;

  select coalesce(jsonb_agg(value), '[]'::jsonb)
  into other_sessions
  from public.wordwell_app_state workspace,
       jsonb_array_elements(workspace.state -> 'practiceSessions') as sessions(value)
  where workspace.id = 'workspace'
    and value ->> 'ownerId' is distinct from auth.uid()::text;

  if caller_role = 'student' then
    update public.wordwell_app_state as workspace
    set state = jsonb_set(
          workspace.state,
          '{practiceSessions}',
          other_sessions || (p_state -> 'practiceSessions')
        ),
        revision = workspace.revision + 1,
        updated_at = now()
    where workspace.id = 'workspace'
      and workspace.revision = p_expected_revision
    returning workspace.revision into new_revision;

    if new_revision is null then
      raise exception 'The shared workspace changed elsewhere. Refresh before saving.';
    end if;
    return new_revision;
  end if;
  if exists (
    select 1
    from public.wordwell_profiles profile
    where profile.participant_id is not null
      and not exists (
        select 1
        from jsonb_array_elements(p_state -> 'participants') as people(value)
        where value ->> 'id' = profile.participant_id
      )
  ) then
    raise exception 'A participant linked to a student account cannot be removed.';
  end if;

  if caller_role = 'judge' and exists (
    select 1
    from public.wordwell_app_state workspace
    where workspace.id = 'workspace'
      and (
        workspace.state -> 'participants' is distinct from p_state -> 'participants'
        or workspace.state -> 'words' is distinct from p_state -> 'words'
      )
  ) then
    raise exception 'Judges may only update competition data.';
  end if;

  update public.wordwell_app_state as workspace
  set state = jsonb_set(p_state, '{practiceSessions}', other_sessions || (p_state -> 'practiceSessions')),
      revision = workspace.revision + 1,
      updated_at = now()
  where workspace.id = 'workspace'
    and workspace.revision = p_expected_revision
  returning workspace.revision into new_revision;

  if new_revision is null then
    raise exception 'The shared workspace changed elsewhere. Refresh before saving.';
  end if;
  return new_revision;
end;
$$;

revoke all on function public.wordwell_update_workspace(jsonb, bigint) from public, anon;
grant execute on function public.wordwell_update_workspace(jsonb, bigint) to authenticated;

create or replace function public.wordwell_get_workspace()
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  workspace public.wordwell_app_state%rowtype;
  caller_role text := public.wordwell_current_role();
  current_participant_id text;
  safe_state jsonb;
begin
  if auth.uid() is null or caller_role is null then
    raise exception 'An assigned Wordwell account is required.';
  end if;

  select * into workspace
  from public.wordwell_app_state
  where id = 'workspace';

  if not found then
    raise exception 'The Wordwell workspace has not been initialized.';
  end if;

  select participant_id into current_participant_id
  from public.wordwell_profiles
  where user_id = auth.uid();

  safe_state := jsonb_set(
    workspace.state,
    '{participants}',
    case when caller_role = 'student' then coalesce(
      (
        select jsonb_agg(value)
        from jsonb_array_elements(workspace.state -> 'participants') as people(value)
        where value ->> 'id' = current_participant_id
      ),
      '[]'::jsonb
    ) else workspace.state -> 'participants' end
  );
  safe_state := jsonb_set(
    safe_state,
    '{practiceSessions}',
    coalesce(
      (
        select jsonb_agg(value)
        from jsonb_array_elements(workspace.state -> 'practiceSessions') as sessions(value)
        where value ->> 'ownerId' = auth.uid()::text
          and (
            caller_role <> 'student'
            or value ->> 'participantId' = current_participant_id
          )
      ),
      '[]'::jsonb
    )
  );
  if caller_role = 'student' then
    safe_state := jsonb_set(safe_state, '{competition}', 'null'::jsonb);
  end if;

  return jsonb_build_object('state', safe_state, 'revision', workspace.revision);
end;
$$;

revoke all on function public.wordwell_get_workspace() from public, anon;
grant execute on function public.wordwell_get_workspace() to authenticated;

insert into public.wordwell_app_state (id, state, revision)
values (
  'workspace',
  '{
    "participants": [
      {"id":"WW-101","name":"Mina Lopez","grade":"1","color":"coral"},
      {"id":"WW-202","name":"Theo Park","grade":"2","color":"blue"},
      {"id":"WW-303","name":"Zara Shah","grade":"3","color":"purple"},
      {"id":"WW-404","name":"Liam Reed","grade":"4","color":"yellow"},
      {"id":"WW-104","name":"Avery Brooks","grade":"5","color":"coral"},
      {"id":"WW-208","name":"Kai Bennett","grade":"6","color":"blue"},
      {"id":"WW-316","name":"Mila Chen","grade":"7","color":"purple"},
      {"id":"WW-421","name":"Noah Rivera","grade":"8","color":"yellow"},
      {"id":"WW-537","name":"Sofia Patel","grade":"9","color":"green"},
      {"id":"WW-1010","name":"Ethan Cole","grade":"10","color":"coral"},
      {"id":"WW-1111","name":"Ruby Chen","grade":"11","color":"blue"},
      {"id":"WW-1212","name":"Owen Ali","grade":"12","color":"purple"}
    ],
    "words": [
      {"id":"W-1","spelling":"calendar","grade":4,"difficulty":"easy"},
      {"id":"W-2","spelling":"journey","grade":4,"difficulty":"easy"},
      {"id":"W-3","spelling":"whisper","grade":4,"difficulty":"easy"},
      {"id":"W-4","spelling":"favorite","grade":4,"difficulty":"easy"},
      {"id":"W-5","spelling":"mountain","grade":5,"difficulty":"easy"},
      {"id":"W-6","spelling":"library","grade":5,"difficulty":"easy"},
      {"id":"W-7","spelling":"picnic","grade":5,"difficulty":"easy"},
      {"id":"W-8","spelling":"blanket","grade":5,"difficulty":"easy"},
      {"id":"W-9","spelling":"sunshine","grade":5,"difficulty":"easy"},
      {"id":"W-10","spelling":"discover","grade":5,"difficulty":"easy"},
      {"id":"W-11","spelling":"adventure","grade":6,"difficulty":"easy"},
      {"id":"W-12","spelling":"remember","grade":6,"difficulty":"easy"},
      {"id":"W-13","spelling":"neighbor","grade":6,"difficulty":"medium"},
      {"id":"W-14","spelling":"beautiful","grade":6,"difficulty":"medium"},
      {"id":"W-15","spelling":"different","grade":6,"difficulty":"medium"},
      {"id":"W-16","spelling":"curiosity","grade":6,"difficulty":"medium"},
      {"id":"W-17","spelling":"necessary","grade":6,"difficulty":"medium"},
      {"id":"W-18","spelling":"mischievous","grade":7,"difficulty":"medium"},
      {"id":"W-19","spelling":"environment","grade":7,"difficulty":"medium"},
      {"id":"W-20","spelling":"recommend","grade":7,"difficulty":"medium"},
      {"id":"W-21","spelling":"embarrass","grade":7,"difficulty":"medium"},
      {"id":"W-22","spelling":"rhythm","grade":7,"difficulty":"medium"},
      {"id":"W-23","spelling":"temperature","grade":8,"difficulty":"medium"},
      {"id":"W-24","spelling":"independent","grade":8,"difficulty":"medium"},
      {"id":"W-25","spelling":"accommodate","grade":8,"difficulty":"hard"},
      {"id":"W-26","spelling":"conscience","grade":8,"difficulty":"hard"},
      {"id":"W-27","spelling":"privilege","grade":8,"difficulty":"hard"},
      {"id":"W-28","spelling":"perseverance","grade":9,"difficulty":"hard"},
      {"id":"W-29","spelling":"entrepreneur","grade":9,"difficulty":"hard"},
      {"id":"W-30","spelling":"conscientious","grade":9,"difficulty":"hard"},
      {"id":"W-31","spelling":"architecture","grade":9,"difficulty":"hard"},
      {"id":"W-32","spelling":"onomatopoeia","grade":9,"difficulty":"hard"},
      {"id":"W-33","spelling":"miscellaneous","grade":10,"difficulty":"hard"},
      {"id":"W-34","spelling":"pharaoh","grade":10,"difficulty":"hard"},
      {"id":"W-35","spelling":"idiosyncrasy","grade":11,"difficulty":"hard"},
      {"id":"W-36","spelling":"silhouette","grade":11,"difficulty":"hard"}
    ],
    "practiceSessions": [],
    "competition": null
  }'::jsonb,
  0
)
on conflict (id) do nothing;
