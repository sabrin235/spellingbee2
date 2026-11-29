with practice_vocabulary as (
  select
    format('XP-%s-G%s-%s', upper(vocabulary.language), vocabulary.grade, lpad(word.ordinality::text, 2, '0')) as id,
    word.spelling,
    vocabulary.grade,
    case
      when word.ordinality <= 2 then 'easy'
      when word.ordinality <= 4 then 'medium'
      else 'hard'
    end as difficulty,
    vocabulary.language
  from (
    values
      (1, 'en', array['ant', 'cap', 'dog', 'fish', 'red']),
      (2, 'en', array['apple', 'bed', 'flag', 'milk', 'rabbit']),
      (3, 'en', array['animal', 'green', 'house', 'music', 'school']),
      (4, 'en', array['basket', 'puzzle', 'answer', 'silver', 'weekday']),
      (5, 'en', array['engine', 'forest', 'minute', 'sudden', 'freedom']),
      (6, 'en', array['patient', 'honest', 'message', 'feature', 'imagine']),
      (7, 'en', array['ancient', 'comfort', 'explain', 'mystery', 'pattern']),
      (8, 'en', array['decision', 'festival', 'question', 'language', 'strength']),
      (9, 'en', array['frequent', 'orchestra', 'research', 'calculate', 'evidence']),
      (10, 'en', array['innovation', 'essential', 'influence', 'foundation', 'civilization']),
      (11, 'en', array['convenient', 'particular', 'strategy', 'reluctant', 'sufficient']),
      (12, 'en', array['abundance', 'fascinating', 'indigenous', 'meaningful', 'translation']),
      (1, 'ar', array['وَلَدٌ', 'بِنْتٌ', 'قَلَمٌ', 'يَدٌ', 'مَاءٌ']),
      (2, 'ar', array['وَرْدَةٌ', 'لَبَنٌ', 'جَبَلٌ', 'نَجْمَةٌ', 'ثَوْبٌ']),
      (3, 'ar', array['مَدِينَةٌ', 'مَلْعَبٌ', 'شَجَرَةٌ', 'صَدِيقٌ', 'طَعَامٌ']),
      (4, 'ar', array['مِفْتَاحٌ', 'رِسَالَةٌ', 'غُرْفَةٌ', 'طَرِيقٌ', 'مِظَلَّةٌ']),
      (5, 'ar', array['مُسَاعَدَةٌ', 'مُشَارَكَةٌ', 'اِحْتِفَالٌ', 'مُهِمَّةٌ', 'تَارِيخٌ']),
      (6, 'ar', array['مُخْتَرَعٌ', 'مُفَاجَأَةٌ', 'اِنْتِظَارٌ', 'مَسَافَةٌ', 'مُفِيدٌ']),
      (7, 'ar', array['تَأْثِيرٌ', 'تَفْكِيرٌ', 'مُبَادَرَةٌ', 'مَوْهِبَةٌ', 'تَطَوُّرٌ']),
      (8, 'ar', array['اِتِّصَالٌ', 'مُقَارَنَةٌ', 'مَعْرِفَةٌ', 'اِحْتِرَامٌ', 'تَفَاؤُلٌ']),
      (9, 'ar', array['اِسْتِكْشَافٌ', 'مُسَاهَمَةٌ', 'اِسْتِعْدَادٌ', 'اِتِّجَاهٌ', 'مُتَسَاوٍ']),
      (10, 'ar', array['تَحْلِيلٌ', 'اِسْتِمْرَارٌ', 'مُعَاصِرٌ', 'اِحْتِيَاجٌ', 'اِسْتِقْرَارٌ']),
      (11, 'ar', array['اِسْتِقْبَالٌ', 'مُتَخَيَّلٌ', 'اِعْتِمَادٌ', 'اِقْتِصَادٌ', 'مُحْتَمَلٌ']),
      (12, 'ar', array['اِسْتِقْرَائِيٌّ', 'مُسْتَدَامٌ', 'اِسْتِرْشَادٌ', 'تِكْنُولُوجِيَا', 'مُتَجَدِّدٌ'])
  ) as vocabulary(grade, language, spellings)
  cross join lateral unnest(vocabulary.spellings) with ordinality as word(spelling, ordinality)
),
workspace_candidates as (
  select
    workspace.id,
    workspace.state,
    coalesce(
      (
        select jsonb_agg(saved_word.value order by saved_word.ordinality)
        from jsonb_array_elements(workspace.state -> 'words') with ordinality as saved_word(value, ordinality)
      ),
      '[]'::jsonb
    ) as existing_words,
    coalesce(
      (
        select jsonb_agg(to_jsonb(practice_vocabulary))
        from practice_vocabulary
        where not exists (
          select 1
          from jsonb_array_elements(workspace.state -> 'words') as saved_word(value)
          where saved_word.value ->> 'id' = practice_vocabulary.id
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
  and jsonb_array_length(candidates.words_to_add) > 0;
