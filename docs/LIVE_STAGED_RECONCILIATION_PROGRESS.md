# Staged TEST-to-LIVE reconciliation — current release checkpoint

Updated December 3, 2026. Verified LIVE is **cd8c83ded288afed121ef9d3e68dda745858bdf2**. TEST main remains62407b9be1be2fdd501e0a6f0aa80d080472ae96. The owner authorized controlled promotion of PRs31–33 after independent review and preservation gates; all three are now deployed. **Stages3–5 are not authorized for LIVE deployment.** No blanket TEST merge, actual owner data access/reset/import or unrelated feature work occurred.

The [complete original path/field inventory](TEST_TO_LIVE_RECONCILIATION_2026-12-02.md) and its1134-path/742-rename-aware comparison remain pinned historical evidence. This document records subsequent dispositions; do not rerun released work or assume the historical outstanding list is current.

## Released candidates and recoverable code checkpoints

| PR | Reviewed head → exact deployed merge | Raw candidate CI | Independent disposition |
| --- | --- | --- | --- |
| [31 teaching](https://github.com/basilejoseph325-jpg/Story-Trails/pull/31) |6569924 → **567ef128456bf073df7ac4be0cfc939e1c3964a7** |17/17 PASS|APPROVE actual source/behavior; hosted verified. Rehoboth “Broad Places” explanation/third hint and food-provision teaching precision.|
| [32 separate reading backups](https://github.com/basilejoseph325-jpg/Story-Trails/pull/32) |corrected4d91a486 → **da038deead189ee9e88642c1ea35b4ed484e8585**|20/20 PASS|Original1e4b6e3 REJECT; normal wallet transactions froze Books. Never deployed. Corrected entry-aware guard independently re-reviewed and APPROVED.|
| [33 recovery/resume](https://github.com/basilejoseph325-jpg/Story-Trails/pull/33) |0aa67274 → **cd8c83ded288afed121ef9d3e68dda745858bdf2**|**27 PASS,1 FAILED**|APPROVE promotion;27/27 nondeferred gates passed. Failed WebKit rewards check remains failed due independently reproduced, explicitly accepted existing Trivia overlap. Not an all-green claim.|

Before each merge, remote main/head and fresh checkpoint were verified. PR31 preceded33;32 reconciled onto actual567ef128 and33 onto actualda038dee. Merge trees match reviewed candidates; no admin/protection bypass. Recovery refs:

- checkpoint/live-before-teaching-20261203 →86411fb76d1856b2c481847ebac1d1a08de051d7.
- checkpoint/live-before-reading-backup-20261203 →567ef128456bf073df7ac4be0cfc939e1c3964a7.
- checkpoint/live-before-recovery-resume-20261203 →da038deead189ee9e88642c1ea35b4ed484e8585.
- Earlier staged/reconciliation checkpoints remain. Rejected reading1e4b6e3 and original recoveryc3ddda6 are separately preserved in candidate checkpoints. These refs preserve code, not copies of player data.

## Implementation and verification

Reading backups extend the existing production v2 coordinator, not TEST's coordinator: optional format/versioned nine-key section covers four Books guides' bookmarks/completion and Daily saved/read/shared collections. Bounded validation, integrity hash, expected-value transaction, rollback, startup crash recovery and stale-reader freeze remain. Older v1/v2 backups preserve current reading state; explicit empty slots restore empty. Normal native awards/spending no longer falsely freeze open Books readers. Independent35-model/four-browser/21-extra-guard-probe verification passed.

Recovery uses existing native completion/receipt paths to finish a persisted last-word checkpoint exactly once; defers map reset until touch dispatch ends, keeps cancel behavior and restores memory on failed save. Behind the Name resumes unfinished groups and replays mastered groups without stale wrong feedback, retaining IDs/mastery/purchased hints/other positions. The strict cumulative boundary protects519 other production files and exact two wheel-engine patches/index/cache/delegation changes. Existing wallet, Points,55 levels, released Genesis/art, Family/Noah, audio/settings, entitlements and reward/restore protections are preserved.

Relevant candidate verification: wallet14,55-level-save14,restore33,reading35 models PASS; recovery4/4,reading4/4,24 real Chromium CDP swipe→tap pairs,20 native51–55 playthroughs with old50/all55 restore/replay checks, full201-Story-discovery play at320/430, Family mixed/scoring/restore and original preservation/audio suites ran. Source/rendering/browser checks are not independent biblical approval of pending Story copy.

Current failures were investigated rather than called historical passes. The reading-only scope became invalid after stacking; workflows now select the latest strict cumulative gate, preserving historical assertions. Exact backup API2.2/nine-key/schema/dryRun/safety is asserted before normalizing only the intentional version difference against old2.1; methods/binding/source/settings/modes remain compared. Cross-renderer bookmark propagation waits are bounded and add immediate writer persistence checks. Relay-card mount awaits a bounded animation frame while retaining exactly-one/no-home-duplicate assertions. No forced taps/input shortcuts or reward assertions removed. Six unfinished superseded-head CI runs were cancelled; cancellations are not passes. The proposed unchanged failed-job rerun was withdrawn before any rerun request once the existing Trivia defect was independently proved; no retry-for-green.

## Actual published verification

| Release | Exact Pages run | Published evidence |
| --- | --- | --- |
|567ef128|47206309884 SUCCESS|63 selected files and plain root/index match; hosted teaching4/wallet4 plus daily/seal/hint/single-writer PASS.|
|da038dee|47212653688 SUCCESS|64 selected files and plain root/index match; hosted reading4/wallet4/teaching4 and preservation PASS; all six published Books workflows PASS.|
|cd8c83de|47219571946 SUCCESS|64 selected files and plain root/index match; independent19 targets plus five versioned recovery-cache requests match. All five published-site workflows PASS. Hosted teaching4,reading4,recovery4,wallet4 plus daily/seal/hint rollback/paid recovery/single-writer,24 real Chromium touch pairs, modes/audio/settings/purchase/checkpoint preservation PASS. Extra hosted Family mixed suite FAILED at existing long-answer overlap; not a pass.|

Evidence: [independent findings and approvals](reconciliation-20261202/releases/independent-release-review.md), [teaching deployment](reconciliation-20261202/releases/teaching-deployment.json), [reading deployment](reconciliation-20261202/releases/reading-deployment.json), [recovery deployment](reconciliation-20261202/releases/recovery-deployment.json). All browser profiles and restored files were synthetic/disposable; no actual owner progress, balance or backup was manipulated.

## Retained failures and accepted final-QA deferrals

- Raw PR33 WebKit rewards job144638475492 FAILED: Isaiah65 long correctD intercepted by inline score panel at320. Root and independent own probes reproduced identical baseline32/candidate33 behavior with ordinary DejaVuSans/Serif fallback fonts; both430 pass. Default Cloud OpenAI Sans/NotoSerif had masked it. No product CSS/font scaling changed.
- Extra hosted Family suite FAILED in Chromium320 on a John11 long answer. Independent baseline32 versus actualpublished33 probes reproduce identical y491.4375/height88/score-panel interception; both430 pass. A final public probe used the known-proxy-SPKI wrapper, without broad TLS bypass. Same accepted existing defect, no new33 regression or rollback warranted. Do not claim all Family/mobile/layout checks pass.
- Five historical TEST marker failures remain in the original audit, not relabeled as passed. They are distinct from corrected current-candidate scope/version/timing checks.
- Physical iPhone/Safari acceptance and physical audio review remain explicitly accepted/deferred to comprehensive final cross-device QA. No new physical-device acceptance was performed. Earlier owner's Samsung Family acceptance remains historical, not exhaustive acceptance of this release.

## Stage3 review checkpoint — independent editorial approved; candidate testing underway

The [current full-context reviewer packet](reconciliation-20261202/story-editorial-current-review-packet.json) is refreshed from **actual publishedcd8c83de**,135 effective static banks. It asserts all12 released A teaching fields match TEST and all400 pending B rows retain their original LIVE before-values.121/135 banks match; remaining408 canonical fields are **400 pending Story B plus8 intentional release-metadata E**. Those8 should not be blindly promoted. [Current parity/disposition evidence](reconciliation-20261202/releases/native-progress-after-recovery.json).

Review scope:383 discovery fields,8 chapter endings and9 contextual-hint maps, across161 remaining discovery contexts/17 older chapters (the previously counted162 included now-released Rehoboth g10-d06, which is explicitly excluded rather than reviewed again). Packet includes full before/candidate narration/questions/answers/hints/explanations/references/word-wheel context and historical official-source notes. Those notes are not new independent source verification. Do not redo released12 A corrections or released Genesis12–14.

Independent editorial gate is now **APPROVED**, tied to artifact SHA256 `aa900933d3210a673d0cd6f1be4268114a754dc18c04c4ff30c0bccc6dfdf505`. A separate reviewer retrieved57 official NWT/JW.org/Insight sources, reviewed all400 pending fields/161 full contexts/8 endings/9 maps, initially required corrections, and independently re-reviewed34 corrected fields. Full individual/source decisions are preserved in [Story-Trails draft PR34](https://github.com/basilejoseph325-jpg/Story-Trails/pull/34), `docs/stage3/editorial/`. Source approval is separate from runtime readiness. Independent actual-browser parity subsequently passed434/434 field values,161/161 contexts and42/42 protected comparisons including released Genesis12–14 and Rehoboth.

Candidate [Story-Trails PR34](https://github.com/basilejoseph325-jpg/Story-Trails/pull/34) is now at `5b31c93dd041cbecec7233001da9986f134388dc`; runtime fixes are in37c3b8e and final runtime files are byte-identical. Fresh verified checkpoint `checkpoint/live-before-story-stage3-20261204` remains on unchanged LIVEcd8.407 exact source spans;524 other production files remain byte-identical under the final stricter gate. Production shared wallet, v2.2 reading backups, Word Trails/reset/Names, Family/Noah, Genesis12–14/art and audio remain protected.

Implementation found/fixed three genuine issues without weakening the gameplay assertions: native reward helper returned true after protected-write rejection (Story now requires saved discovery/bonus receipts); WebKit finishing touch could activate newly rendered Next (release/click handoff now requires a fresh Next gesture); hint normalization added unnecessary zero counters to old sparse saves (exact sparse shape now preserved). Regression version handling validates both the released2.2 reading-backup contract and historical2.1 rather than assuming every baseline is old.

Local gates: wallet14,55-level model14,reading35,restore33 PASS. Full201-discovery/20-ending traversal at320/430 in both engines, exact discovery/chapter rewards, first-discovery replay in every chapter; all201 help purchases per profile; failed writes, durable hint recovery, reveal-once, bonus retry, corrupt JSON, low balance, original-engine failures, current2.2 roundtrip and mode/audio/settings/checkpoint preservation pass. Actual touchscreen taps run in both engines; Chromium additionally passes real CDP swipe→fresh Next at320/430. Independent content parity was repeated after runtime fixes:434/434 fields,161/161 contexts,42/42 protected comparisons.

Final CI for5b31c93 is still running; see PR34's exact check records. Earlier17c22f5 WebKit-touch and sparse-save jobs genuinely failed and were corrected, not relabeled historical. No final all-green/release claim until the remaining checks finish. PR34 stays DRAFT; no Stage3 merge/deployment authorization.

Additional visual limitation: settled WebKit320 Genesis7 wheel clipping is **byte-identical to LIVEcd8**, SHA2561ff8cb7…; [paired screenshots and methodology](reconciliation-20261202/stage3-visual/README.md). This is newly documented baseline risk requiring final-QA/Stage5 triage, not a new regression, a passed layout test or an automatically accepted deferral. Button-only geometry assertions do not certify non-button wheel letters. No unrelated CSS change was made.

## Remaining promotion inventory and boundaries

- Stage4 production-compatible Return Challenge/Power-Up Shop extensions remain queued after Story-helper compatibility and review. Bound inventory/receipt validation, rollback/restore and duplicate prevention. Preserve existing Books access: do not newly lock/resell an existing entitlement with TEST's180-token Books gate. No TEST credit/inventory conversion or competing wallet; surface unresolved payout/ownership decisions before activation.
- Stage5 approved-only presentation/usability catch-up remains queued. Preserve LIVE short-height Word Builder safety, accepted masks/hero paths, input authority and audio ownership. Exclude unapproved November3 banner experiment, paused TreasureQuest/DiscoveryHall, obsolete SVG prototypes, developer tools/grants and obsolete Genesis drafts. Do not blanket-copy TEST or replace newer LIVE fixes.
- Story Adventure **Did You Know?** remains a future development initiative only: no prompts, UI, narration, rewards, assets or engine hooks implemented.

## Resume checklist

- [x] Independently review31/32/33; correct real blockers and re-review exact heads.
- [x] Preserve verified recovery refs; reconcile sequentially against actual LIVE; deploy only authorized31–33.
- [x] Verify exact Pages merges, published bytes/cache/plain entries and hosted behavior; retain known failures transparently.
- [x] Refresh permanent inventory/tracker and Stage3 full-context packet against deployedcd8c83de.
- [x] Independent biblical/editorial signoff on400 pending B rows plus34 independently re-reviewed corrections.
- [x] Separate Stage3 draft candidate PR34 and verified recovery checkpoint.
- [ ] Complete Stage3 runtime/regression verification and review; then Stage4 economy/ownership and Stage5 approved-only candidates.
- [ ] Final comprehensive cross-device QA: accepted Trivia overlap, physical iPhone/Safari/audio and any newly identified regression.
