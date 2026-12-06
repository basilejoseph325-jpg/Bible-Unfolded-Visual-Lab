# Independent postdeployment verification configuration assessment

**Both reported failures are explained test/baseline configuration failures, not demonstrated new application regressions.** No runtime correction, assertion change, or additional deployment is indicated by these two results. Preserve both original failed rows; the corrected verification runs are separate results.

## Obsolete preservation version expectation

Inspected the actual failed hosted log and baseline-vs-baseline reproduction: both fail identically at `qa_release_preservation.cjs:59`, expecting baseline API `2.1.0-live` but receiving `2.2.0-live-reading`. Independently inspected exactD7 source: `bu-platform-saves-v2.js:549` already exports2.2.0-live-reading. The old test explicitly hardcodes2.1 for its baseline, so D7 cannot satisfy that historical prerequisite, even without the Return release. This is not evidence that the deployed candidate changed an unrelated API version.

Inspected maintained `qa_issue13_regression.cjs` and its reported hosted-vs-D7 log. It validates the precise reading schema and allows the supported baseline versions before comparing unchanged modes/audio/settings/ownership; its existing complete checks pass. The old failed result remains failed, with the current maintained regression recorded separately as passed. No test assertions were edited for these hosted runs.

## Family continuity requires its actual pre-release baseline

Inspected the initial failure: `qa_live_family_continuity.cjs:19` expects the baseline-created game's `experience` to be undefined, but receives `classic`. This assertion occurs entirely in the baseline browser before the test opens the hosted target at line21. Therefore this specific failure cannot establish a hosted-candidate startup or continuity regression.

Independently inspectedD7 `family-worship-gathering-v1.js:132–142`: native Begin already records `experience='classic'` for classic order. D7 is consequently the wrong pre-release baseline for this legacy-save-generation assertion. The unchanged workflow `.github/workflows/qa-live-family-expansion.yml:45` explicitly pins `6f65d62b03293581b3ce9169ac8c48c047fe92ee`; this confirms the intended historical contract, rather than inventing a replacement to bypass the failure.

Read the unchanged-script proper-baseline log: all four Chromium/WebKit320/430 profiles pass genuine legacy-save creation, resume/cancel, money/ownership/Story/Trail preservation, native restore/stale-page freeze and navigation/audio. This is appropriate separate evidence for the intended continuity contract. The initially misconfigured D7-baseline row remains failed.

## Scope and retained limitations

Direct diff confirms these verification scripts and their workflow/assertions are unchanged fromD7 to approved868c24. Independently read `/tmp/return-hosted-regressions.json`: both original failed rows are retained alongside their separately named successful maintained/proper-baseline checks. This assessment is based on source and actual supplied logs, not newly executed browser runs; parent is continuing the remaining hosted matrix. It does not claim that every hosted check passed or independently attest the deployment/file-hash inventory.

Read hosted known-overlap JSON: Bethsaida320 remains blocked by the score panel and430 taps pass, matching the independently reproducedD7/candidate defect documented in final predeployment review. That known accepted defect remains real. Original intermittent Word Trails missed-letter risk and physical-device/audio limitations also remain as previously documented.

Disposition: **no new blocker from these two configuration failures; prior exact868c24 technical approval remains valid under the accepted deferrals.** No code edits, deployment action, or real player data access occurred in this follow-up assessment.
