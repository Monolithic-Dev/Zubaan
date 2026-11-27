# Summary

Implements Phase 01 foundation and voice feasibility for Zubaan. This establishes a keyless, static Docker-served shell and a real browser ASR/TTS preflight path while keeping all probe input ephemeral and clearly labeled.

# Scope

- Approved architecture baseline copied to `docs/architecture/` and duplicate top-level copies removed after byte-for-byte hash verification.
- React/Vite/TypeScript static application with Home, Help, and Voice Preflight views.
- Typed domain/voice ports, browser Web Speech recognition, SpeechSynthesis, deterministic SAMPLE/TEXT adapter, and fenced preflight turn manager.
- Consent, cancellation, finish/drain, stale callback, timeout, provenance, source labels, bounded input, Hindi/English prompts, and no durable probe storage.
- Pinned Node 24/Nginx images, Compose health endpoint, security headers, CI, unit tests, deterministic Playwright E2E tests, dependency review, and handoff evidence.

# Technical changes

- `src/domain/types.ts` and `src/voice/types.ts` define the frozen Phase 01 contracts.
- `src/voice/browserAsr.ts` accumulates indexed final fragments, rejects contradictory or oversized input, maps provider errors, and never treats a constructor as proof of service availability.
- `src/voice/browserTts.ts` selects exact/same-language voices, prefers local voices, requires current-token completion, and exposes text fallback on unavailable output.
- `src/voice/turnManager.ts` owns consent, context generations, resource release, timers, cancellation, quarantine, and explicit TEXT/SAMPLE/LIVE_ASR provenance.
- `Dockerfile`, `docker-compose.yml`, and `nginx/*` provide one non-root static service on `localhost:8080`, `/healthz`, 404 API/missing assets, method guard, CSP, Permissions-Policy, and no secrets.
- `.github/workflows/phase-01.yml` pins official action tag commits and runs install, lint, formatting, typecheck, tests, build, Playwright, audit, Docker config, and static smoke checks.

# Requirements traceability

| Requirement/test | Evidence |
|---|---|
| FR-01/P0-01/NFR-01/05 | Home/help shell, keyless Compose contract, synthetic example, Docker smoke artifacts |
| FR-02/P0-02/09/NFR-06/11 | Explicit consent, no auto-mic, finish vs cancel, stale/cleanup tests |
| FR-03/P0-02/03/NFR-03 | Browser ASR/TTS ports, locale selection, fixed prompt, live protocol; accuracy remains human-gated |
| FR-12/P0-09 | Provider error mapping, bounded fallback, no silent LIVE_ASR claim |
| FR-13 | No DB open, localStorage, audio retention, telemetry, or raw transcript logs |
| FR-14/P0-10/NFR-08/10 | CI, tests, audit, build and handoff evidence |
| P01-01–P01-29 | 18 deterministic unit tests, 3 E2E tests, Docker smoke record, human protocol/report |

# Testing and verification

Passed: `npm ci`; `npm run lint`; `npm run format:check`; `npm run typecheck`; `npm run test` (5 files, 18 tests); `npm run test:coverage`; `npm run build`; `npm run test:e2e` (3 tests against built image on temporary port 18080); `npm audit --omit=dev`; `npm audit`; `docker compose config --quiet`.

The image previously built successfully with pinned Node 24.13.0 and Nginx, served exact `ok\n`, home 200, API/missing assets 404, POST 405, required headers, Nginx syntax success, and UID/GID 101. Canonical Compose startup on 8080 was blocked by an unrelated existing `spark` container occupying that port; the image was tested on 18080. At the time of final continuation Docker Desktop was unavailable, so a final rebuild after the last source edit remains pending. Physical Chrome microphone/TTS preflight is **NOT_RUN** and is recorded with zero denominators; no mock is counted as live evidence.

# Security and privacy

No API keys, credentials, external database, backend, audio files, recordings, real worker data, identity claims, legal signature claims, or durable probe transcripts are included. Input is capped at 500 Unicode code points. CSP and Permissions-Policy are restrictive. The shared-device worker label explicitly says identity is unverified. Browser providers may process audio/text externally; the app makes no offline or local-processing claim.

# Breaking changes and migration

This is the first application implementation. The approved documents now have one canonical location at `docs/architecture/`; the matching top-level copies were removed to prevent duplicate authorities. There is no database schema or migration in Phase 01.

# Known limitations and blockers

- Human G1-preflight is waiting for a real desktop microphone, speaker, two consenting speakers, and Chrome on the built Docker origin.
- Canonical 8080 smoke must be repeated after freeing the unrelated Spark port owner and rebuilding the final commit.
- The GitHub repository is currently private; public-clone and competition release gates remain for later review.
- Full multilingual extraction, agreement revisions, role decisions, persistence, export, benchmarks, and ledger remain later phases.
- Coverage is reported honestly for this foundation (52.21% statements, 42.95% branches); later domain/parser gates are not claimed.

# Rollback plan

Revert the Phase 01 commits through a reviewed PR. Do not reset or force-push `main`. No durable data migration exists. A container rollback uses the previous verified image/commit and `docker compose down`; do not prune unrelated services.

# Reviewer checklist

- [ ] Review canonical docs and baseline hashes.
- [ ] Confirm Phase 01 only; no Phase 02 domain or ledger implementation.
- [ ] Review consent, provenance, stale callback, no-overlap, and source-label tests.
- [ ] Run CI and canonical Docker smoke with port 8080 free.
- [ ] Review security headers, non-root container, no secrets, and audit output.
- [ ] Run and attach the physical voice preflight; keep `WAITING_FOR_HUMAN_PREFLIGHT` until evidence exists.
- [ ] Review handoff and approve before Phase 02 begins.

# Definition of done

Foundation code, tests, CI, Docker configuration, audit records, and handoff are present and committed. Human voice feasibility and canonical 8080 smoke remain explicitly pending, so this PR requests review and does not claim Phase 01 approval or readiness for Phase 02.
