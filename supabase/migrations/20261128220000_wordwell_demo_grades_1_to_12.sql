with demo_participants as (
  select *
  from jsonb_to_recordset(
    '[
      {"id":"WW-101","name":"Mina Lopez","grade":"1","color":"coral"},
      {"id":"WW-202","name":"Theo Park","grade":"2","color":"blue"},
      {"id":"WW-303","name":"Zara Shah","grade":"3","color":"purple"},
      {"id":"WW-404","name":"Liam Reed","grade":"4","color":"yellow"},
      {"id":"WW-1010","name":"Ethan Cole","grade":"10","color":"coral"},
      {"id":"WW-1111","name":"Ruby Chen","grade":"11","color":"blue"},
      {"id":"WW-1212","name":"Owen Ali","grade":"12","color":"purple"}
    ]'::jsonb
  ) as participants(id text, name text, grade text, color text)
),
workspace_candidates as (
  select workspace.id,
         workspace.state,
         coalesce(
           (
             select jsonb_agg(to_jsonb(demo_participants) order by demo_participants.grade::integer)
             from demo_participants
             where not exists (
               select 1
               from jsonb_array_elements(workspace.state -> 'participants') as current_participant(value)
               where current_participant.value ->> 'id' = demo_participants.id
             )
           ),
           '[]'::jsonb
         ) as participants_to_add
  from public.wordwell_app_state as workspace
  where workspace.id = 'workspace'
    and jsonb_typeof(workspace.state -> 'participants') = 'array'
)
update public.wordwell_app_state as workspace
set state = jsonb_set(
      workspace.state,
      '{participants}',
      (workspace.state -> 'participants') || candidates.participants_to_add,
      true
    ),
    revision = workspace.revision + 1,
    updated_at = now()
from workspace_candidates as candidates
where workspace.id = candidates.id
  and jsonb_array_length(candidates.participants_to_add) > 0;
