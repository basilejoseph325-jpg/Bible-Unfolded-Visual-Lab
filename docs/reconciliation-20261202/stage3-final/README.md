# Stage3 final candidate — ready for independent technical review

[Story-Trails draft PR34](https://github.com/basilejoseph325-jpg/Story-Trails/pull/34) is saved at **e8d98273c5a8df1eb0051f0c19a7143b3f2cf85f**. All26 final CI checks PASS, with no pending/failed checks. Exact records are in [CI evidence](ci-results-e8d9827.json); [every changed file](candidate-files.txt).

No merge/deployment performed or authorized. LIVE main and latest successful published Pages build remain **cd8c83ded288afed121ef9d3e68dda745858bdf2**. Verified recovery ref `checkpoint/live-before-story-stage3-20261204` points to that same baseline. No actual player profile, balance, progress or backup was accessed/imported/reset.

## Independent content gate

All400 original pending fields/161 full discovery contexts/8 endings/9 maps (84 members) independently reviewed against57 freshly retrieved official NWT2013/JW.org/Insight sources. The original packet required corrections. All34 corrections independently re-reviewed and APPROVED in immutable artifact SHA256`aa900933d3210a673d0cd6f1be4268114a754dc18c04c4ff30c0bccc6dfdf505`. Full individual/source ledgers are in PR34, `docs/stage3/editorial/`.

The separate reviewer repeated actual post-loader Chromium captures at the exact final e8d9827 head: **434/434 field comparisons,161/161 contexts,42/42 protected Rehoboth/Genesis12–14 comparisons PASS**, zero mismatches. [Final verdict](INDEPENDENT_RUNTIME_PARITY.md), [full parity evidence](independent-runtime-parity-e8d9827.json), SHA256`9912ea85a7b232bc0cc69ef7db1b6b7bec21fa17355d9c5764948661fd9549bc`. That is independent content/source signoff and preservation, not self-issued release approval or physical certification.

## Selective implementation

407 bounded native-core patches;524 other production files byte-identical. Rebuild/scope gates prove all remaining decoded-core bytes unchanged. Only approved Story content/helpers plus necessary cache, ending, compatibility, guided-letter CSS and regression support changed. Existing LIVE wallet authority, Points/token separation, entitlements, paired writes, backup2.2,55 levels, Family/Noah, progress, audio and artwork remain. No blanket TEST merge or competing currency. Existing inline Story completion audio's45,513 bytes compare exactly with production (SHA256`f87723d7481cf8861405fb371c7c67ed557f36370ca0f8d294b9366ced5a9e36`).

Confirmed fixes: paid-help receipt/debit consistency and checkpoint recovery; reveal/reward duplicate protection; Story callers now verify saved rewards because original helper returns true on rejected writes; completion retry preserves bonuses; sparse existing hint snapshots preserved; modal/Scripture cleanup and compound references; native menu resume/restart; approved Genesis10/11 ending-art reuse.

Touch defects were investigated with actual input. WebKit could send finishing touch to newly rendered Next; completion now waits for release and consumes that click. Chromium could deliver fresh pointerdown/up after a swipe without any compatibility click, persisting after1500ms. Story Next controls now accept a trusted same-control touch release, retain mouse/keyboard click activation and consume duplicate clicks. No forced external clicks or removed solve/reward assertions. [24/24 repeated CDP swipe→fresh-touch trials](chromium-touch-next-24-cases.json), alternating320/430, pass. Permanent tests require an observed trusted fresh touch release plus the exact next discovery.

## Actual verification

- Full201 discoveries,20 chapter endings, Chromium/WebKit at320/430: native rendered-control playthrough, exact45Points/10tokens discovery rewards and250Points/60tokens chapter bonuses; first-discovery replay in every chapter without reward farming.
- Every201 discovery's free help,15-token purchase and free reread per profile; additional letter-help receipt recovery, wrong answers, failed authoritative/checkpoint writes, reveal-once, low balances, original-engine award/bonus retry and corrupted-primary JSON recovery. [Chromium](chromium-help-faults-touch.json) / [WebKit](webkit-help-faults-touch.json).
- Actual touchscreen taps in both engines; Chromium real CDP swipes. Released G13/14 native mobile suites additionally cover all24 scenes, wrong/correct answers, complete hint ladders, restart/replay/resume, ending art, actual backups and existing55-level saves.
- Wallet14,55-level compatibility14,reading backups35,reliable restore33 models PASS; existing Family setup/continuity/relay/social/rewards, native wallet/browser, Word Trails/audio, teaching, reading-backup, recovery/Names, safety and preservation regressions PASS in final CI.
- Current-baseline modes/audio/settings/save preservation plus delayed registration and revealed-answer restore protections PASS. Browser tests use disposable data. Automated tests do not prove physical audio quality or physical Safari behavior.

## Failures retained and boundaries

17c22f5 raw checks:27PASS/2FAILED (29total, including3extra verification checks); failures were genuine WebKit touch progression and sparse-save preservation.37c3b8e:26/26PASS, but adding the real Chromium swipe-next test exposed a further real defect at5b31c93 (25PASS/1FAILED). Final e8d9827 fixes it and passes26/26. Failed earlier heads remain failed, not called historical passes; assertions were strengthened with real touch evidence rather than bypassed.

[Newly documented pre-existing WebKit320 wheel clipping](../stage3-visual/README.md) is byte-identical to LIVEcd8. This is not a new Stage3 regression, an automatically accepted deferral or a passed layout check. Button-only bounds assertions do not certify non-button wheel geometry. Separate QA/Stage5 triage remains necessary.

Previously accepted physical iPhone/Safari, physical audio and known Trivia overlap remain deferred/not passed. Historical TEST marker failures are still historical. Stages4–5 and Did You Know are excluded; the latter remains a future initiative only.

**Next decision:** independent technical review of PR34, including the baseline visual finding, then separate explicit merge/deployment authorization. No owner biblical/economic decision remains unresolved within the approved content artifact. No Stage3 LIVE promotion has occurred.

## Final CI check inventory

| Check | Result | Evidence |
| --- | --- | --- |
| mobile (webkit, setup) | PASS | [job144907891049](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668188/job/144907891049) |
| mobile (webkit, relay) | PASS | [job144907891024](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668188/job/144907891024) |
| mobile (webkit, rewards) | PASS | [job144907890957](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668188/job/144907890957) |
| mobile (chromium, continuity) | PASS | [job144907890955](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668188/job/144907890955) |
| mobile (chromium, rewards) | PASS | [job144907890900](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668188/job/144907890900) |
| mobile (webkit, continuity) | PASS | [job144907890892](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668188/job/144907890892) |
| mobile (chromium, setup) | PASS | [job144907890870](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668188/job/144907890870) |
| mobile (chromium, relay) | PASS | [job144907890855](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668188/job/144907890855) |
| mobile (chromium, social) | PASS | [job144907890818](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668188/job/144907890818) |
| mobile (webkit, social) | PASS | [job144907890804](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668188/job/144907890804) |
| browsers (chromium) | PASS | [job144907890381](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668182/job/144907890381) |
| browsers (webkit) | PASS | [job144907890360](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668182/job/144907890360) |
| preservation | PASS | [job144907890337](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668188/job/144907890337) |
| family-menu-relay | PASS | [job144907890219](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668178/job/144907890219) |
| chapter-candidate-compatibility | PASS | [job144907890168](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668151/job/144907890168) |
| story (chromium) | PASS | [job144907890128](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668144/job/144907890128) |
| native-story (webkit) | PASS | [job144907890078](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668217/job/144907890078) |
| native-story (chromium) | PASS | [job144907890039](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668217/job/144907890039) |
| complete-story-regression | PASS | [job144907890029](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668217/job/144907890029) |
| contracts | PASS | [job144907889853](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668182/job/144907889853) |
| story (webkit) | PASS | [job144907889681](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668144/job/144907889681) |
| approved-source | PASS | [job144907889676](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668217/job/144907889676) |
| safety | PASS | [job144907889656](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668151/job/144907889656) |
| selective-word-trails | PASS | [job144907889557](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668152/job/144907889557) |
| selective-live-story | PASS | [job144907889453](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668201/job/144907889453) |
| candidate | PASS | [job144907889388](https://github.com/basilejoseph325-jpg/Story-Trails/actions/runs/47293668191/job/144907889388) |
