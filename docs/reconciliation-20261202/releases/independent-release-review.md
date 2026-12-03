# Independent release review — 2026-12-03

Reviewer is a separate agent; no implementation, merge, deployment, real player data, or delegation performed. Read the repository rulebook entry, permanent Headquarters standards and James addendum, actual diffs, native save/reward paths, candidate tests and modified assertions. Review baseline: 86411fb76d1856b2c481847ebac1d1a08de051d7. Local checkpoint and origin checkpoint refs both resolve to that baseline. A checkpoint ref is a rollback source, not proof that hosted production can already be restored.

## Exact-head dispositions

- PR31 — 6569924bd0dd59119847ddc45818746d8ed245b7: APPROVE for isolated teaching promotion review. No release-blocking finding within this scope. This is independent reviewer approval, not owner authorization or verified deployment.
- PR32 — 1e4b6e3ede83dfc033bcc395b397f30c33bc5a5c: REJECT. P2 functionality regression below must be corrected and independently re-reviewed.
- PR33 — c3ddda6f8f3920a200197e4c4a3dbc1431949b78: APPROVE its exact current teaching+recovery code relative to baseline. This does not approve a future head reconciled with PR32. Cumulative promotion remains gated on corrected PR32, reconciliation, and independent cumulative review.

## Release blocker

P2 — PR32 live-reading-restore-guard-v1.js:21 (also startup check line22): normal wallet transactions permanently disable Bible Books saving in an already-open reader. The guard pauses for every storage event using bible-unfolded-restore-transaction-v3. bu-platform-saves-v2.js:318–333 commitNativeWallet uses that same journal for normal wallet awards/purchases, without changing any reading keys. The reader shows a misleading reload message and all subsequent Guide writes throw. Thus ordinary game activity in another tab disrupts reading even though no restore occurred.

Independent reproduction: /tmp/probe-reading-normal-wallet.cjs, Chromium with a disposable browser context. Open main, wait for writable session; open Genesis reader; confirm no guard alert. Commit a valid wallet with +1 coin through BUPlatformSaves.commitNativeWallet(after,expected). Result true; reader immediately displays “Saved progress changed in another game tab”; subsequent setItem('buLiveGuideLast:0','2') throws “Reload the reading page after restoring progress.” No import/restore invoked. Existing candidate browser suite passes this head because it checks actual restore freeze but omits ordinary concurrent wallet activity. Correction must distinguish transactions affecting Guide state, retain actual restore freeze, handle malformed journals conservatively, and add native award/purchase concurrent-reader coverage.

## Independent verification completed

All browser runs used fresh disposable synthetic profiles, local HTTP servers, actual installed Chromium and Playwright WebKit; simulated 320x568 and430x932 touch contexts. No physical-device claims.

- PR31 teaching browser suite: all four engine/width cases PASS. Tested actual Story hint controls with exact15+25 token charges, persisted hint reuse after refresh, corrected effective word/chapter copy, native Trivia wrong-first retry/right answer, stable reward identity, and replay without duplicate question rewards. Actual adapter changes no save keys or wallet writes. Existing wrong alternatives are very easy; the current scope reuses previously reviewed teaching copy and does not claim an Expert/distractor overhaul.
- PR32 reading model:35 cases PASS, including oldv1/v2 preservation, explicit empty slots, invalid sections, nine write-failure rollback/crash checkpoints, corrupt-current repair and TEST isolation. Reading scope:517 unchanged files PASS. Reading browser suite: all four cases PASS for real export/file restore/reload, wallet equality, collections, old-v2 preservation and actual stale-reader freeze. Separate independent probe FAILS as above.
- PR33 recovery browser suite: all four cases PASS. Final-word checkpoint resumes completion with exactly+4 native tokens, reload cannot duplicate that award, historical230 Trail Coins and purchased wheel preserved; reset cancellation, injected write failure and confirmation behave correctly; native Names unfinished position, other chapter position, stale feedback cleanup, mastery/purchased hints and completed replay verified.
- PR33 exact cumulative scope:513 existing production files unchanged PASS. Shared wallet model14 PASS;55-level model14 PASS; reliable restore model33 PASS, with238 inline script syntax checks and443 original baseline files under its historical gate.

