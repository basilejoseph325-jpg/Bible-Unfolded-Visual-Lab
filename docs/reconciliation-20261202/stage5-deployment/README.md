# Stage5 controlled LIVE promotion — verification in progress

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

**IN PROGRESS. No final success claim yet.** All tests use disposable synthetic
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
change. Original failure remains FAILED and preserved; corrected run must pass.
[Independent assessment](independent-readiness-assessment.md), [original failure](initial-presentation-failure.log),
[hosted probe](hosted-readiness-probe.log), [baseline latency probe](baseline-readiness-probe.log),
[configuration-only wrapper](hosted-presentation-readiness-wrapper.cjs).

Hosted suites cover Stage5 four profiles; native Return/Mastery/Power-Ups;201Story/
20endings, help/fault/reveal/replay; wallet/reading/recovery/backup/resilience;
Word Trails55 and touch diagnostic; Family setup/continuity/Relay/social/rewards;
Daily60/33Crosswords; production modes/audio/settings; interrupted Mastery journals.
At most two local browser processes run concurrently. Stop new suites on unexplained
failure and investigate; no assertion weakening. Final results will be recorded.

## Reconciliation closure

[Original group/path/asset accounting](../stage5-promotion/README.md) remains the
provisional historical pre-promotion record. Updated full current tree comparison:
1,212 paths,1,020 TEST files,603 LIVE files;361 exact-path byte matches,50 changed,
609 TEST-only,192 LIVE-only. [Current paths](current-paths.csv),
[summary](current-path-summary.json). Byte inequality is not missing functionality:
environment/tools/docs, superseded variants and newer production protections remain
intentional. Final semantic ledger update and closure follow successful hosted
regression. No excluded TEST prototypes/tools/art or developer grant imported.

Physical iPhone/Safari and physical audio remain deferred/not passed. Known Trivia
overlap, intermittent Word Trails touch observation and historical failures remain
unresolved. Mastery issuance/local-clock limitations remain for future economy review.
Historical Trivia PR1 independent relevance/retarget decision remains open.
Did You Know? remains future requirements/planning only; no implementation.
