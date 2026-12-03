# Staged TEST-to-LIVE reconciliation — implementation checkpoint

Last updated December 3, 2026. Owner approved controlled sequential promotion of PRs31–33 subject to review/dependency/regression/preservation gates. **Stages3–5 are not authorized for LIVE deployment.** Current verified LIVE main is reading-backup release `da038deead189ee9e88642c1ea35b4ed484e8585`; TEST main remains `62407b9be1be2fdd501e0a6f0aa80d080472ae96`.

Fresh remote code recovery: Story-Trails `checkpoint/live-before-staged-reconciliation-20261202` at `86411fb`. Earlier LIVE/TEST reconciliation checkpoints remain. No actual player profile or backup was imported/reset. Read the [complete inventory](TEST_TO_LIVE_RECONCILIATION_2026-12-02.md) before resuming; its full path/field classification is the original pinned audit; the deployment sections update only the groups actually promoted.

## Historical controlled-promotion preflight — December 3

The owner has now authorized controlled sequential promotion of #31/#32/#33 **only after their review, dependency, cumulative regression and preservation gates pass**. This does not authorize deployment of Stages 3–5.

- Current PR heads and green hosted checks reconfirmed: #31 `6569924` 17/17, #32 `1e4b6e3` 20/20, #33 `c3ddda6` 28/28. All remain DRAFT; both main heads unchanged.
- Fresh verified remote code recovery `checkpoint/live-before-teaching-20261203` points to LIVE `86411fb76d1856b2c481847ebac1d1a08de051d7`.
- Teaching's 521-file preservation gate and existing wallet/55-level/restore models rerun successfully. These author-side rechecks are not independent review.
- GitHub review submissions and comment timelines for all three candidates are empty at preflight. The same assistant authored them; do not invent an independent approval or treat green tests as one. Reviewer assignment is pending: separate review agent if explicitly authorized, otherwise the requested ChatGPT review.
- No merge/deployment occurred. After independent review, recheck main immediately before #31; verify its hosted deployment before reconciling #32 and #33. Keep #31 before #33. Rebase/reconcile strict cumulative scope gates against the actual promoted baseline and rerun combined regression; the old individual green checks alone do not certify the reconciled heads.

## Verified deployment 1 — teaching, December 3

Separate independent reviewer `/root/independent_release_review` approved exact head `6569924` after actual source inspection and independent Chromium/WebKit 320/430 tests. The owner’s conditional promotion authorization was applied only after preflight scope/wallet/restore and17/17 CI were reconfirmed. Verified remote recovery `checkpoint/live-before-teaching-20261203` preserves `86411fb`.

PR #31 merged as **`567ef128456bf073df7ac4be0cfc939e1c3964a7`**. GitHub Pages run **47206309884** successfully deployed that exact merge. **63/63 selected published files** match; hosted teaching4/4 and wallet4/4 browser cases plus daily reward, level50 seal, hint rollback/paid recovery and single-writer checks pass in both engines. All profiles disposable. Teaching group A corrections are now LIVE; remaining B Story fields are not silently promoted.

[Deployment evidence](reconciliation-20261202/releases/teaching-deployment.json) and [independent review findings](reconciliation-20261202/releases/independent-release-review.md) are permanent. The independent reviewer rejected original PR32 `1e4b6e3` because normal wallet journal events froze Books. It was never deployed. Corrected head `4d91a486` is independently approved after four actual browser cases and21 additional guard edge cases; its new cumulative CI must pass before promotion. PR33’s original isolated head is approved, but reconciliation and independent cumulative review are still required after #32.

## Verified deployment 2 — reading backups, December 3

PR #32 corrected head4d91a486 passed independent re-review and **20/20 exact-head CI** after the delayed WebKit dependency installation completed successfully. Remote checkpoint/live-before-reading-backup-20261203 preserves567ef128. Merged as **da038deead189ee9e88642c1ea35b4ed484e8585**, Pages run**47212653688 SUCCESS** exact SHA. **64/64 selected published files plus plain root/index match**. Hosted reading4/4 (normal wallet awards/spending remain writable; real restored reading state freezes stale reader), wallet4/4 plus daily/seal/hint rollback/paid recovery/single-writer, teaching4/4, and all six published Books workflows PASS. Disposable profiles only. Original rejected1e4b6e3 never deployed. [Deployment evidence](reconciliation-20261202/releases/reading-deployment.json).

