# Wordwell — Spelling Bee Studio

A no-install spelling practice and competition prototype for the Thanksgiving Weekend Virtual Hackathon challenge. It runs in a modern browser and stores demo data locally with `localStorage`; role demo accounts are included, but there is no authentication server or external database.

## Run it

1. Open `index.html` in a modern browser, or serve this folder with any static file server.
2. The app starts with five fictional participants and a 36-word grade/difficulty bank.
3. Use **Practice** to choose a speller, difficulty, and session length. Submit each spelling to see feedback and a score.
4. Use **Competition** to create a bee, select participants, and set a word level. Start it, hear the judge-only word read aloud, then record each answer. Use **Hear word aloud** to replay it.
5. Admins and organizers can use **Words** to add or remove words for both practice and future competitions. Word changes are paused during a live competition.
6. Continue until the championship turn is offered. A correct championship answer determines the winner. Refresh the browser to verify that the roster, practice history, and competition results persist.

Use the **↻** control in the top bar to restore the fictional starter data and clear local history.

## Demo sign-in and roles

Choose a role card on the sign-in page to fill in its demo credentials, then select **Sign in**:

| Role | Demo email | Demo password | Access |
|---|---|---|---|
| Administrator | `admin@wordwell.demo` | `admin123` | Overview, practice, participants, word bank, competitions, and demo reset |
| Organizer | `organizer@wordwell.demo` | `organize123` | Manage participants and the shared word bank; set up and run competitions |
| Judge | `judge@wordwell.demo` | `judge123` | Competition judge desk, spoken words, and answer recording |
| Student | `student@wordwell.demo` | `student123` | Spoken-word practice and personal practice scores for the Avery Brooks demo profile |

Use the sign-out arrow in the sidebar or top bar to return to sign-in. Role-based navigation and action checks are included for this single-browser demonstration.

## Hosted test site

The GitHub Pages test site is available at <https://sabrin235.github.io/spellingbee/> after deployment finishes. Each tester's data stays in that tester's browser; participant changes and competition results do not sync between testers.

## Implemented challenge requirements

- **A01–A03:** Create participants with name, grade, unique ID; register them; display ready, active, eliminated, and winner states.
- **B01–B03:** Includes 36 grade- and difficulty-tagged words, chooses from the configured difficulty, and avoids repeated words in a competition.
- **C01–C03:** Start a practice session, accept typed spellings, provide correct/incorrect feedback, and calculate the session score.
- **D01–D03:** Create a titled, grade-level competition, register at least two participants, start the bee, and display its round.
- **E01–E05:** Show the current participant and judge-only word, record one result per turn, advance in visible roster order, eliminate after one miss, and require a correct championship word from the final speller. A missed championship word results in no champion; the app never awards a win simply because one speller remains.
- **F01–F04:** Display and save results, persist state across reloads, keep the competition answer out of the student practice flow, and validate common inputs.
- **F06:** Responsive layout, semantic controls, visible keyboard focus, and status announcements.
- Words are read aloud in practice and during competitions using the browser's built-in speech synthesis. The **Hear word aloud** control replays the current word.
- Administrators and organizers can remove roster participants. A participant in a ready/live competition cannot be removed until that competition is canceled or finished. The Avery Brooks demo profile is protected because it is linked to the sample student login; completed competition history remains available after removing other participants.
- Administrators and organizers can add or remove words from one shared grade/difficulty word bank. The same words are used by practice and competitions; edits are blocked while a competition is live, and saved competition history remains intact after removal.

## Competition rules and word-pool safety

The rules are shown before the bee starts: at least two spellers are required; one incorrect answer eliminates a speller; active participants take one turn per round in roster order; the last remaining speller must correctly spell one additional championship word; a miss on that word means no champion. Competition answers are displayed only in the organizer/judge interface.

The app selects unused words from the configured difficulty and does not silently repeat them. If that pool is exhausted, the judge may explicitly log a word-reuse override or end the competition without a winner. Attempts, including logged override events, are retained in the competition record.

## Technology and privacy

Plain HTML, CSS, and JavaScript; no build step or package install. The included profiles are fictional. No birth dates, addresses, or other sensitive student information are requested. Data remains in the current browser profile and can be cleared with the demo reset control or browser storage settings.

## Known limitations

- This is a local single-browser prototype, not a multi-user hosted service. Different browsers/devices do not share data.
- Demo sign-in and role checks run entirely in client-side JavaScript; the sample credentials are public and are not secure authentication or authorization. A real deployment needs a trusted server, securely stored password hashes, and server-side permission checks.
- The judge view shows official competition spellings; it is intended for the organizer, not to be shared as the student-facing display.
- Spoken audio depends on browser speech-synthesis support and the device's sound settings.
- P1/P2 extras such as CSV import/export, pause/resume, and certificates are not included.
