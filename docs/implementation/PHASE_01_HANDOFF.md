# Phase 01 handoff

Status: `WAITING_FOR_HUMAN_PREFLIGHT`

Branch: `feat/phase-01-foundation-voice-feasibility`  
Base documentation commit: `eaefa35`  
PR: pending creation  
Merge: not performed

## Delivered

- Keyless React/Vite/TypeScript shell with fictional sample card, Help, capability report, and explicit Phase 01 scope label.
- Typed domain and voice contracts, browser Web Speech ASR adapter, browser SpeechSynthesis adapter, deterministic sample adapter, and one fenced preflight turn manager.
- Explicit microphone and playback consent, cancellation/finish distinction, stale callback handling, bounded timers, provenance labels (`LIVE_ASR`, `TEXT`, `SAMPLE`), and no durable probe storage.
- Hindi and English reviewed fixed playback prompts; no raw transcript playback, semantic parsing, agreement approval, persistence, ledger, backend, or API keys.
- Pinned Node 24.13.0 builder and unprivileged Nginx image, Compose health endpoint, CSP/Permissions-Policy and other security headers, CI workflow, unit tests, deterministic E2E tests, and the physical preflight protocol.

## Verification evidence

| Check | Result |
|---|---|
| `npm ci` | PASS; lockfile resolved |
| `npm run typecheck` | PASS |
| `npm run lint` | PASS |
| `npm run format:check` | PASS |
| `npm run test` | PASS, 5 files / 18 tests |
| `npm run test:coverage` | PASS; 52.21% statements, 42.95% branches (Phase 01 foundation, no inflated gate) |
| `npm run build` | PASS |
| `npm run test:e2e` | PASS, 3 tests against temporary built image port 18080 |
| `npm audit --omit=dev` / `npm audit` | PASS, zero vulnerabilities reported |
| Docker image build | PASS previously; final rerun requires Docker Desktop daemon |
| Canonical Compose 8080 smoke | BLOCKED: unrelated `spark` container occupied 8080; later Docker daemon became unavailable |
| Physical Chrome/microphone/TTS preflight | NOT RUN |

The temporary built-image smoke observed exact `/healthz` body `ok\n`, home 200, API and missing assets 404, POST 405, security headers, Nginx syntax success, and UID/GID 101. This evidence is recorded in `docs/release/phase-01-smoke.md` and is not a claim that the final commit was container-tested after every edit.

## Baseline and limitations

The approved seven documents are canonical under `docs/architecture/`; matching top-level duplicates were removed to prevent two authorities. Hashes and provenance are in `docs/implementation/BASELINE.md`. The supplied archive ZIPs are ignored and not committed. The GitHub repository is currently private; public clone and competition submission compliance remain release gates. The authenticated judging rubric and cutoff discrepancy remain unresolved.

No raw audio, real worker data, personal identifiers, recordings, API credentials, or transcript logs are committed. Browser constructor presence is reported as capability only; it does not prove service availability, local processing, recognition accuracy, audibility, or comprehension.

## Required human gate before Phase 02

Run `tests/live-protocol.md` on built `http://localhost:8080` with a physical microphone, speaker, desktop Chrome, two consenting speakers, and both Hindi and English prompts. Record all 12 first attempts with denominators in `docs/evaluation/phase-01-preflight.md`. Resolve the port conflict, rebuild from the reviewed commit, and repeat Compose and browser smoke. If the human gate cannot be run, retain `WAITING_FOR_HUMAN_PREFLIGHT`; do not call this phase ready for Phase 02.

## Rollback

Before merge, review and revert the Phase 01 commits or close the PR. After merge, use a reviewed `git revert` PR against the squash commit; do not reset or force-push `main`. There is no Phase 01 database migration or durable probe data to roll back.