Inspected changed assertions: PR32 qa_issue13_regression.cjs explicitly checks new API version and exact reading contract before normalizing only metadata for original behavior comparison. This preserves meaningful comparison but does not cover the discovered regression. PR33 qa_fresh_mix_release_v1.cjs adds an attached-element wait before the same exact card-count/no-duplicate assertions; source/cache assertions advance to exact new recovery cache strings, preserving wallet/audio/art hashes. These are legitimate expected-contract/timing adjustments, not evidence that unrelated checks may be removed.

## Dependencies and cumulative release gates

PR31 andPR32 currently share original baseline; PR33 includesPR31 but notPR32. Never deploy an old branch snapshot after another promotion: that can remove previously promoted features. AfterPR31, reconcile/rebase correctedPR32 onto the promoted main, and then reconcilePR33 onto both. All produced heads need current checks and independent review. In particular, both scope systems hard-code baseline86411fb and exact index/delegation boundaries: simple concatenation or changing the baseline without preserving exact cumulative protection is insufficient. Their manifests/delegates and family scope selection must be made consistent and protect the union of authorized changes. Preserve both teaching adapter and reading extension/cache loader, all recovery loader cache tags, original asset/core protection, and truthful historical test comparisons.

Run cumulative teaching, reading-backup, recovery, shared-wallet, reliable-restore, native55/touch, Family continuity/reward/backup checks against the reconciled head; inspect any changed expectations. Include normal concurrent reader+wallet behavior and genuine restore stale-reader coverage. Native reset must continue retaining receipt-based one-time award suppression. Recovery currently addresses the checkpoint before completion; it is not a claim of crash-atomic recovery between every existing completion store and reward write.

Before each approved LIVE promotion: verify current remote main/head and explicit owner authorization; preserve checkpoint and known restore path; verify merged/deployed SHA, Actions deployment result, published loader and asset responses/cache chain, then actual hosted runtime and fresh/seeded continuity. Neither local tests nor CI alone prove deployment. This reviewer performed no hosted deployment/recovery drill and approves none by implication.

## Accepted deferrals and exclusions

Physical iPhone/Safari, physical audio review, and known Family Trivia answer overlap remain accepted deferrals, not passed checks and not blanket blockers. Browser WebKit is not physical Safari. No Stage3–5 deployment or Did You Know implementation is reviewed/authorized. No additional blockers found in the exact reviewed isolated teaching/recovery changes; future reconciled heads remain unreviewed.

## PR32 corrected cumulative re-review — 2026-12-03

Exact reviewed head:4d91a48653b2664aa1cb3505e2ff8d66ada8990e, based on promoted teaching merge567ef128456bf073df7ac4be0cfc939e1c3964a7. Disposition: APPROVE this exact head. The earlier REJECT remains historical for1e4b6e3 only. No source edits or deployment performed by reviewer.

The P2 blocker is resolved: affectsReading distinguishes native W/R-only journals from Guide-key changes; it examines both newValue and oldValue, preserving freeze on removal-only notification and ignoring normal wallet cleanup. Startup applying/committed Guide state pauses conservatively; startup wallet-only state does not pause. Invalid JSON/unknown top-level shapes pause without crashing. Once paused, duplicate events add no repeated alert. Guide mutations remain blocked after genuine restore.

Independent verification on corrected head:
- Authored browser suite re-executed independently, sequential Chromium/WebKit x320/430: all four PASS. Actual native awardOnce and canSpend each produce paired-wallet journals; after at least six delivered events, no reader alert, real picker changes persist. Subsequent real downloaded/file-imported backup restores exact collection/wallet and freezes stale Books reader. Old-v2 absence preserves reading data.
- Strict scope independently rerun:523 baseline production files unchanged PASS against567ef128. Exact index normalization proves the reading save-loader change preserves the promoted teaching loader and all other HTML. Promoted teaching adapter and native core/art/audio files remain unchanged.
- Reading backup model35 independently rerun PASS. bu-platform-saves-v2.js and qa_issue13_regression.cjs are byte-identical to their previously reviewed candidate versions; this correction adds no wallet/backup mechanism redesign.
- Independent additional VM probe /tmp/probe-reading-guard-edges.cjs:21 cases PASS, covering startup wallet/Guide applying and committed states; oldValue-only transaction removal; normal W/R-only creation/cleanup; malformed journals; alert idempotency and unrelated-key events. Guard syntax check PASS.

