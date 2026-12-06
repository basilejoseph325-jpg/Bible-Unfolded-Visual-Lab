# Five-note Did You Know? TEST pilot — final review handoff

DRAFT [Visual Lab PR74](https://github.com/basilejoseph325-jpg/Bible-Unfolded-Visual-Lab/pull/74).
Candidate **f05137cb2ce26159c7e32d8289929c1ac6040f21** on
`feature/test-did-you-know-five-notes-20261205`, base TEST
62407b9be1be2fdd501e0a6f0aa80d080472ae96. Remote TEST main and
checkpoint/test-before-dyk-pilot-20261205 remain at that base. Clean candidate
worktree and unchanged head confirmed. No merge, hosted TEST publication, LIVE
change or actual player-data access performed or authorized. Wider201-note work
is outside this pilot. This final external evidence supersedes provisional QA
status in the candidate's checkpoint documents without changing its tested code.

## Implemented behavior and changed paths

Optional reading after the original explanation only for g10-d03HUNTING,
d04BIRTHRIGHT,d05EGYPT,d06REHOBOTH,d07OATH. All other IDs/data remain untouched,
including d01,d02,d08–d10. Native answer/context/solved-ID/title/original-explanation
checks prevent pre-answer hints, wrong-attempt spoilers, stale-scene notes or
injection into other modes. An incorrect wheel attempt does not reveal an answer;
after native confirmed reveal, the existing final answer dialog can show the note.

The existing native Read explanation reread has Got it and a plain surface rather
than the initial Next/parchment skin. It retains that original appearance/control
and receives one note after the same actual final answer text. No new modal, new
question, replaced explanation, forced reading or additional continue requirement.
Sources are ordinary accessible deliberate links with noopener/noreferrer; no
remote content fetch, new analytics, currency, save/read flag or audio handling.
Missing ID/module fails open with original content/progression and no empty gap.

Runtime changes: one new `story-did-you-know-pilot-v1.js` module and one generated
index loader addition. QA integration: `scripts/did-you-know/{build,scope,browser}.cjs`,
new no-publication CI workflow and a bounded three-line classification in the old
Genesis13 boundary script. That exact feature branch first runs strict pilot scope,
then all original cross-mode protected chapter/core/audio/art checks and subsequent
native navigation/gameplay checks; no early return or removed assertion. Existing
released workflow and grant checks remain byte-identical. **1018 other baseline
files remain byte-identical**, including packed engines and all original questions,
answers, explanations, hints, chapter data, artwork, wallets/rewards/Points, saves/
backups/settings/audio/other modes. [Every changed path](changed-paths.json).

Reproduce build/scope from candidate:
`node scripts/did-you-know/build.cjs --write` then
`node scripts/did-you-know/scope.cjs`. Packed output is not edited.

## Final copy and official citations

The [actual immutable final map](final-copy-and-citations.json) contains exact text,
source labels and URLs; [independent editorial review](independent-editorial-review.md)
records every entry's full-context novelty, tone, source quotes and explicit
Scripture/footnote/Insight distinctions. d03–d06 retained the proposed copy exactly;
d07 uses the owner-authorized shorter alternative to avoid repeating the water news.
No source/novelty failures remain among these five entries.

| ID | New detail | Approved source |
|---|---|---|
|g10-d03|Esau’s name “Hairy” and birth description|[Genesis25:25 and footnote](https://www.jw.org/en/library/bible/study-bible/books/genesis/25/)|
|g10-d04|Edom “Red” and the red stew|[Genesis25:30 and footnote](https://www.jw.org/en/library/bible/study-bible/books/genesis/25/)|
|g10-d05|Isaac’s100-fold harvest; no general prosperity promise|[Genesis26:1–6,12](https://www.jw.org/en/library/bible/study-bible/books/genesis/26/)|
|g10-d06|Esek “Contention”, Sitnah “Accusation”; no repeat of Broad Places|[Genesis26:19–22 and footnotes](https://www.jw.org/en/library/bible/study-bible/books/genesis/26/)|
|g10-d07|Shibah’s connection to the oath, without asserting a unique etymology|[Genesis26:30–33](https://www.jw.org/en/library/bible/study-bible/books/genesis/26/) and [Insight—Shibah](https://www.jw.org/en/library/books/Insight-on-the-Scriptures/Shibah/)|

All three official pages fetched directly with HTTP200 by the author and separate
editorial reviewer before integration. Editorial acceptance is independent AI
source/readability review, not owner/human editorial or physical-device acceptance.

## Actual checks and independent review

**Exact-head CI:13 SUCCESS,1 SKIPPED published-release,0 FAILED/PENDING.**
[Raw14-check evidence](ci-f05137c.json); every check belongs to exactf05137c.
The publication check was deliberately skipped on this unpublished draft and is
not counted as passed. No Pages deployment was requested.

- Scope/build and approved-copy/official-URL contract PASS.
- Both note-view CI jobs PASS, Chromium/WebKit at320/430: all10 IDs × native correct
  and wrong→confirmed reveal, note/no-note, original answer/explanation preserved,
  native Continue/Close/reread/replay, every source Tab focus and geometry, measured
  scrolling when last citation starts hidden, stationary outer page, no duplicate
  note, safe source opening, no automatic official-source request, exact original
  state/reward parity versus baseline and zero save writes while reading.
- Keyboard entries deliberately isolate answer-note UI; Continue/Close and source
  controls use actual touch. They do **not** establish full wheel-touch acceptance.
  WebKit scrolling uses native keyboard/focus, not unsupported mobile mouse.wheel.
- Optional-module absent test PASS: original answer/progression, no note/header/gap.
- Existing Genesis13/12 navigation/gameplay/art, wallet/contracts/backup, grant,
  Family/Relay/friendship and normal player-path checks PASS in final CI.
- [Separate technical reviewer](independent-technical-review.md) independently
  inspected code/assertions/scope, performed fresh untouched touch+keyboard probes
  and focused candidate first-play note/focus/storage checks, and approved narrow
  source/demonstrated UI at exactf05137c. Independently verified final CI counts.
  Approval does not authorize merge/publication or certify all physical/touch QA.

## Retained failures, corrections and remaining limitations

Original commands/results remain in candidate evidence and [failed-head history](initial-ci-failure-history.json).
First answer-wait timeout lacked a scene trace, so exact cause is not established.
Diagnostic baseline found legitimate asynchronous native boost reconciliation;
read-only storage assertions now wait for native bootstrap/earned-set/celebration
completion. Two completed Chromium profiles initially failed only their following
missing-module fixture (daily popup not dismissed; then hasTouch absent). Fixtures
were corrected with real dismissal/touch-enabled context; original failures are
not whole-command passes. Mobile WebKit rejected mouse.wheel, so native keyboard
scrolling is explicitly labeled. No gameplay/assertion was silently bypassed.

One untouched-baseline touch run advanced to g10-d02 on the finishing touch for
g10-d01. Independent fresh first-play touch/keyboard did not reproduce it. Preserve
as an unresolved observation, not a proven deterministic engine defect, new pilot
regression or demonstrated fix. No native-engine fix was imported. It remains a
full-touch/publication-review consideration; any broader corrective implementation
requires a separately agreed scope. Physical Android/iPhone/Safari and screen-reader
acceptance are not passed. Existing global QA deferrals remain unchanged.

CI initially rejected pilot files under Episode13-only scope. Attempted workflow
routing then conflicted with the released grant's exact workflow pin; workflow
restored byte-exact, strict classification moved to the coupled QA script. A stronger
scroll test initially assumed first source always offscreen in any overflowing
body; Oath at430 disproved that. Final test verifies **each** citation geometry and
actual scroll change when the final target was initially hidden. Runtime/CSS never
changed for that correction. Failed jobs remain FAILED. Seven superseded incomplete
workflows were cancelled to free final-head CI capacity; [cancellations](superseded-ci-cancellations.json)
are not passes. All final-head checks finished separately.

## Next decision

Owner/ChatGPT review of this narrow TEST draft, including whether to investigate
or accept/defer the native touch observation before publication. No content
substitution, broader201 rollout, economy change, merge, deployment, LIVE or real
player-data action is preauthorized. Normal routine drafting authorization is not
a release authorization. Do not ask the owner to refresh hosted TEST for notes:
TEST main remains unchanged and this candidate is not published.
