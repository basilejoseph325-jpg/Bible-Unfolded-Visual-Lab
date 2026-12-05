# Independent technical review — PR 35

Verdict: **REJECT 7ab9ad5961aaf638335ce6ccd1cb8b6811db6b81 pending correction and independent re-review**.

Baseline: 6be93a02e6baf4e60ad10dfaf4378b68f562288b. Reviewed actual clean candidate files; no candidate edits. HTTP-served index, extension, shop, and backup script bytes independently matched the worktree. Synthetic browser contexts only; no player data.

## Required correction

**50/50 removes interactivity but fails to distinguish eliminated wrong choices visually.** `live-power-up-shop-v1.js:77` disables two wrong choices and adds `bu-boost-erased`. `live-power-up-shop-v1.css:50` intends opacity .23 and grayscale, but `trivia-stone-uniform-live-v1.css:7–18` has a more specific repeated-ID selector forcing opacity 1 and filter none. Independent Chromium and WebKit at320 both report each eliminated choice `{opacity:'1', disabled:true, pointer:'none'}`; all four choices retain their active appearance. This conflicts with the advertised removal and the intended erased styling. It is distinct from the accepted Trivia overlap and WebKit wheel-crop deferrals. See browser-extra.log and screenshots/trivia-*-320.png.

Use a bounded scoped override or coordinate with the existing `bu3922-eliminated` state; independently verify actual computed appearance of two wrong choices plus retained correct choice, repeat-use behavior, and both phone widths/engines. Current candidate browser assertions only count disabled buttons, explaining the false assurance.

## Evidence and code review

- Independently reran build --check (12 patches), scope (550 unchanged files),26 economy,27 backup,14 shared-wallet,35 reading models: pass.
- Independently ran all four actual candidate touch-browser profiles Chromium/WebKit320/430: pass their current assertions; raw browser.log and browser.json retained. Purchases, failed writes, Shield capture ordering, correct-answer retry, saved Lens, paid third letter, file export/import reload, invalid/historical rejection, paired wallet,55 levels and synthetic progress canaries verified.
- Wrote and ran separate adversarial.cjs:500 mixed purchases,100 unique receipts followed by duplicate receipt replay,4 durable Lens chapter keys and repeated replays,10 old-backup rejection cases including fully consumed inventory, all6 captured transaction/crash snapshots. Pass. This uses the actual contract and backup VM with independent assertions.
- Wrote separate browser-extra.cjs: actual visible50/50 controls and computed styles, plus Genesis10 Letter Lens use proving contextual-only native hint receipt remains absent, both engines320. Lens case passes. Initial reviewer-script readiness reference was corrected to optional window access before successful rerun; no candidate alteration.
- GitHub API check-runs:25/25 success at the exact SHA, independently inspected ci.json. Includes both Powerups, native55, Family continuity/setup/relay/rewards/social, Story, browser backups, preservation and safety. CI supplements local review.

`live-economy-extension-contract-v1.js:11–29` initializes only empty stock with historical earned cursor, strictly checks metadata, clones wallets, atomically pairs stock and coin arithmetic, filters duplicate/reveal receipts, and records durable Lens/native-hint and per-question effects. Existing arbitrary native metadata and negative Points are retained. `live-power-up-shop-v1.js:20–29` refreshes authoritative wallet, saves before painting success and refreshes after failure. Lens writes native first-two-letter help receipts in the same wallet transaction, with Genesis10/11 exceptions; paid third-letter actual tests pass.

`bu-platform-saves-v2.js:169–181,200–205,339–357,387–425` validates incoming extension metadata before writes, requires matching wallet copies, rejects older missing metadata where ownership/history exists, rechecks after acquiring restore lock, and uses existing paired journal/rollback/freeze mechanics. Historical coins never merge with current stock. Fresh/empty profiles accept genuine v1/v2; failures leave records unchanged; valid complete backups can repair corrupt current metadata. Snapshot and crash tests observe matching coins and stock after recovery.

