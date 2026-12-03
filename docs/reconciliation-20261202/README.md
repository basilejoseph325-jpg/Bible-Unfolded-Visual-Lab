# Reconciliation evidence and reproduction

Read the [promotion inventory](../TEST_TO_LIVE_RECONCILIATION_2026-12-02.md) first. This folder contains audit tools and findings only; nothing here is loaded by the game. No player data is present. Do not merge runtime code or deploy based on a path category alone.

## Evidence map

- `all-paths.csv`: every pinned path, both blob IDs, presence/equality.
- `path-differences.csv/.json`: all 742 rename-aware rows with A–F category and group. Asset categories incorporate `asset-dispositions.json`; group definitions and coupled mixed-file changes are in the main inventory.
- `content-field-differences.json`: complete effective native field differences; mirrors are explicitly labeled. `native-bank-parity.json` covers all 135 captured static banks, including unchanged banks. `content-summary.json` explains normalization/counts.
- `core-ast-changes.json`, `core-functions.diff`, `index.diff`: decoded structural and inline-source changes, with pinned source line positions. Diff excerpts have trailing whitespace normalized for documentation and are review evidence, not apply-ready patches. AST hashes ignore comments/locations/raw quoting, not executable tokens. Sequence matching covers repeated anonymous blocks as well as named declarations.
- `runtime-history.json`, `test-pr-history.json`: last-change commits and prior merged PRs; commit titles are evidence of origin, not a substitute for approval.
- `structural-results.json`: exact data parity, native/Trail wheel contracts, guide coverage and Family hashes. `released-genesis-art-parity.json`: all 24 approved illustrations.
- `asset-reference-audit.json`: heuristic literal/basename references. `asset-dispositions.json`: manually interpreted exact-version/unused/production-protection decisions. A basename match does not mean an obsolete version is active.
- `browser-results.json`: final eight-case matrix, checks and error/overflow lists. `browser-first-attempt.json` and `browser-initial-unhandled-welcome.json`: early hint failures before the normal welcome was dismissed. The interrupted first runner outlived its wrapper and overwrote the generic temporary result file; the final rerun uses a separate result filename and retained stdout to prevent evidence mixing. No failed assertions were removed.
- `pending-completion-results.json`: four observations, including LIVE's reproduced solved-board gap. These are **not four passing gameplay cases**.
- `backup-coverage-results.json`: LIVE export-only auxiliary-state coverage probe; no import or restore. Three omitted fixture keys are a finding, not a passing completeness test.
- `published-results.json`: 52 selected public-file SHA-256 comparisons. `*-main-runs.json`: observed GitHub run history, including the five red TEST marker checks.
- `*-model.log`, `*-safety.log`, `*-scope.log`, `*-results.log`: exact local verification output. The first safety invocation's missing workflow environment is separately retained; the corrected invocation uses the existing cumulative scope gate.
- Four PNGs: actual TEST/LIVE Story 320px WebKit and Books 430px Chromium screenshot pairs. No generated replacement art.

## Staged implementation review evidence

`story-editorial-review-packet.json` and `prepare_editorial_review.py` provide full before/candidate contexts for the next independent editorial gate. They are review-only, not runtime assets; the captured banks are checked against the original fingerprints. See [staged progress](../LIVE_STAGED_RECONCILIATION_PROGRESS.md) for candidate commits and current final-head checks.

## Reproduction boundaries

All versions are pinned in `build_inventory.py`. Use a clean audit checkout with both Git histories available. Do not run write/fault/reset tests in an owner's browser. Tests here use new browser contexts or in-memory fixtures; do not adapt them to an actual player profile. Both local roots must serve **exact pinned trees**, not whichever `origin/main` exists in a linked worktree.

The audit machine used Playwright **1.65.1**, system Chromium and its matching WebKit build, plus Puppeteer for existing checks. Libraries/browsers were installed outside the repositories. `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1` only bypassed the distro package-list heuristic because WebKit's real shared libraries were extracted in a separate directory; no browser/game assertions were bypassed. Browser versions and paths are environment dependencies, not application changes.