No release-blocking finding remains in this corrected exact head. This approves the cumulative teaching+reading candidate, not a later PR33 reconciliation. Hosted CI completion, exact merged/deployed SHA, published bytes/cache, and hosted functionality must still be verified by the promotion authority. Physical-device/audio/known-overlap deferrals remain unchanged.

## PR33 provisional cumulative reconciliation inspection — 2026-12-03

Inspected uncommitted reconciliation over local3416c6b453602acf4b395efb8fde1c5b46610db2, proposed baseline4d91a486. This is provisional inspection only: NO final exact-head approval or deployment approval.

No concrete scope/dependency/test blocker found. Independent byte comparisons confirm recovery engine, recovery browser test, cache-chain scripts and Family timing assertion are identical to previously independently approvedc3ddda6. Corrected reading guard, platform saves, reading browser test and teaching adapter are identical to independently approved4d91a486. Index relative to4d91a486 contains only reviewed Names changes and recovery cache bump; promoted teaching and corrected reading loaders remain present. git diff --check passes.

Reconciliation scope prioritization correctly moves cumulative gate ahead of narrower historical reading gate; exact baseline comparison preserves historical family assertions below delegates. Workflow invokes cumulative scope and adds reading model/browser against same local server, preserving existing teaching/recovery/model checks. Historical standalone reading scope remains a567-only scope; it should not be mistaken for the cumulative33 gate or invoked as though it validates this tree. Its omission from cumulative workflow is deliberate and covered by stricter union gate, not a missing preservation requirement.

Final promotion still requires actual PR32 merge baseline, repinned scope/manifest, exact final committed head review, cumulative browser results/CI and hosted checks. No new browser suite run during this provisional inspection because parent already had cumulative suites running; prior exact component review is not represented as fresh cumulative execution.
Independent provisional cumulative strict-scope execution completed PASS:522 production files unchanged, exact index/delegation boundaries and reviewed cache/engine patches.

### Provisional reading cross-tab assertion correction

Independently inspected uncommitted qa_live_reading_backup_browser.cjs diff and /tmp/probe-reading-visibility-loop.cjs plus its log. Accept the test adjustment: immediate writer-local exact persistence is now checked; observer must reach exact target8 then7 within5seconds and still passes the unchanged final exact equality. Six delivered normal wallet events, no-alert assertion, real picker actions and actual restore freeze remain required. This is synchronization with storage propagation, not replacing persistence checks with a sleep or dropping a failed requirement.

Probe evidence (parent-run, independently source/log inspected):160 writer-local-correct picker transitions across both engines/widths; one WebKit observer immediate read was stale(target7,other8), then bounded exact observation passed. Corrected cumulative suite log shows all4cases PASS. These logs are attributed to parent execution, not a fresh independent browser rerun. Runtime guard/save files remain unchanged. No new provisional blocker. Final exact-head review still required after actual promoted baseline pin.

## PR33 final-head review interrupted for workflow correction

Reviewed exact5dd7be776d15db61878f54bebba0bee9fc95ee5b, based on actualPR32 merge da038deead189ee9e88642c1ea35b4ed484e8585. No final approval issued: parent identified that changing reading browser test triggers qa-live-reading-backup.yml, which still directly invokes historical reading-only scope pinned567. That gate necessarily rejects later recovery additions. This is an actual cumulative CI blocker for5dd, distinct from runtime integrity. Appropriate correction is use existing family scope dispatcher to select latest cumulative strict scope, retaining every reading/wallet/restore/browser check and adding only workflow to manifest. Parent preparing newhead; reviewer holding disposition pending corrected exacthead.

Independent exact5dd checks completed: clean worktree; expected ancestry; runtime component/cache bytes equal previously reviewed components; strictscope521 PASS; reading35/sharedwallet14/55model14/restore33 PASS; syntax238 inline blocks PASS; corrected cumulative reading browser4/4 PASS. Recovery browser fresh matrix remains running sequentially. HostedPR32 verification and exactnewheadCI/deployment remain separate release gates.

## Final PR33 cumulative exact-head disposition — 2026-12-03

APPROVE exact ddfbea56597834a967e99e73dfbb699668681b97 for cumulative teaching+corrected reading+recovery implementation. Baseline actualPR32 merge da038deead189ee9e88642c1ea35b4ed484e8585 is an ancestor. Working tree clean; git diff --check PASS. No unresolved release-blocking code/test/scope finding in this exact head. This is independent reviewer approval, not approval on behalf of owner and not a statement that deployment occurred.

