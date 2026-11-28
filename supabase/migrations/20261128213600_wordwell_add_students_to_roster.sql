drop function if exists public.wordwell_staff_list_signed_in_students();

create function public.wordwell_staff_list_signed_in_students()
returns table (
  user_id uuid,
  display_name text,
  participant_id text
)
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  caller_role text := public.wordwell_current_role();
begin
  if auth.uid() is null
      or caller_role is null
      or caller_role not in ('admin', 'organizer', 'judge') then
    raise exception 'Staff access required.' using errcode = '42501';
  end if;

  return query
  select profile.user_id,
         profile.display_name,
         profile.participant_id
  from public.wordwell_profiles as profile
  join auth.users as auth_user on auth_user.id = profile.user_id
  where profile.role = 'student'
    and auth_user.last_sign_in_at is not null
  order by lower(profile.display_name), profile.created_at;
end;
$$;

revoke all on function public.wordwell_staff_list_signed_in_students() from public, anon, authenticated;
grant execute on function public.wordwell_staff_list_signed_in_students() to authenticated;

create or replace function public.wordwell_staff_add_student_to_roster(p_user_id uuid, p_grade integer)
returns table (
  participant_id text,
  revision bigint
)
language plpgsql
security definer
set search_path = ''
as $$
declare
  caller_role text := public.wordwell_current_role();
  student_role text;
  student_name text;
  linked_participant_id text;
  last_sign_in timestamptz;
  workspace_state jsonb;
  new_participant_id text;
  new_color text;
  new_revision bigint;
begin
  if auth.uid() is null
      or caller_role is null
      or caller_role not in ('admin', 'organizer') then
    raise exception 'Admin or organizer access required.' using errcode = '42501';
  end if;

  if p_user_id is null then
    raise exception 'A student account is required.' using errcode = '22004';
  end if;

  if p_grade is null or p_grade < 1 or p_grade > 12 then
    raise exception 'Choose a grade from 1 to 12.' using errcode = '22023';
  end if;

  select profile.role,
         profile.display_name,
         profile.participant_id,
         auth_user.last_sign_in_at
  into student_role, student_name, linked_participant_id, last_sign_in
  from public.wordwell_profiles as profile
  join auth.users as auth_user on auth_user.id = profile.user_id
  where profile.user_id = p_user_id
  for update of profile;

  if not found then
    raise exception 'The student account was not found.' using errcode = 'P0002';
  end if;

  if student_role <> 'student' or last_sign_in is null then
    raise exception 'Only signed-in student accounts can be added to the roster.' using errcode = '22023';
  end if;

  if linked_participant_id is not null then
    raise exception 'This student is already linked to a roster participant.' using errcode = '23505';
  end if;

  select workspace.state
  into workspace_state
  from public.wordwell_app_state as workspace
  where workspace.id = 'workspace'
  for update;

  if not found then
    raise exception 'The Wordwell workspace has not been initialized.';
  end if;

  if jsonb_typeof(workspace_state -> 'participants') is distinct from 'array' then
    raise exception 'The participant roster is invalid.';
  end if;

  loop
    new_participant_id := 'WW-' || upper(substr(replace(pg_catalog.gen_random_uuid()::text, '-', ''), 1, 10));
    exit when not exists (
      select 1
      from jsonb_array_elements(workspace_state -> 'participants') as person(value)
      where person.value ->> 'id' = new_participant_id
    );
  end loop;

  new_color := case jsonb_array_length(workspace_state -> 'participants') % 5
    when 0 then 'coral'
    when 1 then 'blue'
    when 2 then 'purple'
    when 3 then 'yellow'
    else 'green'
  end;

  update public.wordwell_app_state as workspace
  set state = jsonb_set(
        workspace.state,
        '{participants}',
        (workspace.state -> 'participants') || jsonb_build_array(jsonb_build_object(
          'id', new_participant_id,
          'name', coalesce(nullif(btrim(student_name), ''), 'Student'),
          'grade', p_grade::text,
          'color', new_color
        )),
        true
      ),
      revision = workspace.revision + 1,
      updated_at = now()
  where workspace.id = 'workspace'
  returning workspace.revision into new_revision;

  if not found then
    raise exception 'The Wordwell workspace was not updated.';
  end if;

  update public.wordwell_profiles as profile
  set participant_id = new_participant_id
  where profile.user_id = p_user_id
    and profile.role = 'student'
    and profile.participant_id is null;

  if not found then
    raise exception 'The student account changed before it could be linked.' using errcode = '40001';
  end if;

  return query select new_participant_id, new_revision;
end;
$$;

revoke all on function public.wordwell_staff_add_student_to_roster(uuid, integer) from public, anon, authenticated;
grant execute on function public.wordwell_staff_add_student_to_roster(uuid, integer) to authenticated;
