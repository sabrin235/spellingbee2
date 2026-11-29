with bilingual_words as (
  select *
  from jsonb_to_recordset(
    '[
      {"id":"EN-G1-easy","spelling":"sun","grade":1,"difficulty":"easy","language":"en"},
      {"id":"EN-G1-medium","spelling":"kitten","grade":1,"difficulty":"medium","language":"en"},
      {"id":"EN-G1-hard","spelling":"because","grade":1,"difficulty":"hard","language":"en"},
      {"id":"EN-G2-easy","spelling":"jump","grade":2,"difficulty":"easy","language":"en"},
      {"id":"EN-G2-medium","spelling":"pocket","grade":2,"difficulty":"medium","language":"en"},
      {"id":"EN-G2-hard","spelling":"careful","grade":2,"difficulty":"hard","language":"en"},
      {"id":"EN-G3-easy","spelling":"cloud","grade":3,"difficulty":"easy","language":"en"},
      {"id":"EN-G3-medium","spelling":"story","grade":3,"difficulty":"medium","language":"en"},
      {"id":"EN-G3-hard","spelling":"surprise","grade":3,"difficulty":"hard","language":"en"},
      {"id":"EN-G4-easy","spelling":"pencil","grade":4,"difficulty":"easy","language":"en"},
      {"id":"EN-G4-medium","spelling":"garden","grade":4,"difficulty":"medium","language":"en"},
      {"id":"EN-G4-hard","spelling":"knowledge","grade":4,"difficulty":"hard","language":"en"},
      {"id":"EN-G5-easy","spelling":"family","grade":5,"difficulty":"easy","language":"en"},
      {"id":"EN-G5-medium","spelling":"thoughtful","grade":5,"difficulty":"medium","language":"en"},
      {"id":"EN-G5-hard","spelling":"excellent","grade":5,"difficulty":"hard","language":"en"},
      {"id":"EN-G6-easy","spelling":"welcome","grade":6,"difficulty":"easy","language":"en"},
      {"id":"EN-G6-medium","spelling":"peaceful","grade":6,"difficulty":"medium","language":"en"},
      {"id":"EN-G6-hard","spelling":"government","grade":6,"difficulty":"hard","language":"en"},
      {"id":"EN-G7-easy","spelling":"discuss","grade":7,"difficulty":"easy","language":"en"},
      {"id":"EN-G7-medium","spelling":"solution","grade":7,"difficulty":"medium","language":"en"},
      {"id":"EN-G7-hard","spelling":"noticeable","grade":7,"difficulty":"hard","language":"en"},
      {"id":"EN-G8-easy","spelling":"tomorrow","grade":8,"difficulty":"easy","language":"en"},
      {"id":"EN-G8-medium","spelling":"guarantee","grade":8,"difficulty":"medium","language":"en"},
      {"id":"EN-G8-hard","spelling":"occasion","grade":8,"difficulty":"hard","language":"en"},
      {"id":"EN-G9-easy","spelling":"celebrate","grade":9,"difficulty":"easy","language":"en"},
      {"id":"EN-G9-medium","spelling":"dramatic","grade":9,"difficulty":"medium","language":"en"},
      {"id":"EN-G9-hard","spelling":"acquaintance","grade":9,"difficulty":"hard","language":"en"},
      {"id":"EN-G10-easy","spelling":"responsible","grade":10,"difficulty":"easy","language":"en"},
      {"id":"EN-G10-medium","spelling":"confident","grade":10,"difficulty":"medium","language":"en"},
      {"id":"EN-G10-hard","spelling":"questionnaire","grade":10,"difficulty":"hard","language":"en"},
      {"id":"EN-G11-easy","spelling":"ordinary","grade":11,"difficulty":"easy","language":"en"},
      {"id":"EN-G11-medium","spelling":"correspond","grade":11,"difficulty":"medium","language":"en"},
      {"id":"EN-G11-hard","spelling":"sophisticated","grade":11,"difficulty":"hard","language":"en"},
      {"id":"EN-G12-easy","spelling":"accomplish","grade":12,"difficulty":"easy","language":"en"},
      {"id":"EN-G12-medium","spelling":"exaggerate","grade":12,"difficulty":"medium","language":"en"},
      {"id":"EN-G12-hard","spelling":"chrysanthemum","grade":12,"difficulty":"hard","language":"en"},
      {"id":"AR-G1-easy","spelling":"بَاب","grade":1,"difficulty":"easy","language":"ar"},
      {"id":"AR-G1-medium","spelling":"كِتَاب","grade":1,"difficulty":"medium","language":"ar"},
      {"id":"AR-G1-hard","spelling":"مَدْرَسَة","grade":1,"difficulty":"hard","language":"ar"},
      {"id":"AR-G2-easy","spelling":"قَمَر","grade":2,"difficulty":"easy","language":"ar"},
      {"id":"AR-G2-medium","spelling":"حَدِيقَة","grade":2,"difficulty":"medium","language":"ar"},
      {"id":"AR-G2-hard","spelling":"سَيَّارَة","grade":2,"difficulty":"hard","language":"ar"},
      {"id":"AR-G3-easy","spelling":"شَمْس","grade":3,"difficulty":"easy","language":"ar"},
      {"id":"AR-G3-medium","spelling":"مُعَلِّم","grade":3,"difficulty":"medium","language":"ar"},
      {"id":"AR-G3-hard","spelling":"مَكْتَبَة","grade":3,"difficulty":"hard","language":"ar"},
      {"id":"AR-G4-easy","spelling":"عُصْفُور","grade":4,"difficulty":"easy","language":"ar"},
      {"id":"AR-G4-medium","spelling":"سُؤَال","grade":4,"difficulty":"medium","language":"ar"},
      {"id":"AR-G4-hard","spelling":"مُسْتَشْفَى","grade":4,"difficulty":"hard","language":"ar"},
      {"id":"AR-G5-easy","spelling":"بَحْر","grade":5,"difficulty":"easy","language":"ar"},
      {"id":"AR-G5-medium","spelling":"رِحْلَة","grade":5,"difficulty":"medium","language":"ar"},
      {"id":"AR-G5-hard","spelling":"مَسْؤُولِيَّة","grade":5,"difficulty":"hard","language":"ar"},
      {"id":"AR-G6-easy","spelling":"أُسْرَة","grade":6,"difficulty":"easy","language":"ar"},
      {"id":"AR-G6-medium","spelling":"مُسَابَقَة","grade":6,"difficulty":"medium","language":"ar"},
      {"id":"AR-G6-hard","spelling":"اِكْتِشَاف","grade":6,"difficulty":"hard","language":"ar"},
      {"id":"AR-G7-easy","spelling":"طَبِيعَة","grade":7,"difficulty":"easy","language":"ar"},
      {"id":"AR-G7-medium","spelling":"تَجْرِبَة","grade":7,"difficulty":"medium","language":"ar"},
      {"id":"AR-G7-hard","spelling":"مُتَطَوِّر","grade":7,"difficulty":"hard","language":"ar"},
      {"id":"AR-G8-easy","spelling":"مُسْتَقْبَل","grade":8,"difficulty":"easy","language":"ar"},
      {"id":"AR-G8-medium","spelling":"تَفَاصِيل","grade":8,"difficulty":"medium","language":"ar"},
      {"id":"AR-G8-hard","spelling":"مَعْلُومَات","grade":8,"difficulty":"hard","language":"ar"},
      {"id":"AR-G9-easy","spelling":"اِخْتِرَاع","grade":9,"difficulty":"easy","language":"ar"},
      {"id":"AR-G9-medium","spelling":"مُتَوَازِن","grade":9,"difficulty":"medium","language":"ar"},
      {"id":"AR-G9-hard","spelling":"اِسْتِقْلَال","grade":9,"difficulty":"hard","language":"ar"},
      {"id":"AR-G10-easy","spelling":"مَصْدَر","grade":10,"difficulty":"easy","language":"ar"},
      {"id":"AR-G10-medium","spelling":"اِحْتِمَال","grade":10,"difficulty":"medium","language":"ar"},
      {"id":"AR-G10-hard","spelling":"تَحَدِّيَات","grade":10,"difficulty":"hard","language":"ar"},
      {"id":"AR-G11-easy","spelling":"اِسْتِثْمَار","grade":11,"difficulty":"easy","language":"ar"},
      {"id":"AR-G11-medium","spelling":"مُتَخَصِّص","grade":11,"difficulty":"medium","language":"ar"},
      {"id":"AR-G11-hard","spelling":"اِسْتِرَاتِيجِيَّة","grade":11,"difficulty":"hard","language":"ar"},
      {"id":"AR-G12-easy","spelling":"مُجْتَمَع","grade":12,"difficulty":"easy","language":"ar"},
      {"id":"AR-G12-medium","spelling":"اِسْتِثْنَائِيّ","grade":12,"difficulty":"medium","language":"ar"},
      {"id":"AR-G12-hard","spelling":"حَضَارَة","grade":12,"difficulty":"hard","language":"ar"}
    ]'::jsonb
  ) as words(id text, spelling text, grade integer, difficulty text, language text)
),
workspace_candidates as (
  select workspace.id,
         workspace.state,
         coalesce(
           (
             select jsonb_agg(
               case
                 when saved_word.value ? 'language' then saved_word.value
                 else jsonb_set(saved_word.value, '{language}', '"en"'::jsonb, true)
               end
               order by saved_word.ordinality
             )
             from jsonb_array_elements(workspace.state -> 'words') with ordinality as saved_word(value, ordinality)
           ),
           '[]'::jsonb
         ) as existing_words,
         coalesce(
           (
             select jsonb_agg(to_jsonb(bilingual_words))
             from bilingual_words
             where not exists (
               select 1
               from jsonb_array_elements(workspace.state -> 'words') as saved_word(value)
               where saved_word.value ->> 'id' = bilingual_words.id
             )
           ),
           '[]'::jsonb
         ) as words_to_add
  from public.wordwell_app_state as workspace
  where workspace.id = 'workspace'
    and jsonb_typeof(workspace.state -> 'words') = 'array'
)
update public.wordwell_app_state as workspace
set state = jsonb_set(
      workspace.state,
      '{words}',
      candidates.existing_words || candidates.words_to_add,
      true
    ),
    revision = workspace.revision + 1,
    updated_at = now()
from workspace_candidates as candidates
where workspace.id = candidates.id
  and (
    jsonb_array_length(candidates.words_to_add) > 0
    or candidates.existing_words is distinct from workspace.state -> 'words'
  );