PR33 has been reconciled onto actualda038dee. Independent exactddf approval is superseded pending a narrow follow-up test correction: cumulative full-Story preservation still expected oldbackup2.1.0. All201discoveries at both widths passed before that metadata assertion. Currenthead0aa67274 asserts exact2.2 reading contract/ninekeys/safety then normalizes only that verified version, retaining every other comparison. Independent re-review APPROVES exact0aa after a fresh full preservation test and519-file scope. CI20/28 success at this checkpoint, remaining running; do not promote on an incomplete result. Confirmed cross-tab observer lag is covered with stronger writer/observer assertions, not a runtime workaround. Fresh verified recovery checkpoint/live-before-recovery-resume-20261203 preservesda038dee.

## Reviewable candidates

| Candidate | Branch / latest implementation checkpoint | Status |
| --- | --- | --- |
| [LIVE PR #31 — teaching](https://github.com/basilejoseph325-jpg/Story-Trails/pull/31) | `feature/live-teaching-corrections-20261202` · `6569924bd0dd59119847ddc45818746d8ed245b7` | **DEPLOYED as567ef128**, independently reviewed and hosted-verified. Rehoboth meaning/explanation/third hint and Genesis food-provision precision. Exact reviewed TEST copy; one additive bank adapter, stable rewards identity. **17/17 hosted checks PASS**. |
| [LIVE PR #32 — reading backups](https://github.com/basilejoseph325-jpg/Story-Trails/pull/32) | reviewed4d91a486 · release da038deead189ee9e88642c1ea35b4ed484e8585 | **DEPLOYED and hosted-verified**. Original rejected1e4 never deployed.20/20 CI,64 published matches, reading/wallet/teaching four cases each, six Books workflows PASS. |
| [LIVE PR #33 — recovery/resume](https://github.com/basilejoseph325-jpg/Story-Trails/pull/33) | feature/live-recovery-resume-20261202 ·0aa67274ca57dc8a0d5d9ce2c0f7a60f0db39141 | DRAFT, reconciled onto actualda038dee; independent exact0aa APPROVE; CI20/28 success at checkpoint, remaining running, no current failures. Runtime and strengthened preservation assertions independently reviewed; no merge until complete CI. |

Historical original PR33 stack: PR #33 targets main so existing production workflows run. Its stage-2-only [comparison](https://github.com/basilejoseph325-jpg/Story-Trails/compare/6569924bd0dd59119847ddc45818746d8ed245b7...c3ddda6f8f3920a200197e4c4a3dbc1431949b78) excludes PR #31. Handle teaching first if later approved. Do not merge #33 merely because it contains the teaching commit.

Historical candidate preparation note: PR #32 was deliberately independent of those two candidates. Before any combined promotion, retarget against the then-current reviewed main, reconcile the additive QA scope delegations/allowlists and index cache entries, and run combined regressions. Individual passing candidates do not imply a combined tree has passed. Preserve all original behavioral assertions; regenerate strict code baselines only for reviewed changes. No blanket TEST merge.

## Earlier candidate verification and investigated failures (see current release sections)

- Teaching: Chromium/WebKit × 320/430; real hint purchase at 15/25, refresh/resume without a repeat charge, rendered source explanation, incorrect-answer retry, correct answer and replay identity. 521-file unchanged scope. Existing 14-case wallet, 14-case level-save, 33-case restore models pass.
- Reading backup: 35 new model cases include v1/v2 absence preservation, explicit empty slots, 12 invalid reading sections, nine write rollback and nine interrupted-journal recovery points, damaged-current repair and TEST namespace canaries. Four real Settings export/file-restore/reload and stale-second-Books-tab cases pass. Existing four-browser restore tests (v1/v2, damaged files, quarantine, interrupted recovery) and complete native mode/audio/settings/save compatibility pass. The final scope protects 517 other production files.
- Recovery: four real browser cases check completion credits exactly four tokens once, 230 historical coins preserved, canceled/accepted/failed-write reset and Names positions/hints/mastery/replay. Original Chromium CDP test passes **24 real swipe→tap pairs**, cancel and keyboard controls. Existing native 51–55 suite passes **20 level playthroughs** over two browsers/two sizes, hints/discoveries/bonus words, old50 unlocks51, completed55 restore compatibility and replay protection. Teaching passes against the combined stage-1/2 candidate. Wallet/restore models pass. Final scope protects 513 other production files, exact two engine patches and cache-only loader changes.
- Current candidate failures were investigated, not relabeled as historical passes. Backup compatibility initially compared `2.2.0-live-reading` with the old API string; the new test asserts the exact new reading contract before comparing unchanged modes/audio/settings. Recovery's old source/Trivia checks now require its exact new cache chain. The Family Relay card check sampled before an existing animation-frame mount; it now waits for that render while retaining exact one-card/no-home-duplicate assertions. A local WebKit case reproduced count 0 followed by the card 22 ms later; all four mixed reward/private-restore cases pass. No Family runtime was changed.
- Earlier fixture mistakes were corrected to exercise native retry/round rewards and dialog completion; no input, scoring or protection checks were disabled. Initial and final evidence is described in each candidate's permanent notes and PR history.
- **Five historical TEST marker checks remain red**, separately from these current candidate fixes. They are not claimed passed.

These are disposable automated contexts and model fixtures. Physical iPhone/Safari acceptance, the known Trivia overlap and previously accepted physical audio review remain deferred to final comprehensive QA; none is marked passed or used as a blanket blocker for unrelated candidates.

## Next gate: Story editorial/engine stage

The original findings approval did not certify every outstanding Story sentence. The full Headquarters rulebook, [§2A steps 9–11](BIBLE_UNFOLDED_HEADQUARTERS_RULEBOOK_WITH_JAMES_ADDENDUM.md), requires a **“separate editorial signoff”** and says **“Do not claim independent review when none occurred.”** The owner explicitly retained independent editorial review requirements for this reconciliation.

A [current-baseline reviewer packet](reconciliation-20261202/story-editorial-current-review-packet.json) now reflects deployed567ef128, verifies all12 A rows match TEST, verifies all400 pending B rows remain unchanged, and excludes released A rows from the changed-field lists. It contains383 discovery fields plus8 endings and9 contextual-hint maps, across162 discovery contexts/17chapters. Generate with `prepare_editorial_review.py --current-live <captured-native-snapshot.json>`; snapshot fingerprint is embedded. This is preparation, not independent biblical approval. Refresh the baseline after subsequent releases; do not interpret structural parity as editorial signoff.

The original pinned [complete reviewer packet](reconciliation-20261202/story-editorial-review-packet.json) now supplies the full effective before/candidate question, answer, interaction/word wheel, narration, hints, explanation and references for all 162 affected older discoveries, plus eight endings and the added contextual-hint maps. It verifies captured bank hashes against the pinned inventory and includes the historical item-level source/readability evidence. It is **review-only**, not loaded by either game. Rebuild with `prepare_editorial_review.py` beside it.

Review the 400 B field rows using that full context and the official linked passages; retain already verified A teaching fields rather than redoing them. Record item-level independent factual/readability decisions and any required corrections. Do not treat a syntax/hash pass, previous author notes or a new bulk rewrite as independent editorial acceptance.

After that signoff, prepare the coupled Story engine/editorial candidate selectively: hint receipts/debit, reveals/Points, checkpoint recovery, context renderer, modal cleanup, restart, Scripture links and endings must remain compatible with LIVE's current wallet and G12–14 release wrappers. Run all 201 discoveries, both engines, reward/replay, hints, old/new backups, storage faults and navigation. This stage is **not implemented or declared complete** by PRs #31–33.

## Later stages — preserve order and approval boundaries

- **Stage 4, production-compatible economy extensions:** queued after Story helper compatibility and review. Reuse existing Return Challenge and Power-Up Shop behavior with bounded native inventory/receipt validation, rollback, restore and duplicate-prevention tests. Keep LIVE Books access; TEST's 180-token Books gate must not newly lock or resell an existing LIVE entitlement. No TEST credit/inventory conversion, new competing wallet or automatic grant. Surface any remaining stakes/payout/ownership decision explicitly before activation.
- **Stage 5, remaining approved presentation/usability:** queued; promote only genuinely missing, already-approved improvements. Preserve LIVE's short-height Word Builder safety budget, accepted masks/hero paths, touch authority and audio ownership. The rulebook's unapproved November 3 banner experiment, paused Treasure Quest/Discovery Hall, old SVG prototypes and developer tools are not newly approved by this reconciliation.
- Do not lose older open drafts. Their dispositions remain in the inventory; never merge obsolete Genesis #22/#23/#28 or old LIVE #12 to replace released content.

## Future initiative — not part of this reconciliation

**Story Adventure “Did You Know?”** is a planned educational enhancement. Record it for a later, separately specified development initiative after reconciliation. No prompts, UI, narration, rewards, assets or engine hooks for it have been implemented in these candidates. Preserve its future status; do not quietly bundle it into Story editorial changes.

## Resume checklist

- [x] Preserve fresh remote LIVE code checkpoint and current main heads.
- [x] Prepare/test draft teaching candidate; final-head hosted CI passed.
- [x] Prepare/test separate draft reading-backup candidate; investigate version check and final-head hosted CI passed.
- [x] Prepare/test draft recovery/resume candidate; investigate cache/async-card failures, retain strict gameplay checks.
- [x] Confirm and record all final-head PR #33 hosted results: 28/28 PASS; investigated failures corrected without changing Family runtime or relaxing input/reward checks.
- [x] Produce pinned full-context Story editorial review packet; no runtime content integration.
- [ ] Independent editorial signoff before Story engine/editorial reconciliation.
- [ ] Stage 4 production schema/entitlement integration and Stage 5 approved-only catch-up.
- [ ] Independent candidate reviews, fresh combined checkpoint/retarget/regressions, explicit merge/deployment authorization.
- [ ] Final comprehensive cross-device QA, including the accepted physical deferrals and Trivia overlap.

## Exact PR33 resume checkpoint — December 3

Final0aa67274ca57dc8a0d5d9ce2c0f7a60f0db39141 is independently APPROVED; runtime remains the reviewed two wheel recovery patches/Names change/cache chain. Latest strict scope protects519 files. Author and reviewer each ran complete preservation againstactual f914baseline successfully, asserting exact2.2reading/ninekeys/safety before normalizing onlyversion. Both-reading/recovery4/4, native55 twenty actual playthroughs,24realCDPswipe/tap, wallet4 plus specials, audio/wheel2 widths PASS. Exacthead CI20/28 success at22:16UTC; eight in progress, most in dependency installation. No authorization/gate is waived.

Superseded5dd/DDf jobs retained their real failures (historical reading-only scope and old2.1 backupversion); six unfinished superseded runs were explicitly cancelled to free runners. Those cancellations are not passes; current0aa jobs and all LIVE deployment workflows were untouched. Hosted32 preservation additionally PASS with no imports/restores. Fresh checkpoint/live-before-recovery-resume-20261203 ->actualmain da038dee verified. After all currentCI passes, markready33, merge expected0aa, verify exact Pages SHA/64selectedbytes+plainentries, then hosted teaching/reading/recovery/wallet and realtouch. Stop on material regression. Then refreshStage3packet againstactualpublishedmerge;400pending Bfields still require independent biblical/editorial signoff.

## Current release hold — PR33 WebKit reward input, December 3 22:27UTC

Exact0aa remains DRAFT/unmerged. CI is25success,2running,1FAILED (Family WebKit rewards job144638475492, run47213983457). Real correctanswer3 tap was intercepted by the inline score panel after replay0 finished at320px. This is **not classified as the accepted Trivia overlap**, and the failed check is not a pass. Author and independent reviewer reproduced the exactquestion through the full mixed/restore/two-replay route on both actual32 and candidate33: realtaps PASS at320/430; Family/core bytes identical. No productregression reproduced, but the CI state remains unclassified. Original artifact contains the first finished320replay, not failure DOM.

Independent reviewer agrees with ONE unchanged diagnostic job rerun; no inputforce, fixturepin, selector/expectation relaxation or runtime edits. GitHub requires the two remaining workflow jobs to finish before allowing a rerun (current API403 is running-workflow constraint, not approval review rejection). Preserve original failure/evidence. If repeated failure, hold33 for stronger same-CI comparison/rootcause. If unchangedrerun and all remaining gates pass, obtain independent release assessment retaining intermittent-risk disclosure before promotion. No further owner authorization needed for31–33 once gates pass. See [investigation](reconciliation-20261202/releases/family-reward-interception-investigation.json).

## Independent classification update — December 3 22:35UTC

The WebKit reward failure is now **independently reproduced on currentLIVE32 and candidate33**, not merely assumed to be old. Isolated standardfontconfig uses realDejaVuSans/DejaVuSerif (no font scaling/productCSS edits); exactIsaiah correctD is blocked by the same inline score panel at320 on both trees with identicalgeometry, while430 taps pass. DefaultCloud OpenAI Sans/NotoSerif had masked the issue. Independent reviewer classifies this as the previously accepted font-dependent FamilyTrivia long-answer overlap, not new33regression. Preserve raw failedCI as FAILED, not pass. Both code/snapshot proof and screenshots are retained. Physical iPhone/audio and this Trivia defect remain finalQA work.

The planned one unchanged rerun was withdrawn before any rerun was actually requested, once the cause was classified; do not retryforgreen. Still25nondeferredPASS,2dependencyjobsrunning and1known-deferredFAILED at this checkpoint. Need all27nondeferred checks plus explicit independent finalreleaseeligibility before applying standing conditional promotionauthorization. This supersedes the earlier unclassified hold, not the factual failure history.
