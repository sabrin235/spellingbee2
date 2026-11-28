create or replace function public.wordwell_staff_list_signed_in_students()
returns table (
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
  select profile.display_name,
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
