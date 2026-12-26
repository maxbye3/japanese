# Japanese practice

Practice katakana, Hard N5 listening, and everyday kanji at https://maxbye.co/japanese/.

The calendar is a separate app at https://maxbye.co/cal/ ([source](https://github.com/maxbye3/cal)). Both apps use the same signed-in Firebase account on maxbye.co. Japanese stamps, Gettysburg hats, check-ins, and capsules remain available. The old `#calendar` URL redirects there. Japanese no longer loads the calendar or capsule UI.

The footer’s **I am max** link signs in with Google. Firebase is the single source of truth: progress, reviews, drafts and the calendar load from the server before practice starts. The verified `maxbye@gmail.com` owner session is remembered across the apps.

Katakana practice has 483 words, including food, travel, clothing, household items, technology, and leisure. All previous 283 entries keep their saved IDs, meanings and accepted answers. Another 200 words cover food, cooking, household objects, travel, technology, clothes, music and hobbies, so an exhausted older bank continues with fresh words after refreshing. Used-word history, missed answers, stamps, streaks, and collectibles stay saved.

Katakana checks and advances immediately. On the next question, **I got the last one right** corrects a wrong grade and **I got the last one wrong** corrects a right grade. The button always reflects the opposite of the saved grade. Corrections update the daily correct count, review list and stamp, persist across reloads, and preserve the current prompt and any answer being typed. Existing progress, used words, stamps and collectibles stay saved.

After each nonblank katakana or kanji guess is checked, the browser’s Japanese speech voice automatically reads the word aloud, whether the answer was right or wrong. Kanji uses the stored kana reading, including during retests. Blank submissions, hints, moving to the next question, and reloading do not trigger pronunciation. Audio requires browser speech support and a Japanese voice on the device.

The Hard N5 listening tab now uses a bank of 120 original N5-style exercises. The challenge comes from longer sentences, clock times, quantities, negatives, locations and contrasting plans, using beginner vocabulary and grammar. These are practice materials, not official JLPT exam questions. The original 60 Hard N5 exercises retain their IDs, translations and recordings, with 60 fresh exercises appended. Completed exercises, saved misses, current sets and earned stamps are preserved. Once a set is complete, Continue listening selects from the remaining uncompleted exercises, including the new additions.

Each day selects up to ten distinct phrases. Saved misses come first, newest first. Correct phrases are permanently retired, including after all 120 phrases have been attempted. Unanswered phrases can return; missed phrases stay eligible until marked correct. Each daily set and answer history survives reloads. **Continue listening** starts a set of remaining misses and uncompleted phrases, rather than replaying correct answers. Fewer than ten remaining phrases produces a shorter set; no remaining phrases produces an empty completion screen. Use **Compare translation** to reveal the Japanese and suggested meaning, then select **Correct** or **Wrong** to grade and advance. These grading buttons appear only after comparing a translation. **I don’t know** saves a miss and advances. On the next prompt, the correction button beside **I don’t know** lets you change the previous grade in either direction. Correct answers celebrate; completing the daily ten earns the listening stamp. Listening plays bundled MP3 clips and needs no installed Japanese voice. Clips can be replayed as often as needed. Clips use the Nanami neural Japanese voice at 90% speed. To generate missing clips, install `edge-tts` in a Python environment, then run `node scripts/generate-listening-audio.cjs` (set `LISTENING_TTS_PYTHON` to that environment’s Python executable if needed). Add `--overwrite` only to regenerate existing clips; the default leaves them untouched. Generation uses Microsoft’s online speech service; site playback only requests the bundled files and sends no text to a speech service. Katakana and kanji answer audio still use the browser’s Japanese speech voice.

Everyday kanji introduces unseen signs or kanji words from a bank of 120 useful entries found around Japan. Answer ten signs, including reviews, to earn the daily reward, then keep going with no daily cap. Translate the displayed sign into English; its reading is revealed after answering, or earlier if you request a hint. New signs never repeat. When the bank is exhausted, new practice stops instead of recycling signs; saved misses remain available for retests.

Kanji also advances immediately and lets you correct the previous grade in either direction on the next question. Corrections update the review list and daily correct total without adding an attempt or changing the current question or typed answer. Meaning reveals still count as assisted. Correcting a retest updates that review attempt’s contribution without changing earlier attempts. Corrections persist across reloads and apply only to the current day.

