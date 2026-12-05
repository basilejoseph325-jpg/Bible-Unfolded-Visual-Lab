# Independent integrated review

Disposition: **REJECT** exact candidate `64731a07453d5f2768e39f382edd73eba002254b`, compared with LIVE `d7dd8b51e79c2b04dc1884b821ac0d84e417f00b`. No merge or deployment performed; candidate files were not edited.

## Blocking finding: failed Mastery locks remaining questions

A wrong first attempt correctly ends Mastery. The same native quiz still permits correcting that question and advancing, but the next question cannot be answered, including correctly. This prevents the advertised continuing practice. Reproduction uses real Chromium320 touch UI with disposable profile: unlock Mastery, start, choose wrong answer, choose correct answer on the same question, confirm feedback, then choose correct answer on next question. Before and after the last tap, step=1 and answered=false; toast is “Unable to update lives”. See `adversarial.log`, `adversarial.cjs`, and `failed-mastery-blocks-practice.png`.

Code cause: `return-challenge-eligibility-core-v1.js:40` requires `m.active` for `bound`, line49 sets it false on wrong, and line42 then treats the still-current same id/session as stale. `live-return-challenge-v1.js:52` (beforeNativeAnswer) throws on stale and native lives capture prevents the answer. Current UI says “You can keep learning or start again”; docs require always available practice. Ended current runs should remain playable without resuming/paying Mastery, while superseded/detached sessions must remain protected.

## Verification

Independently executed supplied models: 42 eligibility,20 Mastery,33 backup/crash models pass. Bounded build check passes all20 patches; scope gate passes566 baseline files unchanged. Reviewed actual core, UI adapter, lives adapter, coordinator changes, build patches, changed assertions and native browser tests. Existing tests cover wrong core state but omit native continuing play after wrong Mastery, explaining this missed integration defect.

Independent full Chromium320/430 native suite completed successfully (exit0), recorded separately in `browser.log`/`browser.json`. Existing regression models independently pass: shared14, Stage4 backup27, reading35, economy26, WordTrails14. The custom adversarial failure independently blocks approval even if that suite passes. Parent is informed for correction and exact-SHA re-review.