Example local setup (adjust external dependencies/paths):

```sh
mkdir -p /tmp/bu-reconcile
python docs/reconciliation-20261202/build_inventory.py
python3 -m http.server 8123 --bind 127.0.0.1 --directory /path/to/pinned-TEST
python3 -m http.server 8124 --bind 127.0.0.1 --directory /path/to/pinned-LIVE
```

Run servers in separate terminals. Before `ast.cjs`/`snapshot.cjs`, decode the five packed source strings into `/tmp/bu-reconcile/{test,live}-core.js`:

```python
import json, pathlib, subprocess
for tag, ref in [('test','62407b9be1be2fdd501e0a6f0aa80d080472ae96'),
                 ('live','86411fb76d1856b2c481847ebac1d1a08de051d7')]:
    code=''
    for i in range(5):
        text=subprocess.check_output(['git','show',f'{ref}:bible_unfolded_core_part{i+1}.js'],text=True)
        code+=json.JSONDecoder().raw_decode(text.split(f'window.__BU_STAGE41_CORE_PARTS__[{i}] = ',1)[1])[0]
    pathlib.Path(f'/tmp/bu-reconcile/{tag}-core.js').write_text(code)
```

Then, with `NODE_PATH` pointing to external `acorn`, `playwright` and `puppeteer-core` dependencies:

```sh
node docs/reconciliation-20261202/ast.cjs
node docs/reconciliation-20261202/snapshot.cjs
node docs/reconciliation-20261202/catalogs.cjs
node docs/reconciliation-20261202/wheel-data.cjs
node docs/reconciliation-20261202/browser-audit.cjs
node docs/reconciliation-20261202/pending-completion.cjs
node docs/reconciliation-20261202/backup-coverage.cjs
python docs/reconciliation-20261202/content_audit.py
python docs/reconciliation-20261202/verify_data.py
```

The capture tools write temporary snapshots under `/tmp/bu-reconcile`; the two Python comparators regenerate permanent derived evidence. Window APIs with functions are represented only as metadata, not behavioral parity proof. Full mutable wallet/session snapshots are deliberately not checked in.

The public verifier `published.py` has two local source-root paths to adjust; it **pins exact SHAs**. It only reads public Pages files, never merges or triggers a deployment. An initial attempt used the wrong origin alias in a linked worktree and correctly rejected missing files; final evidence pins the immutable commits.

## Existing tests run

From the pinned LIVE tree, with external dependencies:

```sh
node scripts/qa_live_shared_wallet_model.cjs
node scripts/qa_live_word_trails55_model.cjs
BU_SHARED_WALLET_QA=1 node scripts/qa_issue13_safety.cjs
node scripts/qa_live_family_scope.cjs
```

`BU_SHARED_WALLET_QA=1` is the **existing workflow setting**, enabling its current cumulative 500-file protection gate; without it the old pre-wallet file-scope assertion rejects later already-approved Family workflow edits. All restore/fault assertions remain unchanged.

From pinned TEST:

```sh
node scripts/qa_shared_test_backup_v2.cjs
node scripts/qa_standard_test_boost_wallet_v1.cjs
BU_JAMES_QA_URL=http://127.0.0.1:8123/ node scripts/qa_james_return_loop_v1.cjs
BU_BOOST_TEST_URL=http://127.0.0.1:8123/ node scripts/qa_native_boost_shop_v1.cjs
```

`qa_behind_name_auto_resume_replay_v1.cjs` has a hardcoded 8899 URL. The run used a temporary copy changing only that URL to 8123; no assertions or repository tests were changed.

These checks verify pinned baselines and identify promotion dependencies. They do not certify a future selective production candidate, all audio qualities, exhaustive physical Samsung testing or physical iPhone/Safari acceptance.
