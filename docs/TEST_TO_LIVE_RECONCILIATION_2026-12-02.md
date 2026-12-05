# Complete TEST-to-LIVE promotion inventory — December 2, 2026

> Current closure checkpoint: direct-owner-authorized PR37 is published/verified at LIVE **a4c847574a5911473b6be81f47022e0ac409e320**, tree-identical to approvedaaa9a5c. Pages and5production workflows succeeded;93release targets/plain entries and44active URLs match;22current hosted executions PASS. Two initial readiness/environment failures are retained separately. All eligible approved stages1–5 and reading-backup completeness are promoted. [Final semantic closure, classifications and remaining decisions](reconciliation-20261202/stage5-deployment/CLOSURE.md). The dated investigation below is historical, not the current outstanding-work list. Physical/audio/Trivia/touch/history/economy limitations and historical Trivia PR1 remain explicit; Did You Know is future planning only.

**Historical investigation snapshot at LIVE86411fb (December2). No application code, player data, merge or deployment changed during that original investigation.** This supersedes the *outstanding inventory* in the earlier selective Family audit; the old audit remains historical evidence.

## Executive finding

LIVE is much closer to TEST than the old inventory suggested, but the reconciliation is not finished. All 55 Word Trails levels, 33 Bible Crosswords packs, 60 Daily Discovery lessons, four complete Books guides, Genesis Episodes 12–14 and the approved Family expansion are already released. Do not promote them again.

The outstanding work is primarily **older Story content and engine refinements, Behind the Name resume/replay behavior, Word Trails recovery/reset/UI differences, and the two TEST economy extensions**. Some visual differences are redundant or reverse improvements that LIVE must keep. A blanket TEST merge is unsafe.

Two small teaching corrections are ready for a selective candidate: Rehoboth's meaning and the precision of the Genesis food-provision question. Larger groups need the production checks below. A new disposable-save reproduction confirms LIVE misses TEST's fully-solved-board recovery. A separate export-only probe checks auxiliary reader-state backup coverage; see the evidence and risk section. These are findings, not fixes performed in this assignment.

**Inventory coverage:** 523 LIVE files, 1,020 TEST files, **1,134 distinct paths**, 359 byte-identical at the same path; **742 rename-aware difference rows** (578 additions, 81 deletions, 50 modifications, 33 renames, oriented LIVE → TEST). Every difference has a category/group and both Git blob IDs. This is a complete pinned-tree inventory, not a claim that every experimental feature is approved or every sentence received a fresh biblical review.

## Baselines, recovery and method

| Environment | Pinned main / code recovery branch |
| --- | --- |
| TEST | `62407b9be1be2fdd501e0a6f0aa80d080472ae96`; `checkpoint/test-before-reconciliation-20261202` |
| LIVE | `86411fb76d1856b2c481847ebac1d1a08de051d7`; `checkpoint/live-before-reconciliation-20261202` |

Both remote checkpoints were created and read back. The earlier Family checkpoint at `6f65d62` remains available. These are **code checkpoints**, not exports of anyone's browser data. The documentation branch is `audit/test-live-reconciliation-20261202`, based on TEST main. LIVE main is untouched.

Sources: actual pinned Git trees in both directions; decoded five-part native engines; every index diff hunk; differing runtime modules and asset references; repository history and merged PR history; tracker #3 and previous release manifests/source reviews. Compare effective post-loader banks as well as raw files: later scripts override earlier data. Random wheel order is normalized by sorting letters, retaining any missing/extra letters. Derived Family Story arrays are labeled as mirrors, not counted as new chapters.

- [All paths, including identical and LIVE-only](reconciliation-20261202/all-paths.csv)
- [Every rename-aware difference, category and group](reconciliation-20261202/path-differences.csv) / [JSON](reconciliation-20261202/path-differences.json)
- [Runtime change provenance](reconciliation-20261202/runtime-history.json), [TEST PR history](reconciliation-20261202/test-pr-history.json)
- [All changed effective native fields, full before/after values](reconciliation-20261202/content-field-differences.json), [bank fingerprints](reconciliation-20261202/native-bank-parity.json)
- [Decoded core AST differences](reconciliation-20261202/core-ast-changes.json), [changed function bodies](reconciliation-20261202/core-functions.diff), [every index hunk](reconciliation-20261202/index.diff)
- [Asset-by-asset dispositions](reconciliation-20261202/asset-dispositions.json); literal-reference searches are a heuristic, not proof of reachability. In particular, obsolete `v1` images must not be confused with active `v4/v5/v6` paths sharing a basename.

## Categories and complete functional inventory