The “Need a hint?” button works in both new practice and retests. It reveals a sign-specific clue first, the kana reading second, and the English meaning last. Hints preserve any translation being typed and do not advance progress. Revealed hint levels persist across reloads for the current question. Clues and readings do not penalise correct answers, but checking an answer after revealing its meaning saves the sign for another retest, even if you type it correctly. Daily summaries count correct answers without full meaning reveals; completing ten answers across new signs and reviews still earns the usual kanji stamp.

Tap an individual kanji in a quiz sign or a revealed listening transcript to see its dictionary meanings in a tooltip. Kana and punctuation remain ordinary text, and the full sign or sentence remains unchanged. Press Enter or Space on a focused character to open it; tap again, tap outside, move focus away, or press Escape to dismiss it. Only one tooltip is open at a time, and changing questions closes it. Character meanings are not necessarily the translation of a compound word. Character lookups do not affect scores for multi-character words or listening; looking up a single-character quiz answer before checking it counts as a meaning reveal and keeps that sign for review, including after a reload.

The bundled [KANJIDIC2](https://www.edrdg.org/wiki/KANJIDIC_Project.html) subset contains English meanings for all 299 kanji currently used in the sign and listening banks. It is copyright Jim Breen and the Electronic Dictionary Research and Development Group, used under [CC BY-SA 4.0](https://www.edrdg.org/edrdg/licence.html). No dictionary request is made when you tap. See [dictionary attribution and maintenance](KANJI-DICTIONARY.md). Refresh at least monthly and whenever either bank changes with `node scripts/update-kanji-meanings.mjs`; coverage tests reject missing entries.

Missed kanji are saved and automatically retested before new practice when you next open the category, reload and return, or start a new day. Each review round asks every saved sign once, hiding readings and meanings until you answer or request hints. Correct review answers without a meaning reveal remove the sign from the pending list; another miss or full reveal keeps it for your next visit. A fresh review round starts with hints hidden again. Review rounds resume across reloads. Each checked review answer counts towards the daily ten and the daily score without consuming a new sign. New practice and reviews together earn one kanji stamp per date; blank answers, hints, reloading, and moving to the next sign do not add attempts.

Kanji history and review have separate records in Firebase and survive the katakana/listening reset. Signing in on another browser loads the same history and never-repeat progress. Individual characters may appear in different words; each complete sign or word is one quiz entry.

The sign bank covers the everyday sign vocabulary illustrated by the Japan Foundation's [Irodori word lists](https://www.irodori.jpf.go.jp/en/resources.html) and railway terminology used by [JR Central](https://global.jr-central.co.jp/en/tickets/type/combinations.html).

The calendar awards separate stamps: coral カ for completing 10 correct katakana words, teal ♪ for completing all 10 listening translations, and gold 漢 for answering at least 10 kanji questions, including reviews. **Month** shows stamps only. **Week** shows checked Burns words and successful Japanese exercises beside their category stamps, plus the day’s Japanese total. Partial successes appear in Week before earning a full daily stamp. Wrong answers and full kanji meaning reveals do not count as correct; clues and reading hints are allowed. Corrections update the daily count. Listening counts persist in `listeningDailyStats` within the existing practice storage, including repeated daily sets and local-day rollover. Older listening days without saved counts cannot be reconstructed; no scores are invented.

Listening and kanji completions are archived by local date, so stamps remain after a new daily set arrives. Existing saved katakana completions and any completed listening/kanji daily sessions still in storage are backfilled. Earlier sessions that were already replaced before this feature cannot be reconstructed. Resetting katakana/listening clears their stamps; kanji stamps remain with the protected kanji history.

## Streak capsules

Earn a calendar stamp in any practice mode to build a streak. Every complete seven-day block of a streak earns a different sushi roll: day 7 brings salmon avocado, day 14 tuna, day 21 cucumber, day 28 California, then prawn tempura, spicy salmon, rainbow, and dragon rolls. Later weeks continue with distinct chef’s special rolls, without a collection cap. After a missed whole day, the streak and sushi order restart from day one: a fresh seven-day streak earns the first roll again. Previously earned collectibles stay in your collection. Fourteen consecutive dates also unlock a ramen capsule (🍜). A month of practice, defined as 30 consecutive dates, unlocks a little Mount Fuji. Two months, defined as 60 consecutive dates, unlock an ikebana flower arrangement. A date counts once even if you earn all three category stamps, and you can switch modes from day to day. The streak strip shows your current and best streak; today remains available to continue a streak ending yesterday. Missing a whole day resets progress towards all unearned streak rewards; separate runs cannot be added together to reach 14, 30, or 60 days.

Your capsule collection appears in the separate calendar app. The streak strip links straight to it. Earning a new capsule during practice plays a short capsule bounce with confetti and a “See it in Calendar” button, without opening the reward or interrupting the current mode. Close it with × or Escape; it disappears after 6.5 seconds unless a button has keyboard focus. Reduced-motion preferences show a static notification. Reloads and historical reward backfills do not replay the celebration. Click an unlocked capsule, or focus it and press Enter or Space, to reveal its collectible. Open queued sushi rewards one at a time with “Next sushi capsule”; opened rolls stay on your sushi shelf. Each completed streak week earns one sushi capsule, even when several categories are completed on the same date. Ramen, Mount Fuji, and ikebana remain one-time milestone rewards. Existing saved weeks are credited automatically; your original opened sushi keeps its original illustration. Earned capsules, unopened rewards, opened collectibles, and the best streak are saved in `calendar/calendar.capsules` in Firebase. They survive reloads, changing browsers, broken streaks and katakana/listening resets when signed in. Existing saved stamped dates count automatically, including older qualifying streaks.

## Current practice flow

Katakana and kanji now check and advance in one click. Listening reveals **Correct** / **Wrong** only after **Compare translation** is submitted, and grading advances to the next phrase. Every Japanese mode has **I don’t know**, which records a miss and advances. The previous answer in every Japanese mode can be corrected from wrong to right or right to wrong on the next question, including after reload, without losing the answer currently being typed. Answer feedback stays fixed at the bottom of the viewport while scrolling: a solid green Correct pill with a check or a solid red pill with the meaning and a cross. Both bounce in and out. Misses show the meaning without “saved for review” text and still remain in review. Reduced-motion settings are respected.

Answer feedback follows the visible viewport on phones, so corrections stay above the on-screen keyboard without scrolling the page. It repositions as the keyboard opens or closes and as the viewport pans, resizes or zooms. Long corrections wrap within the visible width and can scroll inside the banner if needed.

Listening is now entirely Hard N5, with 120 exercises. Kanji has 30 beginner entries; new kanji selection favours those basics with a 70% chance whenever eligible basics remain. Kanji avoids repeats among new signs, and saved misses return in review.

Both apps link to the separate calendar app. Logging Scottish accent practice or checking remembered words on the Burns page earns a daily Scottish stamp and counts towards the shared practice streak. Historical Gettysburg hats, completions, Japanese stamps, check-ins and rewards are preserved. Gettysburg’s special completion stamp is dated 5 December 2026.

Run `node --test tests/practice-flow.test.cjs` for the new answer-flow regression checks. Older tests describing a separate result/Next screen or the smaller beginner bank predate this flow.

## Play online

<https://maxbye.co/japanese/>

## Run locally

From this folder, run:

```bash
python3 -m http.server
```

Then open <http://localhost:8000>.

Progress is stored in Firebase and loaded for the signed-in owner before the exercises start. A word is reserved as soon as it appears, so refreshing the page or answering incorrectly will never serve that word again.
Missed katakana words and the answers you typed stay in the review list until you correct their grade or reset progress. Kanji misses and checked, fully revealed answers stay pending until you answer them correctly in a retest without revealing the meaning.

## Check daily practice

Run `node --test tests/*.test.cjs` to check daily selection, saved progress, rollover, retesting, migration, bank exhaustion, no repeats among new kanji, and calendar stamps for all three categories.



## Robert Burns practice

[A wee bit of Burns](haggis/) replaces the finished Gettysburg Address with the famous opening three stanzas of *Address to a Haggis*. Switch between **My progress** and **Finished piece** to practise and read the excerpt. Two-word hints help after mistakes, and a cheerful tartan haggis marks each day you engage. See [its README](haggis/README.md) for counting and storage details.

The **Japanese / Address to a Haggis** switch keeps both apps’ practice separate. Existing Gettysburg bookmarks redirect to Burns; historical Gettysburg browser storage is retained.

## Daily check-ins

The separate calendar has icon-only **AI investment**, **Quiet moment**, and **Exercised** buttons. Each awards its own stamp once per local day and contributes to the shared streak. The exercise icon awards a dumbbell stamp. Check-ins persist under `practice-checkins-v1`, survive Japanese resets, and become available again on the next local day.

Exercise tracking is manual again. Calendar no longer requests album counts. Previously earned manual and cached automatic exercise stamps are preserved. The unused album-check endpoint and helpers remain in the repository, but no scheduled or calendar-triggered checks run.

## Correct answers in Firebase

The Japanese page saves future correct katakana, listening, and kanji grades to the existing Firestore document `japanese/japan` in project `maxbye-b0852`. Sign in on each browser with the same owner Google account used by Todos. The canonical practice state and calendar now live in `calendar/calendar`; existing browser keys are retained only as legacy recovery data. They never override Firebase.

The document's `correctAnswers` map has `katakana`, `listening`, and `kanji` maps keyed by the stable exercise ID. Each record contains the Japanese text, meaning, reading (when available), typed answer, attempt ID, timestamps, correctness, and whether kanji help revealed the meaning. Grading corrections update the matching attempt; a corrected wrong answer has `correct: false`. A delayed device cannot replace a newer result. Writes merge individual records and preserve unrelated document fields and other devices' answers.

Only future graded answers are sent; opening the page does not upload past browser history. Unconfirmed updates wait in `japanese-cloud-answer-outbox-v1` and are removed only after Firebase confirms a successful transaction. The answer archive can retain an unconfirmed outbox, but signed-out or offline pages cannot start new practice edits. This outbox is never used as the displayed practice state. The page reports pending updates and offers a retry after errors. Clearing browser storage before a queued update syncs removes that pending update.

Firebase Authentication must have Google sign-in enabled and the production host `maxbye.co` in its authorized domains. For owner-only access, add this match **inside the existing** `/databases/{database}/documents` block, preserving all other application rules:

```
match /japanese/japan {
  allow read, write: if request.auth != null
    && request.auth.token.email_verified == true
    && request.auth.token.email == 'maxbye@gmail.com';
}
```

Client checks do not replace these server rules. The signed-in browser's status and a confirmed record in the Firebase console are the final end-to-end verification. Run `node --test tests/cloud-answers.test.cjs` for the sync queue, owner authentication, document merge, retry, and grading integration checks.

Katakana accuracy in Calendar’s Week view shows the percentage and correct/attempted answers (for example **83% · 10/12**). Wrong and “don’t know” answers count as attempts; empty unsubmitted answers and grade corrections add no attempts. Corrections update the numerator. Existing days without an attempt history show “Accuracy not saved”; a day already in progress when tracking starts labels the measured subset “since update”. The daily ten-correct goal and Month-view stamps are preserved.

## Authoritative practice state

`practice-state.js` derives the initial sessions only from existing Firebase records. `firebase-progress.js` hydrates `window.PracticeStorage` from `calendar/calendar.practiceState` before loading the quiz scripts. Each store keeps a JSON value and revision. Writes atomically update that state together with calendar counts and stamps. Transactions compare both the expected revision and value, including console edits that leave a revision unchanged; another device’s changes trigger a fresh load or a visible conflict instead of silent overwrites. Browser history is never used as a fallback source.

Pending writes show **Saving…** until the server confirms them. Rejected writes pause editing and keep a recovery copy in `practice-unsaved-v1:<uid>`; that copy is not automatically loaded as truth. Signing out clears the active view through a fresh page load. All ordinary edits require an online owner session. `firebase-answers.js` preserves the existing answer archive in `japanese/japan`. A one-time transactional listening migration recovers correct phrase IDs from that archive into `completedListeningPhrases` in canonical practice state, preserves current grading corrections, and removes understood phrases from pending reviews and unanswered saved prompts. Later grades and corrections maintain this list in the canonical Firebase state.

First-use migration preserves the counts and stamps already in Firebase and the previously requested Gettysburg completion on 5 December 2026. It cannot reconstruct drafts or attempts that were never saved to Firebase. The old browser keys remain intact for recovery.

Use the owner-only `/calendar/calendar` rule as documented in the [Calendar repository](https://github.com/maxbye3/cal), in addition to the existing `/japanese/japan` rule above. Run `node --test tests/firebase-state-sync.test.cjs tests/practice-state.test.cjs tests/cloud-answers.test.cjs tests/katakana-accuracy.test.cjs tests/daily-success-counts.test.cjs tests/burns-activity.test.cjs` for the affected flows. Authenticated production permissions require the owner to sign in; browser integration tests use a simulated Firebase SDK without accessing private production records.

## Firebase write limits

Practice updates are batched after 1.5 seconds without changes, with a maximum 10-second checkpoint during continuous typing. Unchanged values do not queue writes. Navigating to another app or hiding the page flushes pending progress. Answer archive retries happen on sign-in, reconnection, or another answer rather than on a polling timer; already saved revisions do not write again.
