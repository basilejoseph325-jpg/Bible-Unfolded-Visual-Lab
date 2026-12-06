# Family Worship TEST review and selective LIVE audit — December 1, 2026

> Historical snapshot. Family Worship is now LIVE at `86411fb` (PR #30). The outstanding inventory is superseded by the [complete December 2 reconciliation](TEST_TO_LIVE_RECONCILIATION_2026-12-02.md), which identifies smaller lost Story/Names/recovery changes and corrects already-released Books/Daily counts. Preserve this earlier evidence; do not use its former “excluded” status as current readiness.

## Boundaries and recovery

- TEST baseline: `b0a24e8ec96d70d41b0d77a73e3afb267d2817e1` (PR #71).
- Recovery branch: `checkpoint/test-before-family-continue-20261201` at that exact baseline.
- LIVE inspected read-only: `6f65d62b03293581b3ce9169ac8c48c047fe92ee`. No LIVE branches, files, saves or deployments changed.
- Owner-reported Samsung acceptance of PR #71 is recorded in tracker #3. These additional Continue/overwrite refinements need independent review and renewed device acceptance; physical iPhone/Safari remains unverified.

## Current refinement

The native engine already protects unfinished games with a Begin confirmation. Setup edits save the same game object, not a replacement. Reuse that protection; do not create another save slot or a second confirmation.

- Remove the old Continue card synchronously after the native hub renderer.
- Show one compact Continue/Discard section immediately beneath the setup banner, using native resume/discard callbacks.
- Show saved experience, Bible topic, player count, duration and activity progress independently of the current setup selection.
- Capture an additive `game.experience` only during a successful native Begin/save. Cancelled Begin, setup browsing and existing sessions are unchanged.
- Legacy sessions lack that field: recognize the native ordered Guided phase sequence; otherwise display Interactive. Quick activities retain their own names. This is a display inference for older saves; no legacy save is rewritten to add a guessed mode.
- Preserve native confirmation wording and confirm-before-discard. No new currency, settings, artwork, content or gameplay changes.

## Outstanding TEST-to-LIVE delta inventory

`git diff --name-status 6f65d62 b0a24e8` lists **742 paths** (rename-aware): 506 QA/automation, 72 documentation/review, 33 art/audio, 131 other runtime/content/configuration paths. This is a complete path inventory and dependency triage, **not** approval or a line-by-line behavioral certification of every experimental feature.

| Batch | Finding / promotion boundary |
| --- | --- |
| Native Family expansion | LIVE lacks `family-fresh-mix-native-relay-v1.js`, `family-fresh-mix-native-v1.css`, and both friendship JS files. Add only this approved engine/content plus its six ordered script/style entries. Native Relay reuses the existing question/rules files already present in LIVE. Preserve load order: question/rules → native Relay → prompts → social renderer. |
| Family setup and menu | Selectively port gathering JS/CSS, experience choices, compact save controls and gallery label aliases. Preserve LIVE's sole dedicated Relay card, native callbacks, approved art and current loader entries. Gathering JS also contains the dedicated Relay host: compare its existing LIVE audio/navigation portion rather than replacing it blindly. |
| Family artwork | Six menu assets differ/add across TEST and LIVE. Review the gallery map and copy only the actual referenced approved assets; no artwork regeneration. |
| Shared wallet / restore | LIVE already has `live-shared-wallet-v1.js`, `live-word-trails-economy-v1.js`, its consent/bootstrap and production save coordinator. TEST deletes or replaces these and has a storage fence/TEST backup system. **Keep LIVE implementations.** TEST `bu-platform-rewards-v1.js` would remove LIVE parent-wallet delegation and startup protection; never copy that delta. No TEST backups or owner saves imported. |
| Word Trails / Genesis | LIVE already has 55 levels and Genesis 13–14. Preserve LIVE bootstrap, released Story loaders, `story-adventure-release-compat.js` and save contracts. TEST loader names and transport files differ; no reason to replace these for Family Worship. |
| Books, Daily, Trivia, Word Builder, engagement experiments | Separate deltas include Books previews, Daily treasure/engagement modules, Trivia variants, return loop/boost shop and visual work. Excluded from the Family transfer; require individual authorization/review. The existing Trivia answer overlap stays deferred. |
| TEST-only developer/runtime assets | Exclude banner, 45,000-token developer grant, protected previews, storage fence, migration rehearsals, sound lab and experimental launch pages. Do not promote TEST index/loader wholesale. |
| QA and governing documents | Run applicable production-specific checks and additive Family mobile/save tests on the eventual LIVE candidate. Retain LIVE governance; do not copy hundreds of TEST install/publish workflows. |

## Five historical TEST CI failures

Rechecked baseline `b7247b4` against deployed TEST `b0a24e8`:

- Four published v32–v35 workflows require obsolete `visual-lab-test-banner.js?v=20261113-native-import-paused-v35`; absent in both index versions. Banner/save code is byte-identical across those baselines.
- Story scroll workflow requires `family-worship-picker-gallery-v3.js?v=20261106-cain-abel-v7`; PR #71 intentionally updated that gallery cache token. Story scroll JS/CSS themselves are byte-identical.
- These remain actual red historical checks, not passing tests. No assertions weakened and no unrelated production behavior changed to satisfy stale markers.

## Native engine compatibility checked

Decoded both packed engines read-only and compared `bu35Begin`, `bu35Save`, `bu35RenderHub`, `bu35RenderSetup`, `bu3825Playlist`, `bu3829MixInDiscussions` and `bu35AfterTurn`: all seven function sections are byte-identical at the inspected baselines. The single save key and native overwrite confirmation already match. This supports an additive Family transfer without replacing packed core files; combined LIVE-candidate browser/backup testing remains required.

## Promotion gates

1. Independent review of this TEST candidate; TEST publication only after approval.
2. Renewed Samsung checks: saved session Continue/Discard, browse without loss, cancel replacement, confirm replacement. iPhone/Safari acceptance remains separate.
3. After authorization, create a fresh recovery checkpoint at the then-current LIVE main; prepare a selective Family candidate with the dependencies above.
4. Validate production wallet/save continuity, native v2 backup round trip and recovery, all participating modes, audio, mobile Chromium/WebKit, private prediction concealment and one-time rewards on that candidate. TEST synthetic proofs are not substitutes for production-candidate checks.
5. Independent approval before LIVE merge/deploy. Current audit authorizes no promotion.
