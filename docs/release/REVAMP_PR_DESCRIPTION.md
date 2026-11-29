# Revamp: functional integration, visual system, and browser verification

## Summary

This follow-up workstream improves the existing keyless guest product, protects voice request lifecycles, and replaces the minimal landing/workspace layouts with a unified responsive design. It is stacked on PR #23's head `6757d6b331a56ff9733c6e491759d7469a7e5afa`; PR #23 was confirmed OPEN, based on `main`, and UNSTABLE with two required `verify` jobs failing before executing steps due to the existing GitHub Actions billing/spending-limit blocker. This PR depends on #23 and does not merge around its gate.

Review this change in [PR #24](https://github.com/Monolithic-Dev/Zubaan/pull/24). PR #24 is open and its two required checks are currently failing before any steps, matching the dependency's billing-blocked CI state.

## Requirements covered

- R1 voice lifecycle safety and regression checks.
- R2 unified marketing, product shell, typography, icons, theme, responsive navigation, workspace, and live agreement terms summary.
- R4 full existing Playwright suite, Docker verification, screenshot matrix, and release evidence.

## Changes

- Adds an editorial marketing narrative and responsive premium guest application shell in both themes.
- Adds self-hosted Manrope, Inter, and Noto Sans Devanagari plus Lucide icons, theme pre-init, mobile drawer/focus handling, reduced-motion-aware section reveals, and an original inline wordmark.
- Reworks the workspace to show actual local saved records and purposeful empty state.
- Adds a live terms summary and progress panel to the existing agreement flow.
- Adds persistent text-size options and ensures reduced-motion settings actually disable scroll reveals and global transitions.
- Makes voice capture/STT cancellation explicit, stops captured media, aborts in-flight requests, ignores stale results, and cancels/revokes stale speech playback resources.
- Preserves guest routes, local persistence, consent, fictional-only boundaries, record cap, deletion confirmation, and existing domain flow.
- Adds Playwright cancellation regressions, updates selectors to the redesigned experience, and records component decisions and current release evidence.

## Verification performed

- `npm.cmd run format:check`, `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd run build` — pass.
- `npm.cmd run test` — 65 Vitest tests and 6 gateway tests pass.
- `npm.cmd run test:coverage` — pass; 67.15% statement coverage (not full coverage).
- `npm.cmd run eval:synthetic` — 2 tests pass.
- Pinned Docker build — pass with Node 24.13.0/npm 11.6.2. Isolated keyless compose project healthy at `http://127.0.0.1:18081`; `/healthz` returns `ok`.
- `E2E_BASE_URL=http://127.0.0.1:18081 npm run test:e2e -- --workers=3 --reporter=html` — 24 Playwright tests pass.
- Forty current screenshots and 40 baseline screenshots are in `artifacts/revamp/{current,baseline}/`; each set covers ten routes, desktop/mobile, light/dark. The passing 24-test HTML report is in `playwright-report/`.

## Security, data, and limitations

- The Docker verification uses empty speech-provider keys. Provider capability checks correctly report unavailable; automated provider responses are mocked and do not prove live service operation or audibility.
- No account or PostgreSQL extension is included. No schema migration, credential changes, or personal records were added.
- Physical microphone/speaker validation, live provider worksheet, exhaustive accessibility audit, account isolation tests, and the competition deck/video/PDF remain outstanding.
- `docs/update/ZUBAAN_REVAMP/` contains owner-provided source instructions and is intentionally not part of this implementation diff.

## Review and rollout

- Base dependency: PR #23 is OPEN and this branch is stacked on `docs/round2-release-evidence`. Do not treat this branch as an independent `main` release.
- No database migration. Rollback by reverting the reviewed commits in a new branch; preserve guest IndexedDB data.
- Required before merge: resolve the GitHub Actions billing/spending-limit blocker, rerun required checks, complete human voice and accessibility review, and obtain human approval. Do not bypass CI or branch protection.

## Screenshot evidence

- Before: `artifacts/revamp/baseline/home-desktop-dark.png`, `artifacts/revamp/baseline/agreement-sample-mobile-dark.png`.
- After: `artifacts/revamp/current/home-desktop-dark.png`, `artifacts/revamp/current/agreement-sample-mobile-dark.png`.
- Full route/theme/viewport manifest: `artifacts/revamp/current/manifest.json`.
