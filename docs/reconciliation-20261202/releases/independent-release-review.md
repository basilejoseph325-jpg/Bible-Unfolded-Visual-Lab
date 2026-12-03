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
