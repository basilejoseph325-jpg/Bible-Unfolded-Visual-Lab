# Stage5 controlled LIVE promotion — published and verified

Owner directly authorized draft transition, merge and LIVE deployment of exact
independently approved `aaa9a5cd0c2aa3b2db8d501f8c65e92c0df12652`.
Prior assistant-handoff authorization rejection is retained historically but is
superseded by this direct owner instruction. No bypass was used.

PR37 merged as **a4c847574a5911473b6be81f47022e0ac409e320**. The two trees are exactly
`d9c73a655f84344cb55fb43a0cccb93335c8b4aa`. Current main and reviewed head/base,
38/38 exact-head successful checks and remote recovery ref were reconfirmed before
merging. Before checkpoint `checkpoint/live-before-stage5-promotion-20261205`
->ef13281d; published checkpoint `checkpoint/live-stage5-published-20261205`
->a4c8475. Both read back remotely.

Pages47556244364 **SUCCESS** for exact merge SHA. All five normal production
verification workflows SUCCESS.93 critical published file/cache targets plus plain
root/index exactly match;44 active index/cache dependency URLs match, including
root→caption→Word Trails bootstrap→shell→iframe→HUD CSS with Stage5 version pin.
[Published bytes](published-files.json), [cache URLs](active-cache-urls.json),
[Pages/production runs](pages-and-production-runs.json).

## Hosted regression status

**COMPLETE: all22 current hosted suite/diagnostic executions PASS.** Two initial executions remain FAILED, separately classified and preserved: presentation
readiness and the Daily smoke browser-launch certificate configuration. No retry-for-green. All tests use disposable synthetic
profiles; no owner progress, actual backups or player wallet data is accessed.

Initial presentation execution FAILED because the test read static HTML #points60
at interactive readiness before the iframe's deferred scripts initialized the
shared wallet. Real published probe: interactive60→load complete1575, matching
unchanged parent1575. Exact pre-release ef13281d with a1500ms response delay (original
script bytes untouched) reproduces the same60→1575. Independent reviewer examined
source and maintained wallet test helper: classify as test-readiness race, no new
material wallet regression established. Add only native iframe waitForLoadState
load before the unchanged exact assertions, matching maintained launch helper.
No expected-value wait, forced input, response shortcut, retry-for-green or app
change. Original failure remains FAILED and preserved; corrected four-profile run now PASS.
[Independent assessment](independent-readiness-assessment.md), [original failure](initial-presentation-failure.log),
[hosted probe](hosted-readiness-probe.log), [baseline latency probe](baseline-readiness-probe.log),
[configuration-only wrapper](hosted-presentation-readiness-wrapper.cjs).

Hosted suites cover Stage5 four profiles; native Return/Mastery/Power-Ups;201Story/
20endings, help/fault/reveal/replay; wallet/reading/recovery/backup/resilience;
Word Trails55 and touch diagnostic; Family setup/continuity/Relay/social/rewards;
Daily60/33Crosswords; production modes/audio/settings; interrupted Mastery journals.
At most two local browser processes run concurrently. Stop new suites on unexplained
failure and investigate; no assertion weakening. [All22 current execution results](hosted-current-results.json), [retained failures](hosted-retained-failures.json) and [before-resume results](hosted-before-resume-results.json)
and complete logs are retained. No application or source assertion was changed
after publication. All201Story/20ending traversals and all201help/fault cases pass
both engines at320/430. Reading, wallet, rewards, old50/all55 saves, Family, full
restore/corruption/crash/stale-page recovery and10interrupted Mastery journal
boundaries with repeated reloads pass. Native settings/audio API behavior matches
the previous ef13281d baseline; physical listening is not certified.

## Reconciliation closure

[Original group/path/asset accounting](../stage5-promotion/README.md) remains the
provisional historical pre-promotion record. Updated full current tree comparison:
1,212 paths,1,020 TEST files,603 LIVE files;361 exact-path byte matches,50 changed,
609 TEST-only,192 LIVE-only. [Current paths](current-paths.csv),
[summary](current-path-summary.json). Byte inequality is not missing functionality:
environment/tools/docs, superseded variants and newer production protections remain
intentional. Final semantic ledger and [approved reconciliation closure](CLOSURE.md) are
complete after successful hosted regression. No excluded TEST prototypes/tools/art or developer grant imported.

Physical iPhone/Safari and physical audio remain deferred/not passed. Known Trivia
overlap, intermittent Word Trails touch observation and historical failures remain
unresolved. Mastery issuance/local-clock limitations remain for future economy review.
Historical Trivia PR1 independent relevance/retarget decision remains open.
Did You Know? remains future requirements/planning only; no implementation.


## Final release and acceptance boundary

Remote LIVE head and before/after checkpoints reconfirmed; source working tree
clean. Exactly approved tree published; no actual player data accessed/manipulated.
The automated source/browser release gates passed; accepted physical/Trivia/touch/
clock limitations remain as documented, not passed or fixed. No new material
regression established. The known pre-load static60 placeholder also predates the
release (same original script bytes); its transient visibility is documented, not
claimed fixed by a test wait. Owner-approved promotion sequence is closed with
intentional exclusions; historical Trivia PR1 and future requirements remain.


## Second retained execution failure — Daily/Crosswords launcher

The earlier Daily smoke FAILED before application navigation with
`net::ERR_CERT_AUTHORITY_INVALID`. It selected Chromium through hardcoded
`command -v`, ignoring the configured browser wrapper used by the other hosted
suites. The configuration wrapper verifies identical old/current test bytes,
changes only hosted root URL and `CHROME_BIN` selection, and uses the existing
specific proxy-certificate SPKI configuration, not a blanket TLS exception.
All source/gameplay assertions remain intact. Corrected Daily60/Crosswords33
390/832 and delayed-loader first-tap checks PASS. Independent source/log review
classifies environment browser configuration, not evidence of application regression.
[Assessment](independent-daily-configuration-assessment.md),
[exact wrapper](hosted-daily-configuration-wrapper.cjs),
[original failure](logs/daily-crosswords.log), [corrected log](logs/daily-crosswords-ready.log).

On resume,19 successful final-pool suites and successful native Return were reused;
only this failed-config suite and the previously unstarted interrupted-Mastery
suite were executed. No blind reruns or production changes. All22 applicable
current results are now successful; two initial failed executions remain retained.
The original pool's20/21 count includes the failed launcher and one unstarted
Mastery check; it is not a claim of21 passes. No new merge/deployment occurred
while finishing verification.

Input limits: Chromium Word Trails uses real CDP touch swipes; WebKit uses trusted
touchscreen taps and mouse drag for swipe coverage. The separate Chromium input
diagnostic completed24 real swipe→tap pairs. These passes do not resolve the
original intermittent Word Trails observation or replace physical Safari acceptance.