The5dd workflow blocker is corrected: qa-live-reading-backup.yml invokes qa_live_family_scope dispatcher, selecting current exact cumulative scope before historical reading gate. All reading/wallet/restore/browser assertions remain. Independent diff5dd→ddf shows only that workflow invocation/comment, manifest allowance and explanatory doc. Reviewed workflow call sites now consistently use latest dispatcher or cumulative gate; no remaining direct historical reading gate in an active workflow.

Independent final review evidence:
- Exactddf cumulative dispatcher strict-scope PASS:520 other production files byte-identical to actualda038dee; exact reviewed index/engine patches/cache/delegation preserved.
- Immediately preceding5dd run on byte-identical runtime/models: reading35, sharedwallet14,55model14 and reliable-restore33 all PASS, including238 inline syntax blocks. No model/runtime files changed inddf.
- Fresh independent browser sequence against the cumulative worktree on own8136 server: corrected reading4/4 PASS; recovery4/4 PASS, Chromium/WebKit x320/430. One browser at a time, disposable synthetic profiles only. Browser source and runtime bytes are identical between5dd start andddf completion.
- Recovery verified interrupted completion+4 once, reload suppression, legacy230coins, wheel ownership, canceled reset, injected-save failure preservation, confirmed reset and Names resume/mastery/purchased-help preservation. Final WebKit430 reset timings measured cancellation2481ms and confirmation1390ms; do not repeat an earlier blanket sub1.4second timing claim for this run. Functional assertions pass; no physical responsiveness acceptance claimed.
- Reading verified actual normal award/spend six-journal-event behavior remains writable, immediate writer persistence plus bounded exact observer propagation, actual file restore/reload/collections/wallet and stale-reader protection. The strengthened synchronization test does not weaken persistence requirements.
- Independent byte comparison verifies recovered engine/cache/recoverytest identical to previously reviewedc3ddda6, corrected guard/save/teaching identical to4d91a486. Exact HTML diff is limited to reviewed Names behavior and recovery cache. Core/audio/art/persistence/reward preservation is enforced by strict cumulative gate.

Remaining promotion gates: exactddf hostedCI must complete successfully; certify actual publishedPR32 behavior before next promotion; the owner has already granted conditional LIVE merge/deployment authorization for PR31–33; no additional owner approval is required once the remaining CI/hosted gates pass. After authorizedPR33 merge verify actual merge/deployedSHA, Pages result, published bytes/loaders/cache chain, then hosted teaching/reading/recovery/wallet regression with synthetic profiles and rollback checkpoint/path retained. Parent reportsPR32 Pages success and64selected published matches plus local native55matrixPASS; these are attributed parent evidence, not reviewer-run hosted verification. Accepted physicaliPhone/Safari, physicalaudio and knownFamilyTriviaoverlap deferrals remain open and are neither passes nor blanket blockers. No Stage3–5 or DidYouKnow scope approved.


Authorization clarification: owner conditional merge/deployment authorization for PR31–33 is already granted. No further owner authorization is required when the remaining exact-head CI and hosted verification gates pass. References above to owner-specific authorization describe the standing authorization condition, not a request for another approval. Stages3–5 remain unauthorized.

## Superseding final PR33 exact-head review — 0aa67274

APPROVE exact0aa67274ca57dc8a0d5d9ce2c0f7a60f0db39141. This supersedesddf approval for the current candidate. No unresolved code/test/scope blocker found. Parent identified a current cumulative full-Story CI failure after gameplay tests: preservation still compared candidate backupAPI2.2.0-live-reading against pre-reading baseline2.1.0-live. This failure was real and required correction; earlier approval did not certify that incomplete CI run.

Independent actual diffddf→0aa confirms only qa_release_preservation.cjs, its strict-manifest allowance and explanatory docs/count changed. Runtime, browser suite bytes and workflow checks are unchanged. The test correction asserts candidate exact2.2.0-live-reading and baseline exact2.1.0-live; proves reading format/version1, exact nine-key set, successful dryRun reading inclusion and reliable-restore-v3. It then normalizes only version in the comparison. Full backup methods/binding/source plus existing modes/audio/settings/ownership/checkpoint/reveal-failure comparisons remain. This is an explicit accepted feature-contract difference, not general weakening or ignoring backups.

