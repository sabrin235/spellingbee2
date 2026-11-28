create or replace function public.wordwell_admin_list_users()
returns table (
  user_id uuid,
  email text,
  display_name text,
  role text,
  participant_id text,
  created_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or public.wordwell_current_role() is distinct from 'admin' then
    raise exception 'Admin access required.' using errcode = '42501';
  end if;

  return query
  select profile.user_id,
         coalesce(auth_user.email, '')::text,
         profile.display_name,
         profile.role,
         profile.participant_id,
         profile.created_at
  from public.wordwell_profiles as profile
  join auth.users as auth_user on auth_user.id = profile.user_id
  order by lower(coalesce(auth_user.email, '')), profile.created_at;
end;
$$;

revoke all on function public.wordwell_admin_list_users() from public, anon, authenticated;
grant execute on function public.wordwell_admin_list_users() to authenticated;

create or replace function public.wordwell_admin_set_user_role(p_user_id uuid, p_role text)
returns table (user_id uuid, role text)
language plpgsql
security definer
set search_path = ''
as $$
declare
  previous_role text;
  updated_user_id uuid;
  updated_role text;
  admin_count integer;
begin
  if auth.uid() is null or public.wordwell_current_role() is distinct from 'admin' then
    raise exception 'Admin access required.' using errcode = '42501';
  end if;

  if p_user_id is null then
    raise exception 'A target user is required.' using errcode = '22004';
  end if;

  if p_role is null or p_role not in ('admin', 'organizer', 'judge', 'student') then
    raise exception 'Choose a valid Wordwell role.' using errcode = '22023';
  end if;

  select profile.role
  into previous_role
  from public.wordwell_profiles as profile
  where profile.user_id = p_user_id
  for update;

  if not found then
    raise exception 'The user profile was not found.' using errcode = 'P0002';
  end if;

  if p_user_id = auth.uid() and p_role <> 'admin' then
    raise exception 'You cannot remove your own admin role.' using errcode = '42501';
  end if;

  if previous_role = 'admin' and p_role <> 'admin' then
    perform pg_advisory_xact_lock(4317281, 20261128);
    select count(*)
    into admin_count
    from public.wordwell_profiles
    where wordwell_profiles.role = 'admin';

    if admin_count <= 1 then
      raise exception 'The last admin role cannot be removed.' using errcode = '42501';
    end if;
  end if;

  update public.wordwell_profiles as profile
  set role = p_role
  where profile.user_id = p_user_id
  returning profile.user_id, profile.role into updated_user_id, updated_role;

  return query select updated_user_id, updated_role;
end;
$$;

revoke all on function public.wordwell_admin_set_user_role(uuid, text) from public, anon, authenticated;
grant execute on function public.wordwell_admin_set_user_role(uuid, text) to authenticated;