Modified assertion review: shared-wallet helper only adds injectable contract; Family continuity adds independently literal EMPTY metadata to expected wallet while preserving exact comparisons; v1 fixture removes the field because genuine old files lack it; reading browser waits for normal asynchronous gift cursor settlement. Scope reconstructs originals for bounded helper/Family/v1 changes. Stage3 workflow redirects full-index scope to new pinned bounded manifest while retaining Story content/mobile/touch checks. No hidden removed behavioral assertions identified.

Unchanged-file gate plus actual/CI continuity evidence covers entitlement wheels, Story progress, Word Trails55, reading, Family, settings and audio state. Physical iPhone/Safari acceptance, physical listening and known Trivia overlap remain deferred. Cosmetic preexisting WebKit wheel crop remains Stage5. Return Challenge remains excluded and economically blocked. None are promoted to a pass by this review.

No merge, deployment, player-data operations, or candidate modifications performed. Approval must be tied to a corrected exact SHA after independent re-review.

## Corrected-head re-review

Corrected candidate: a9f006a31c55d48114d97ce0c38ae1081ba27c7a. Clean worktree confirmed. Diff from rejected SHA is exactly the native eliminated class addition, stronger browser assertions, and a truthful QA-change record. No economic or backup logic changed. Independent build12/scope550 and economic/backup/shared/reading/adversarial models pass on corrected bytes.

Independent browser-extra.cjs now checks both widths in both engines. All four pass: each wrong eliminated choice has opacity .32, pointer-events none, disabled true; correct choice opacity1. Contextual-only Genesis10 Lens preserves native hint receipts in all four. See browser-correction.log. This directly reproduces and resolves the reviewer-discovered failure using independent assertions. Fresh exact-head full CI remains a separate mandatory promotion gate; earlier25 green belong to rejected SHA and cannot authorize this SHA.

**Final independent technical verdict: APPROVE a9f006a31c55d48114d97ce0c38ae1081ba27c7a**, contingent on the separate mandatory fresh exact-head full-CI gate before promotion. The corrected full candidate browser suite was independently rerun: Chromium320/430 and WebKit320/430 all pass strengthened visual checks, repeat-use safeguards, real failed-write retry, native Shield/Points behavior, durable Lens/native paid third-letter interaction, complete restore/reload, invalid/older rejection unchanged,55-level and synthetic state continuity. Logs: corrected-browser.log; machine evidence: corrected-browser.json. Candidate clean and exact SHA reconfirmed. No remaining blocker found within authorized scope. Existing physical/audio/Trivia-overlap/wheel-crop deferrals remain exactly as stated above. No merge/deployment performed.

## Independent hosted spot verification — 2026-12-05 UTC

**PASS hosted merge d7dd8b51e79c2b04dc1884b821ac0d84e417f00b** at https://basilejoseph325-jpg.github.io/Story-Trails/index.html. Independently confirmed merge and approved a9f006a have identical tree87c228b4cfabedf374cc53c4bf3bb4d5355fd047.

Fresh disposable Chromium320 touch profile, using trusted proxy SPKI wrapper: browser-fetched SHA256 matches approved local bytes for index.html, economy contract, Power-Up JS/CSS, and coordinated backup JS. One real Explorer Kit tap debits exactly185 (1000→815), yields exactly2/2/2 stock. Actual50/50 use produces two disabled wrong choices with opacity .32 and pointer-events none; correct choice remains enabled/opacity1. Repeating50/50 consumes no second unit. Actual Genesis7 Lens consumes one unit, preserves815 coins, records durable ownership and existing native help receipt4. No page errors. Synthetic seeding exists only in this new disposable browser context; no player data accessed. Browser closed and slot released.

Evidence: hosted.cjs, hosted.log, hosted.json, hosted-trivia-320.png in this review directory. An initial APIRequestContext transport bypassed the environment proxy and failed network connection; successful byte checks instead used the actual browser's fetch plus crypto.subtle SHA256 through the trusted TLS wrapper. No source or deployment changes were made. Existing physical-device/audio/overlap/wheel-crop deferrals remain unchanged.