A = completed and verified, ready for selective promotion review. B = completed, needs further production verification. C = incomplete/experimental. D = explicitly deferred, paused or superseded. E = intentional environment/history difference; exclude. F = conflict, regression or data-integrity risk. A file may contain multiple groups; its primary path category is **not permission to copy the file**. The field ledger and this table provide the finer distinctions.

| Group | Category / outstanding difference | Verification, dependencies and disposition |
| --- | --- | --- |
| **G01 Story educational/editorial content** | **A component / B remainder.** Wording, references, narration, contextual hints and explanations differ for **162 discoveries across 17 older chapters**: 84 early discoveries and 78 later scenes. No new chapters or changed modern wheel answers. Includes Rehoboth, Bethel's name, Isaac/Ishmael burying Abraham, Sodom's influence, name/decision explanations, Exodus hints and eight chapter-specific endings. | The field ledger records every changed field, not representative samples only. Earlier item-level source/editorial evidence is in `STORY_ADVENTURE_EDITORIAL_REVIEW.json`, `STORY_ADVENTURE_DISCOVERY_REVIEW_2026-11-15.json` and PR #21. Those records explicitly leave independent human acceptance pending; PR #21 has no review comments in the fetched timeline. Fresh rendering/continuity checks pass; do not describe this as a new independent source review of all 162. Early narration requires G02's context renderer to become visible. Family Story/Relay-derived arrays inherit this content; preserve IDs and rotations. |
| **G01a Rehoboth** | **A.** G10 discovery 6 explanation and third hint explicitly teach **“Broad Places.”** The matching chapter explanation also differs (three canonical field rows). | Fresh NWT 2013 Genesis 26:22 and its linked footnote checked on JW.org. Answer `REHOBOTH`, wheel, discovery ID, prices and Scripture target are unchanged. Ready for a small data-only candidate; include the actual effective core entry, not just an unused JSON draft. |
| **G02 Story engine/navigation/assistance** | **B/F.** Confirmed menu Restart; modal/key-handler cleanup and focus return; malformed checkpoint normalization; verified recovery copies; preservation of unknown chapter records; durable hint purchases; revealed-letter visuals/accessible labels; pointer cancel/lost-capture cleanup; wrong-answer sound/reset; idempotent reveals and clear revealed solutions; compound Scripture links; ending copy/art fallback. | AST comparison finds **22 changed top-level blocks**, including data and anonymous patches. Full function/index diffs are supplied. Render all 117 later scenes and free hint/refresh/resume checks pass in both browsers/sizes. Historical complete-player-path checks exist, but a **selective LIVE candidate** must rerun all 201 discoveries/replay/faults and both native engines. Hint debit/receipt writes must use LIVE's paired wallet commit and lock. Recovery sidecar keys match the existing native-key pattern; test validation, export, restore and stale-page freeze explicitly. Never replace packed core wholesale. |
| **G03 Genesis food-provision teaching** | **A.** One Trivia question and its supplemental-bank mirror: clearer choices, explanation/free hint, NWT link and retained research identity. | Fresh Genesis 1:29–30 check: describe what was provided, without implying humans were forbidden other green vegetation. Correct index/IDs remain stable. Nine canonical field rows (the mirror is not a second question). Runtime comparison identifies no other differing questions in the 1,122-question topic bank. Preserve its `researchId` alias when porting. |
| **G04 Behind the Name / People & Names** | **B.** Completed mastery chapters replay from the beginning; unfinished sessions retain their position; stale wrong-answer marks clear on resume/replay while current-attempt feedback still works. | The change is inside `index.html`, easily missed by file-only inventories. Existing Chromium test passes at 390×844 and 832×390, preserving paid hints, mastery and other chapter positions. Needs the same selective port tested on mobile WebKit/320/430 and once-only production rewards. No question-bank addition is required. |
| **G05 Word Builder usability** | **B/F.** Hub removes redundant Solo/Rules copy, moves the existing Rules button, improves hero/cards and full-bleed imagery. Additional banner/scroll alternatives exist. | Inspect callbacks and saved multiplayer turns on a candidate. **LIVE's score CSS additionally contains a short-screen board-height safety fix absent from TEST**; keep it. LIVE uses approved explicit `word-builder-players-*` art paths, while TEST uses generic `hero/panel/scrolls/tiles`. Three are byte-identical renames; hero/mask images differ. These are not blanket-approved new visuals. No rack/scoring/word-bank replacement. |
| **G06 Trivia appearance** | **B/D/E/F.** TEST's extra V4/V6 disabled-neutral/stone paint rules and alternative native/tablet styles; matching V7/press behavior already released. | V7 uniform/press files differ largely by comments/name. Check effective cascade before calling an old V4 hunk an unshipped visual fix. LIVE has its own lives/refill module; TEST uses G08 instead. Keep LIVE's approved mixed-Trivia olive mask and production crop. Earlier V2/V3 SVG surfaces are superseded, not eligible artwork. Known Family Trivia answer overlap stays D, unchanged; no cosmetic fix performed here. |
| **G07 Word Trails recovery, input and UI** | **B/F.** TEST defers reset confirmation until after touch dispatch; restarts map locks; recovers saved-all-words-before-completion state; labels the token HUD; cleans obsolete selector comparison UI. | All **55 levels / 284 grid words**, discovery banks, Set-valued bonus banks and seals are exactly equal. The recovery gap is reproduced in both engines at 320px: TEST shows completion, LIVE stays at `4 / 4` with no completion dialog. **Keep LIVE's authoritative pointerup tap fix**, parent hint ownership/recovery, read-only guard, receipt reconciliation and native Trail writes. TEST still contains obsolete separate-test-coin menu copy and standalone reset/coin paths: do not copy those. LIVE shared-audio preference behavior differs intentionally. Fresh production-candidate reset/cancel/confirm/swipe→tap and interrupted-completion exactly-once tests are required. |
| **G08 Return Challenge / James return loop** | **B/F.** Streak pot/banking, lives/refill, insurance, Books unlock, collectible/profile purchases and mastery/achievement flow are implemented in TEST. | Existing real-browser checks pass at 390×705 and 832×384 for Books/cards/streak/bank/lives/insurance/mastery/persistence. The fresh module reads the same 60-token native balance; no trial-coin conversion. LIVE has a simpler lives implementation. Port only after defining compatible ownership/life state, one-time payouts and production save/backup validators. Do not newly lock a LIVE Books feature already accessible to the owner, sell an existing entitlement again, import TEST balances or overwrite LIVE life timers. |
| **G09 native Power-Up Shop** | **B/F.** Purchase/use 50/50, shield and Story letter lens; achievement gift; stock display and boost icon. | Existing browser checks pass at 390×705 and 832×384. Shared-wallet model passes low funds, failed-write rollback, negative Points, stock continuity and once-only free boost. TEST wallet embeds `buNativeBoostState`; LIVE has no corresponding explicit inventory validator. Candidate needs inventory/receipt/restore/fault schema tests and compatibility with G08 lives and G02 hints. No new currency and no free TEST inventory grant to production. |
| **G10 Bible Books / reader / Levels entry** | **E/F; legacy preview C.** All four guide bodies are already equal, **116 parts covering 153 Bible chapters**. Only status labels differ in the JSON. Shelf has 66 entries in both; remaining 62 guides are unfinished in both, not missing TEST promotions. | Checked complete continuous chapter coverage and JW.org destinations, plus browser shelf/final Genesis section. Preserve LIVE's `buLiveGuideLast/Finished` namespace; TEST uses `buGuideLast/Finished`, its fence/internal-reload marker and paid Books gate. Those are not drop-in QoL improvements. Preserve LIVE's cinematic CSS import when reconciling TEST's index stylesheet chain. Old overlay `reader.js/.css` and preview redirects are not the active books-v3 reader. |
| **G11 Daily Discovery** | **E; legacy alternatives E/C.** All 60 full lesson objects, Scripture/share links and reflections are exactly equal. Current illustration map matches. | LIVE daily-only selection is intentional; TEST exposes all 60 lessons for editorial inspection and allows comparison query flags. Keep LIVE save/read/share key and future-lesson restriction. Both have early-load tap gates; do not duplicate TEST's additional loader. Legacy quiz/explanation/score assets are not 60 new lessons or new rewards. |
| **G12 Family Worship / social / Relay / Noah** | **E. Already LIVE.** Native mixed Relay, six activities/300 approved prompts plus saved-turn archive, Interactive/Guided setup, conditional Continue/Discard and replacement confirmation. | Eight shared runtime/content files hash-identical, including prompt library, Relay rules/questions, gallery/Noah code and CSS. Gathering/dedicated preview differences are LIVE/TEST branding/cache IDs. PR #30's reviewed production CI/preservation is retained, and the fresh 500-file/47-asset scope gate passes. No duplicate Relay home card, menus or new save slot. Early Story text changes can indirectly improve Family's Story word content (G01); do not replace the social engine. |
| **G13 Genesis 12–14 release wrappers** | **E/F. Already LIVE.** G13/G14 playable data differ only in stale content-status/release-gate metadata, not puzzles/story/art. G12's LIVE save-reader fallback and release cancellation wrappers are production compatibility. | All 24 G13/G14 WebPs match exactly. Native registrations and rendering pass on both heads. Preserve LIVE's ordered loads, restore-cancel handling and `story-adventure-release-compat.js`; TEST's wallet-reload guard is not a substitute. Both old metadata labels predate approval; do not treat them as missing art or current authorization. Ending-art selection must remain tested when G02 changes. |
| **G14 LIVE wallet/rewards/backup authority** | **F. Preserve reverse differences.** `live-shared-wallet-v1.js`, `live-word-trails-economy-v1.js`, LIVE migration, bootstrap/parent delegation and coordinated restore. | Existing 14-case wallet model, 14-case 55-level save model, 33-case restore/failure/recovery model and cumulative 500-file scope pass. TEST's `bu-platform-rewards` delta removes LIVE delegation/startup protection; its save adapter is a different environment. **No TEST backup import and no replacing LIVE's coordinator.** New feature fields require explicit round-trip/validation/fault tests. Auxiliary reader backup coverage finding below is separate from these passing wallet/Trail protections. |
| **G15 TEST fences and migration rehearsals** | **E.** Protected previews, checkpoint practice, consent/transfer demos, old-tab guards, journal/backup candidates and storage-boundary helpers. | Distinguish TEST prototypes from LIVE's released migration. Retain evidence for design/testing; never load these alongside production writers. Existing protected-preview data remains untouched. |
| **G16 Treasure Quest / Discovery Hall** | **D.** Two older experimental engagement/store/treasure systems are retained in files but intentionally not loaded. | TEST banner explicitly says paused after owner playtest feedback; fake store/independent credits must not be resurrected. They are not a missing approved rewards system. Any redesign is outside this assignment. |
| **G17 standalone concepts / unfinished readers** | **C.** Four Scripture Sparks prototype generations, Story Crossword concept, Scholar/sound pages, earlier reader overlay/preview. | Retained demos, not finished normal-menu activities. No promotion without separate scope/approval; no standalone-game expansion initiated. |
| **G18 audio/voices** | **D/E/F.** Story gesture-audio guard explicitly obsolete/not loaded. TEST has a duplicate standalone voice bundle and local-settings isolation, while LIVE preserves native audio/voice ownership. | Core embedded voices/PCM and normal shared audio implementation are equal. `premium-sfx.js` differs only by loader cache naming, not sound content. Do not re-enable old tap/swish overlays, duplicate voices/music or replace LIVE's shared Settings writer with preview-local preferences. Audible physical-device balance remains final QA, not certified here. |
| **G19 assets** | **B/C/D/E/F by asset.** 32 non-code asset difference rows, including aliases, older gallery versions, raw uploads, unused art, mask/hero variants and boost/old-tablet assets. | Every row has its own disposition. The extra Genesis 10 brothers image has no literal current runtime reference: an uploaded file is not a completed integration. Current Story art maps compare equal; do not invent missing scene installs. Approved active Family art and G13/G14 remain equal. No artwork generated/approved here. |
| **G20 history / governing standards** | **E.** 75 document/text difference rows, including LIVE-specific review/manifests absent from TEST. | Preserve source ledgers and review boundaries. Historical “blocked”/“50 levels” statuses do not override later approved LIVE releases. Four complete guide status labels demonstrate why old inventory prose alone is unreliable. Keep the latest Headquarters/addendum writing standard as reference, not a reason to resurrect old release gates. |
| **G21 QA / CI / install scripts** | **E.** 509 tooling difference rows, many TEST-only inspectors/publishers or renamed production checks. | Not 509 missing features. Reuse relevant assertions, adapt URLs/production contracts deliberately; do not import publishers/installers wholesale. Historical five TEST marker failures remain red, separately documented below. |
| **G22 index and loader composition** | **F.** Multiple groups coexist in these files (including G04's otherwise hidden fix). `index-1.html` is a LIVE-only legacy copy, not a missing TEST feature. | Every index hunk is retained. Selective extraction, load-order review, production guard preservation and cache-chain verification are mandatory. Mixed-file replacement is specifically unsafe. |
| **G23 TEST identity / 45,000 grant** | **E.** Banner, explicit developer grant, preview/configuration differences. | Keep TEST-only. No production grant or economy change; no balances reset or combined. |
| **G24 Bible Crosswords** | **E. Already LIVE.** Nine extra Scripture boards/52 answers added to the earlier 24; total 33. | Runtime pack parity is exact. File rename/log wording is not new content. Preserve pack indices and keep this mode separate from Word Trails. |
| **G25 Scholar Research** | **E. Already LIVE.** Separate LIVE bank file versus bundled TEST representation. | All 128 effective questions are equal. Standalone research mockups/styles are not an additional completed native bank. |

### Open drafts and earlier checkpoints

Current open-PR lists are preserved in the evidence folder. These are not all missing TEST features:

| Draft | Reconciliation |
| --- | --- |
| Visual Lab #50 (51–55 content) | Content already incorporated through #65 and released into LIVE; no second level import. |
| Visual Lab #28 (Genesis 13) | Validated content already integrated/released; retained source checkpoint, not a second promotion. |
| Visual Lab #22 / #23 | Obsolete stacked Episode 12/13 drafts; later completed episodes supersede them. Never merge these older branches. |
| Story-Trails #12 | Older G13/G14 release draft; later current-engine release already supplies the approved content/art. Never overwrite current production from this old branch. |
| Visual Lab #1 (native Trivia V2 landing) | **B/F historical candidate, not installed in either pinned main.** Its description records an approved visual layout and an old syntax check, but its added style/renderer is absent from both current indexes. Twenty of 48 meaningful added lines are absent in each. Retain this previously proposed improvement for independent relevance/retargeting review; do not assume approved old artwork means its obsolete index/reward/navigation bindings are safe today. It is not part of immediate TEST-to-LIVE parity and is not silently rejected. |

No draft was closed, retargeted or merged by this audit. Old checkpoint/prototype claims never override actual current source or subsequent approvals.

### What the field counts mean

Across 135 effective native banks, 119 are equal and 16 differ. The complete ledger has **953 differing rows including derived mirrors**; removing named mirrors leaves **420 canonical rows**: 12 A, 400 B and eight E release-metadata rows. The 12 A rows represent **two teaching corrections**, not 12 new features. Whole newly added hint-map objects occupy one row each. This is a reproducible comparison metric, not a count of editorial approvals or unique facts. Random shuffle order accounts for 50 additional raw differences and is correctly excluded.

The 162 changed discoveries are: Genesis 1/2/3/4/5/6 (10/7/10/10/10/10), Genesis 7/8/9/10/11 (10/10/9/10/9), Exodus early three chapters (7/10/10), and Exodus 10/11/12 (10 each). G12–14 add 37 existing, equal discoveries. Thus the two environments each contain 201 currently playable Story discoveries; this assignment creates **zero** new ones.

## Verification performed in this assignment

| Check | Actual result / limits |
| --- | --- |
| Pinned tree inventory and decoded native/inline differences | PASS, 1,134 paths; zero unclassified difference rows. Historical provenance and exact alias handling retained. |
| Public deployment consistency | **52/52 selected published files** match their pinned source bytes (25 TEST, 27 LIVE), including index, all five core parts, production wallet, Family content and four guide bodies. This is an exact-byte sample, not a claim to fetch every public file. GitHub Pages LIVE run at `86411fb` is successful. |
| Browser comparison matrix | **8/8 PASS**: TEST and LIVE × Chromium/WebKit × 320×568/430×932. Each renders all 117 modern discoveries, checks a real free-hint tap, saves/resumes G10 discovery 6, verifies refresh-to-Home, 66-book shelf and final Genesis reading section. No page errors or horizontal board overflow. Rendering is not solving every puzzle. |
| Data contracts | PASS: 84 original wheel letter multisets; 117 unique modern IDs and 87 unchanged answers; all 55 grids/rack counts/intersections/connectivity; exact bonus/discovery/seal data parity; 116 guide parts/153-chapter continuous coverage; Daily/source/share URL structure; eight Family exact-copy hashes and 24 G13/G14 illustrations. Structural JW.org URLs are not fresh semantic source checks of every lesson. |
| Fresh biblical check | NWT 2013 Genesis 26:22/footnote and Genesis 1:29–30 retrieved/read; concise source log retained. Other Story changes rely on identified historical review records, with independent acceptance still pending. |
| Behind the Name | Existing Chromium resume/replay test PASS at 390×844 and 832×390. Only its hardcoded local server URL was adapted in a temporary copy; assertions unchanged. |
| Return loop | Existing Chromium real-browser test PASS at 390×705 and 832×384: Books/card purchases, banking, lives/refill, insurance, mastery and persistence. TEST proof, not production integration certification. |
| Power-Up Shop | Existing Chromium browser test PASS at the same two sizes; shared-wallet model PASS, including atomic failure/low funds/one-time gift. TEST proof, not production integration certification. |
| Wallet / backups / released content preservation | LIVE shared-wallet model PASS (14 cases); 55-level compatibility model PASS (14); restore/safety/recovery model PASS (33); 500-file/47-asset Family preservation PASS. TEST coordinated backup model PASS: 23 invalid fixtures, 11 write failures, 11 crash recovery points, old50/new55 and paired receipts/stock preserved. Synthetic data only. |
| Word Trails interrupted completion | **Confirmed LIVE gap, not a pass:** TEST recovers; LIVE does not, reproduced in both engines. Exact fixture and observations retained. No player saves manipulated. |
| Visual inspection | Actual 320px WebKit Story and 430px Chromium Books screenshot pairs inspected; current boards match. Existing truncated chapter heading at 320px and native-reader/select rendering remain QA observations, not new visual fixes or phone acceptance. Four screenshot artifacts retained; other generated screenshots remain local. |

Evidence and reproducible commands: [reconciliation evidence README](reconciliation-20261202/README.md). Two initial harness mistakes are retained: the first hint test had not dismissed the first-visit reward dialog; the first restore model invocation omitted the workflow's `BU_SHARED_WALLET_QA=1` and hit obsolete scope expectations. Reruns use the normal real Continue control and existing workflow environment, **without weakening assertions**. Initial public-file comparison also rejected the wrong `origin/main` alias in a linked worktree; final checks pin exact SHAs. No resulting application change was needed.

## Specific data-integrity and reverse-difference gates

1. **Preserve production wallet and restore contract.** Native Points and Insight Tokens remain separate; old Trail Coins never become token credit. Keep paired wallets, receipts, expected-value writes, one-writer protection, restore freeze, corrupt-file rejection and rollback. Never import TEST backups to LIVE.
2. **Story paid help/reveals are a coupled code path.** G02's helper, caller, renderer, hint CSS and wallet-return semantics belong together. Partial porting can charge without restored help, grant a revealed reward, lose future chapters or leave stale modal handlers. Existing LIVE checks do not by themselves certify a new port.
3. **Word Trails reverse fixes are essential.** Keep real pointerup tap authority after a swipe, owned paid-hint recovery at zero balance, native persistence routing, historical zero-value receipts and production audio settings. Add the pending-completion/reset fixes around those; do not revert to TEST compatibility-click behavior or reset coin defaults.
4. **Auxiliary reader backups:** LIVE's `makeBackup()` exports native-prefix keys plus audio and Daily Word Trail extensions. It does not currently enumerate `buLiveGuideLast/Finished:*` or `bu-daily-insight-live-v1`. The export-only disposable-fixture probe is recorded in `backup-coverage-results.json`. The probe confirms all three fixture keys are absent: a current export does not carry those auxiliary reading bookmarks/collections, even though wallet/game progress protections pass. No restore was attempted. Treat this as a separate scoped completeness finding before claiming *all* reader state is backup-covered; never fix it by importing the entire TEST backup system. In-place promotion must leave those keys unchanged.
5. **Return loop / power-ups require production schemas.** TEST embeds ownership, mastery/insurance and boost inventories in the native wallet. Add bounded validation and interrupted-write/restore/duplicate-claim tests before exposing them in LIVE. Existing LIVE book access and already-owned rewards must not be sold again. Both modules need coordinated eligibility, but can be reviewed separately after a shared schema contract.
6. **Asset and CSS direction matters.** Preserve LIVE's small-height Word Builder board budget and approved mask/hero files. Old filenames, generic aliases and unused alternate images must not overwrite production artwork. Avoid reintroducing superseded Trivia stone surfaces or rejected engagement credits.

## Recommended controlled promotion sequence

**Use separate staged candidates rather than one repository merge.** Each starts from the then-current LIVE head with a fresh named code checkpoint; no candidate changes actual player storage. The checkpoints above protect the present review baseline. Obtain review/implementation authorization for the plan, then independent candidate review and explicit merge/deploy authorization for each stage.

1. **Teaching-only catch-up:** G01a Rehoboth and G03 food-provision patch. Preserve exact answers/IDs/research alias; test visible explanation and all relevant hints plus Trivia selection/feedback. Small scope, no currency schema change.
2. **Recovery and resume fixes:** first G07 interrupted completion/reset and G04 Behind the Name as separately testable subchanges; preserve LIVE touch/wallet protections. Include the export-coverage finding as a separate backup-completeness candidate only after its contract is reviewed. Test synthetic existing/fresh saves, replay and once-only rewards, interrupted completion, reset cancellation/confirmation and both mobile browsers/sizes. No real reset/import.
3. **Story engine + editorial catch-up:** G02 plus G01's 400 canonical outstanding fields, with independent source/editorial review focused on the ledger rather than repeating released G12–14. Keep the atomic assistance/reveal changes together and their required modal/CSS support. Run all 201 discoveries, chapter endings, links, restart/resume, old/new backup round trips and write-failure regressions on the selective candidate. Preserve G12–14 compatibility loaders and artwork.
4. **Production extension contract, then existing economy activities:** review G08/G09 save schemas and ownership/life/access policy first; port Return Challenge and Power-Up Shop in small related candidates sharing that contract. Include existing entitlements, low funds, fault/restore/replay and no-duplicate-credit gates. TEST purchase tests are useful evidence, not permission to replace LIVE's wallet.
5. **Remaining accepted usability/visual deltas:** G05 and only the genuinely missing G06/G07 presentation changes. Compare effective CSS and real screenshots before copying; keep production-only fixes. No new redesign. Accepted Trivia overlap and physical iPhone deferrals remain in final QA, not prerequisite blanket blockers.

After each reviewed release, re-run this pinned-tree/field inventory against the new heads, update every included group, and retire only the differences actually promoted. Functional alignment deliberately excludes E environments, D paused/rejected work and C unfinished concepts; equalizing all Git files is neither necessary nor safe.

## Accepted deferrals, historical red checks and next decisions

- **Physical iPhone/Safari acceptance:** explicitly accepted deferral to final comprehensive cross-device QA; **not passed**. Automated WebKit does not replace it. Owner Samsung acceptance applies to the published Family TEST experience; no new exhaustive phone certification is claimed.
- **Known Trivia overlap:** D, retained in final QA. Long Family Trivia choice D can be covered by the inline score strip at 320px. It is not fixed here and does not automatically block unrelated teaching fixes.
- **Five old TEST published checks remain red** at `62407b9`: v32/v33/v34/v35 expect obsolete bootstrap markers; Story scroll expects an old gallery cache tag. Existing audit explains the exact marker mismatch. They were observed in current run history, not counted as passes and not weakened. If a future promotion changes the corresponding behavior, require fresh behavioral proof rather than relying on this historical exception.
- **Already-known voice/physical listening review** stays in final QA; preserve existing approved recordings/settings. No audio production or monetization decision made here.

## Permanent progress checklist

- [x] Read tracker/history and previous manifests; pin both actual heads.
- [x] Create and verify remote code recovery checkpoints; isolate documentation branch.
- [x] Inventory every path in both directions, including production-only protections.
- [x] Decode core and enumerate all changed functions/anonymous blocks and index hunks.
- [x] Compare effective content, resolve random order/mirrors and prove already-released parity.
- [x] Record all older Story field differences and their review status; verify the two small teaching corrections directly.
- [x] Classify experimental, paused, environment-only and reverse-protection differences.
- [x] Run isolated browser/model/parity/export probes and retain failures as well as reruns.
- [x] Prepare dependency-based staged promotion plan and update the existing inventory.
- [x] Independent review of these findings and authorization of staged candidate preparation (owner instruction; no deployment authorization).
- [x] Prepare selective production candidates and run their full changed-system regressions (stages1–4B released; Stage5 independent-approved draft remains unpromoted).
- [ ] Explicit authorization before any LIVE merge/deploy; update tracker after each reviewed stage.
- [ ] Final comprehensive cross-device QA, including accepted iPhone/Safari and Trivia deferrals.

No eligible difference is silently declared deployed. There are two small ready teaching corrections, several concrete completed catch-up groups, two economy extensions with production dependencies, and explicitly separated unfinished/deferred/environment work. Verification is substantial but does **not** certify a not-yet-built combined production candidate.

## December4 Stage4 candidate update

G08/G09 economy catch-up is split for review: native Power-Up Shop/complete consumable backups are prepared in Story-Trails draftPR35/7ab9ad5; Return Challenge remains pending an explicit replay-reward policy decision. [Current evidence and review boundaries](reconciliation-20261202/stage4-candidate/README.md). This is preparation only, not promotion or full TEST/LIVE alignment. Stage3/newer LIVE protections remain authoritative; no TEST core or wallet blanket copy occurred. Final CI evidence must accompany independent review before any separate Stage4 deployment authorization.

## Current Stage4 disposition

G09 is now LIVE via PR35/d7dd8b51 after independent corrected-head approval,25/25 CI, exact Pages publication,87 matched targets and hosted cumulative checks. G08 is only a separate unactivated preparation draftPR36/026b845, not a playable/released Return Challenge. Mastery's daily activity eligibility requires owner decision before implementation; question rewards remain strictly one-time. [Current release/verification](reconciliation-20261202/stage4-deployment/README.md), [Return boundaries](reconciliation-20261202/return-preparation/README.md). Other Stage5/environmental/unfinished groups and accepted QA deferrals remain in the inventory; no blanket TEST merge occurred.


## Stage4B integrated candidate (supersedes old preparation-only notes)

DRAFT Story-Trails PR36/868c24d implements owner-approved practice-eligible UTC
daily Mastery120 (unlock240), native UI/lives/Power-Ups, paired canonical-wallet
transactions and guarded coordinated backups. No deployment authorized; LIVE
remainsd7dd8b51. [Current candidate, CI, review and economic limitations](LIVE_STAGED_RECONCILIATION_PROGRESS.md).
Source/QA corrections and earlier actual failures are preserved in
[permanent independent evidence](reconciliation-20261202/return-integrated-review/README.md).
G08 is integrated for review, not yet LIVE. G09 remains released. Stage5,
environmental/unfinished/rejected groups and DidYouKnow remain unpromoted.


### G08 promotion checkpoint

Owner explicitly authorized PR36; G08 Return/Mastery now published viaef13281d,
with unchanged approved240/120policy, no duplicate-question rewards and complete
production protections. Final hosted cumulative verification is in progress;
[release evidence](reconciliation-20261202/return-deployment/README.md). Existing
QA deferrals/first intermittent WordTrails observation remain, not resolved.


### Final G08 release verification

G08 is now owner-authorized LIVE PR36/ef13281d, not merely a candidate. G09 remains
released viaPR35. All21current hosted verification executions pass, with retained
initial configuration failures independently explained and no new app regression.
Known deterministic Trivia overlap remains FAILED/deferred; no claim to have fixed
the original intermittent WordTrails touch observation. Physical Safari/audio,
cosmetic wheel crop(Stage5), historical marker failures and future economy review
remain documented. [Complete release evidence](reconciliation-20261202/return-deployment/README.md).
All other classified differences/unfinished/environmental/rejected groups remain
in this inventory; no blanket TEST merge or Stage5/DidYouKnow implementation.

## Stage5 selective candidate checkpoint (supersedes pending G05/G06/G07 presentation notes)

DRAFT Story-Trails PR37/aaa9a5c is prepared against LIVEef13281d. Actual effective
renderers show G05 already aligned and G06's older TEST paint superseded by approved
LIVE V7. Only missing G07 token label plus native Story WebKit fitting and required
cache links are selected; no blanket import. Prior production-only short-height,
input, economy/restore/audio/art protections retained. Four fresh parent browser
profiles and12independent first-open probes pass; final cumulative CI in progress.
[Current scope, verification, exclusions and independent review](reconciliation-20261202/stage5-candidate/README.md).
This candidate is not deployed; existing QA deferrals and unresolved input observation
remain. Did You Know? remains future development.

Stage5 final exact aaa9a5c gates: **38/38 CI SUCCESS**, zero pending/failures; all
four local browser profiles PASS. Independent exact-head technical review approved
implementation/assertion integrity, with its CI condition now satisfied. PR37 stays
DRAFT for deployment consideration; LIVE still ef13281d and no Stage5 merge/deploy
performed. Source/review/CI evidence is permanent in the Stage5 candidate directory.


## Provisional closure ledger — Stage5 not deployed

[Complete current group/path/asset closure accounting](reconciliation-20261202/stage5-promotion/README.md)
now annotates every742 original difference row (zero unclassified),25 main groups
plus G01a and all32 asset rows. Fresh code recovery checkpoint and38/38 final-head
CI verified. **LIVE still ef13281d; PR37 still DRAFT**: automatic approval review
rejected removing draft status because authorization was only in an untrusted
assistant handoff. Await direct user deployment confirmation; no bypass/merge/
deployment performed. Stage5 hosted verification and final closure are pending,
not passed. Historical Trivia PR1 relevance/retarget decision remains explicitly
open alongside accepted QA/economy limitations; Did You Know not implemented.


## Stage5 directly authorized LIVE publication — verification in progress

Direct owner confirmation superseded the prior handoff-only rejection. PR37 exact
approvedaaa9a5c merged/deployed as **a4c847574a5911473b6be81f47022e0ac409e320**;
identical reviewed tree. Before checkpoint ef13281d and published checkpointa4c8475
verified. Exact Pages47556244364 and all5 normal production checks SUCCESS.
93published targets/plain entries and44 active cache/dependency URLs match.
[Current publication evidence, initial readiness failure and hosted verification](reconciliation-20261202/stage5-deployment/README.md).
Hosted cumulative checks IN PROGRESS, not final passed. Initial new presentation
failure retained: static60 before child load; baseline/prod reproduce proper1575
shared value after load, independently classified test readiness. Config-only
load wait preserves all assertions; no application change. Physical/Trivia/touch/
audio/history deferrals retained; final semantic closure awaits hosted results.
Did You Know? not implemented; historical Trivia PR1 decision remains open.


## Approved selective reconciliation closed — final Stage5 verification

All22 current hosted executions PASS againsta4c8475. **742** original
rename-aware historical rows remain the exact fixed original ledger; no row dropped
or counted as a copied whole file. All25main groups+G01a,32assets and78new reviewed
LIVE-support paths are accounted for. Current complete comparison1212paths retains
intentional source/environment/production differences; repository equality is not
the goal. [Final status/row-by-row closure and future decisions](reconciliation-20261202/stage5-deployment/CLOSURE.md).
Two initial failures remain retained and independently explained, not classified
as passes. No actual player data touched, no production changes during resumed
verification, and no further merge/redeploy. Historical Trivia PR1 relevance and
retargeting, final physical/known QA and economy limitations remain separate.
Did You Know implementation remains unstarted pending agreed requirements.
