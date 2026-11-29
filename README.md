# Wordwell — Spelling Bee Studio

A no-install spelling practice and competition app for the Thanksgiving Weekend Virtual Hackathon challenge. Supabase Auth signs users in, and Postgres row-level security controls access to the shared workspace.

## Run it

1. Apply the SQL migration files in `supabase/migrations` in chronological order using the Supabase SQL Editor.
2. Create the first account using **Create a student account**. Email confirmation is temporarily disabled so new accounts can sign in without email delivery. Before using the app for public student accounts, configure a custom SMTP provider and re-enable **Confirm email** in **Authentication → Sign In / Providers**; see [Supabase's SMTP setup guide](https://supabase.com/docs/guides/auth/auth-smtp).
3. In the Supabase SQL Editor, promote that account to the initial admin by replacing the email below and running:

   ```sql
   update public.wordwell_profiles
   set role = 'admin'
   where user_id = (select id from auth.users where email = lower('admin@example.com'));
   ```

4. Create accounts for organizers, judges, and students from the sign-in screen. New accounts are students by default. After promoting the first admin, use **User roles** in Wordwell to change account roles. Signed-in students appear in **Participants** for admins, organizers, and judges. Admins and organizers can choose **Add to roster** and select a grade; Wordwell creates a participant and links the student account for practice.

5. Serve this folder with any static file server and open `index.html`.
6. The migrations seed the database with twelve fictional roster participants, one per grade from 1 through 12, and a bilingual word bank with English and Arabic words for every grade and difficulty. These sample spellers are not sign-in accounts.
7. Use **Practice** to choose a speller, grade, language (English, Arabic, or a balanced mix), difficulty, and session length. All roles can practice; students are restricted to their linked grade. Mixed sessions include equal numbers of English and Arabic words (with the extra word alternating language for odd lengths). The selected difficulty is prioritized, with other levels used when needed to fill a session. Submit each spelling to see feedback and a score; Arabic answers are checked without requiring vowel marks.
8. Use **Competition** to create a bee, select participants, grade, language (English, Arabic, or a balanced mix), and word level. Mixed sessions alternate languages when both pools have words. Start it, hear the judge-only word read aloud in that word's language, then record each answer. Use **Hear English word aloud** or **Hear Arabic word aloud** to replay it.
9. Admins and organizers can use **Words** to add or remove words for both practice and future competitions. Word changes are paused during a live competition.
10. Continue regular rounds until one speller remains. That speller earns 1st place; 2nd and 3rd place are ranked by fewest mistakes, then most correct answers, then later elimination. There is no extra final word. Open the app in another browser to confirm it loads the same Supabase workspace.

Use the **↻** control in the top bar to restore the fictional participants and word bank and clear competition results. Individual practice histories are retained.

The Supabase URL and publishable key are configured in `supabase-config.js`. A publishable key is intended for browser use; never put a Supabase secret/service-role key in the app.

## Hosted test site

The app is published from the `main` branch root at <https://sabrin235.github.io/spellingbee2/>. It connects to the shared Supabase workspace configured in `supabase-config.js`.

## Implemented challenge requirements

- **A01–A03:** Create participants with name, grade 1–12, and unique ID; register them; display ready, active, eliminated, and winner states. The demo roster includes one fictional participant per grade.
- **B01–B03:** Includes an English and Arabic word pool for each grade 1–12 and difficulty, chooses from the configured grade/language/difficulty, supports balanced mixed-language practice sessions, and avoids repeated words in a competition.
- **C01–C03:** Start a practice session, accept typed spellings, provide correct/incorrect feedback, and calculate the session score.
- **D01–D03:** Create a titled competition for mixed grades or any grade from 1–12, register at least two participants, start the bee, and display its round.
- **E01–E05:** Show the current participant and judge-only word, record one result per turn, advance in visible roster order, eliminate after one miss, and end when one speller remains. Final placements are 1st, 2nd, and 3rd by fewest mistakes, then most correct answers, then later elimination; no extra final word is asked.
- **F01–F04:** Display and save results, persist state across reloads, keep the competition answer out of the student practice flow, and validate common inputs.
- **F06:** Responsive layout, semantic controls, visible keyboard focus, and status announcements.
- English and Arabic words are read aloud in practice and during competitions using the browser's built-in speech synthesis and a matching language voice when available. The **Hear word aloud** control replays the current word. Arabic samples use Modern Standard Arabic with vowel marks; practice accepts answers with or without those marks.
- Administrators and organizers can remove roster participants. A participant in a ready/live competition cannot be removed until that competition is canceled or finished. A participant linked to a student account cannot be removed until an admin unassigns that account; completed competition history remains available after removing other participants.
- Admins, organizers, and judges can view student accounts that have signed in from the **Participants** view. Only student display names and linked roster IDs are shown; email addresses are not exposed there.
- Admins and organizers can add signed-in students directly from that view. Selecting a grade creates a roster participant and links the account in one database transaction; judges can view the list but cannot add students.
- Administrators and organizers can add or remove words from one shared language/grade/difficulty word bank. Arabic entries must contain Arabic letters, and English entries must not contain Arabic letters. The same words are used by practice and competitions; edits are blocked while a competition is live, and saved competition history remains intact after removal.

## Competition rules and word-pool safety

The rules are shown before the bee starts: at least two spellers are required; one incorrect answer eliminates a speller; active participants take one turn per round in roster order; play ends immediately when one speller remains. The last speller earns 1st place, and the next two places are ranked by fewest mistakes, then most correct answers, then later elimination. No extra final word is asked. Judges can skip an unsuitable word; the skipped word is logged, and the same speller receives a replacement without penalty. Competition answers are displayed only in the organizer/judge interface.

The app selects unused words from the configured difficulty and does not silently repeat them. If that pool is exhausted, the judge may explicitly log a word-reuse override or end the competition without a winner. Answers, skipped words, and logged reuse overrides are retained in the competition record.

## Technology and privacy

Plain HTML, CSS, and JavaScript with Supabase JS loaded from jsDelivr; no build step or package install. Supabase Auth provides accounts and database-backed roles. Postgres RLS blocks anonymous access. Students receive only their assigned roster profile and own practice sessions; student save RPCs cannot change shared words, participants, or competition. Judges can update competition data but not the roster or word bank. Revision checks reject stale writes rather than silently overwriting another browser's changes.

## Known limitations

- Email confirmation is temporarily disabled, so email addresses are not verified at signup. Configure SMTP and re-enable confirmation before public use.
- New accounts are students by default. Promote the initial admin through the Supabase SQL Editor; admins can manage other account roles in Wordwell's **User roles** view.
- The app stores shared participant, word, and competition data in one JSONB row. Simultaneous changes are not merged; a stale browser must refresh before saving again.
- Practice sessions are stored in that row but returned only to the corresponding signed-in user through the role-filtered workspace RPC.
- The judge view shows official competition spellings; it is intended for the organizer, not to be shared as the student-facing display.
- Spoken audio depends on browser speech-synthesis support, device sound settings, and an installed Arabic speech voice for Arabic playback.
- P1/P2 extras such as CSV import/export, pause/resume, and certificates are not included.