Independent verification on exact0aa:
- Strict cumulative scope PASS519 unchanged production files; clean worktree, syntax and git diff --check PASS.
- Independently executed complete qa_release_preservation.cjs with candidate8136 against actual f914a311a1913704ce4a6c0cb5e3149b3704939f baseline8137, fresh synthetic browser contexts. Exit0 PASS: mode/audio/settings/save preservation across two profiles; delayed-registration and corrupt-primary checkpoint reads; Episode13 and14 failed-reveal-checkpoint receipt/no-reward checks. Actual observed API versions2.1.0-live/2.2.0-live-reading. No backup import/restore performed. Full raw evidence /tmp/independent-final-story-preservation.log.
- Earlier fresh independent cumulative reading4/4 and recovery4/4,35/14/14/33 models remain applicable by exact unchanged runtime/test bytes. No new browser rerun required beyond the directly corrected preservation suite.

Owner has already granted conditional PR31–33 merge/deployment authorization. No additional owner approval is required once exact0aaCI and remaining hosted verification gates pass. Approval here is independent technical review; hosted32 certification and exactnewheadCI remain gates before33promotion, followed by published mergedSHA/bytes/cache/runtime verification. Accepted physical-device/audio/knownFamilyoverlap deferrals persist as open, not passed. Stages3–5 and DidYouKnow implementation remain outside authorization.

## Current Family WebKit CI failure investigation — pending classification

0aaCI reports real correct-answer tap intercepted by bu35-inline-score for Isaiah65:21–23 question (BU34_BANK.promise[12], correctD “People will enjoy what they build and grow rather than see others take the benefits.”). This is a current failed gate, not retrospectively passed. No forced input, runtime layout edit or assertion removal authorized/performed by reviewer.

Independent comparative setup verifies reviewed4d baseline tree equals actualda038 merge tree and Family/native-core runtime bytes equal0aa candidate. However byte equality alone is insufficient to certify the exact failing rendered state as the accepted preexisting overlap deferral.

Independent probes in disposable WebKit profiles:
- Simplified native question fixture: baseline32 and candidate33 at320/430 all realD taps succeed.
- Faithful full mixed reading/beyond/Relay/prediction/native backup restore+reload path and two-replay reward fixture: baseline32 at320/430 succeeds, including exactIsaiah question on both replay1 turns, real taps, original completion/replay rewards/ownership/settings/oldtrail checks. A short real native Genesis question was pinned on replay0 to reach replay1 deterministically; no engine/handler replacement.
- At320 exactIsaiah D rect y431.6875,height61; at430 y464.5625,height46, with center hit actual answer button. Does not reproduce reported CI interception locally.

Evidence: /tmp/independent-family-overlap-evidence.json, /tmp/independent-family-replay-route.cjs, /tmp/independent-family-replay-baseline.log. Same full-route candidate comparison running. Existing approval is technical exact-code approval subject to remainingCI/hosted gates; this specific gate is not yet satisfied or independently classified as accepted deferral. Recommend preserve failure evidence and obtain comparable baseline/candidate state on same CI environment if local renders continue passing. Deterministic reward fixture is reasonable for reward logic only if separately retain exact long-answer regression evidence; it cannot by itself prove this failure preexisting or turn input coverage into a pass.
Independent same faithful full-route candidate33 comparison finished PASS WebKit320/430 with identical exactIsaiah D geometry/hit and original rewards/replay/settings/ownership/oldTrail assertions. Evidence /tmp/independent-family-replay-candidate.log. No new runtime regression reproduced; specific CI interception remains unclassified independently, not declared passed or accepted merely because local cases pass.

### Diagnostic unchanged CI rerun assessment

No objection to one unchanged failed-job rerun on exact0aa. This preserves actual real taps, random native content and all original assertions; it does not bypass input or pin away the failed case. Retain original failed job/artifact (parent reports /tmp/ci0aa-family-rewards/fresh-release/webkit-320-finish.png proves first replay finished), local comparative evidence and explicit unclassified intermittent interception risk. Repeated failure or new material regression evidence means hold33. If unchanged rerun and every remaining gate pass, reviewer will assess release eligibility on complete evidence without calling specific original failure proven accepted baseline overlap. No release assessment issued yet; current0aa code approval remains subject to gates.
