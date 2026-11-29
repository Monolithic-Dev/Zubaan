# Phase 07 — Integration, Docker, and Release Readiness Handoff

Status: RELEASE_BLOCKED_PENDING_HUMAN_EVIDENCE

## Delivered

- Added a real pull-request/main CI workflow using pinned Node, npm ci, format, lint, typecheck, tests, and build.
- Added release checklist and security/dependency review scope.
- Preserved pinned Docker images, loopback port 8080, static health behavior, CSP, permissions policy, and no API catch-all.

## Blocking evidence

No anonymous second-machine clone, branded Chrome physical speech/TTS run, 40-attempt live benchmark, complete two-role conversation, pitch PDF, or public demo video was fabricated. These require lead/team human action and remain release blockers. No tag, deployment, or submission was created.

## Current validation record (2026-11-28)

- The shared-review responsive correction and release-gate follow-up were merged via [PR #17](https://github.com/Monolithic-Dev/Zubaan/pull/17) at `cc83400`. The Windows Prettier line-ending fix was merged via [PR #18](https://github.com/Monolithic-Dev/Zubaan/pull/18) at `c342068`.
- Local `npm run format:check` passed on merged `main` with the Windows CRLF checkout. On the implementation tree, `npm run lint`, `npm run typecheck`, `npm test`, `npm run eval:synthetic`, and `npm run build` passed. `npm test` reported 65 Vitest tests and 6 gateway tests; the synthetic evaluator reported 2 tests.
- `npm run test:coverage` passed and now enforces 80% branch thresholds for the NLP/parser and domain source groups. It reported 91.25% NLP branch coverage, 81.81% domain branch coverage, and 65.94% overall branch coverage. The Phase 07 core parser/domain coverage target is met; overall coverage remains lower because the report includes unrelated UI, persistence, and voice modules.
- `npm audit --omit=dev` and `npm audit` each reported 0 vulnerabilities on 2026-11-28. This records the registry audit result at this date; it is not a guarantee against future advisories.
- `docker compose build` passed. The updated local Compose app was refreshed with `WEB_PORT=8082` to avoid the unrelated service already using port 8080. `/healthz` returned `200` and `ok`; the capability endpoint reported 23 configured STT locales and 11 configured TTS locales. These are local checks, not anonymous clean-clone or live provider/acoustic evidence.
- All 18 Playwright tests passed against the refreshed Docker app at `http://127.0.0.1:8082`, including shared-review control bounds and non-overlap at 320, 390, 768, and 960 pixels in light and dark themes.
- A separate Compose project, `zubaan-keyless-smoke`, was started with an empty env file on `127.0.0.1:8083`. It needed no provider keys, returned health `200` / `ok`, reported zero configured STT/TTS locales, and passed all 18 Playwright tests. The temporary project and env file were removed. This is a local keyless smoke, not an anonymous clone on a second machine.
- A temporary local clone of merged `main` at `8e6a71d` started without `.env` or `node_modules`. A Docker `--no-cache` build successfully ran `npm ci` and the production build in the pinned Node 24 image (205 audited packages; 0 vulnerabilities). The keyless clone then returned `200` / `ok`, reported STT/TTS unavailable as expected, and passed all 18 Playwright tests at `http://127.0.0.1:8083`. The clone was local, so this does not satisfy the anonymous second-machine gate. A host-side `npm ci` was not usable because this workstation runs unsupported Node 26.5.0 and its npm cache access was denied; the supported pinned-container path passed.
- PR #17, PR #18, and PR #19 Actions checks failed before starting workflow steps because GitHub reports account payment/spending-limit issues. No GitHub runner produced a code-level result. The main branch protection endpoint returned HTTP 403 because this private repository plan does not expose branch protection settings; remote review/check rules remain unverified.

## Release evidence documentation follow-up (2026-11-29)

- PR #20 was merged to `main` at `920d063`; it records the local private clean-clone smoke and does not change application code. Its GitHub checks, like PRs #17–#19, were marked failed with empty job-step lists; no runner-level result exists.
- `docs/release/CLEAN_CLONE.md` records the actual isolated local clone, missing `.env`/`node_modules`, pinned Node 24 no-cache build, keyless health/capability response, 18 passing Playwright tests, cleanup, and the remaining anonymous second-machine gate.
- `docs/release/RTM_EVIDENCE.md` traces the frozen FR/NFR/P0/T IDs and separates automated evidence from live/manual gates. `PERFORMANCE.md` explicitly records that no qualifying measurement has run.
- `DEMO_SCRIPT.md`, `DEMO_EVIDENCE.md`, `PITCH_DECK_OUTLINE.md`, `RELEASE_NOTES.md`, `ROLLBACK.md`, and `SUBMISSION_MANIFEST.md` are plans/status records only. No video, PDF, release tag, public deployment, or submission is claimed.
- `SECURITY_SCAN.md` records the 2026-11-28 npm audit results and the boundaries of the static review. No image scanner or formal security review is claimed.
- This follow-up changes documentation only; application behavior and tests were not changed by it. `git diff --check` is the relevant pending branch validation.

## Remaining release gates

Remote CI must produce a real passing run and the repository's review policy must be established. A second-machine clean clone, real branded-Chrome microphone and audible TTS, the live 40-attempt protocol, complete two-person dialogue, manual accessibility review, pitch PDF, demo video, and lead sign-off remain outstanding. PR merges do not count as passing CI or release sign-off.
