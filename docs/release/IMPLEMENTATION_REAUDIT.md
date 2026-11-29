# Implementation re-audit

**Audit date:** 2026-11-29 (IST)
**Base inspected:** `main` at `9267768450485d37e6a3e8fc38d1e4fee04beb9d`
**Audit branch:** `docs/round2-release-evidence`
**Scope:** Existing Round 2 build and verified release evidence. This is a code/document inspection and local automated run, not a live speech or release sign-off.

## Status vocabulary

Use only: `VERIFIED_AUTOMATED`, `VERIFIED_MANUAL`, `IMPLEMENTED_UNVERIFIED`, `PARTIAL`, `MISSING`, `BLOCKED`.

`VERIFIED_AUTOMATED` means the named deterministic automated check passed. `VERIFIED_MANUAL` means a reproducible human-observed run is recorded. Configuration flags, mocks, historical PR descriptions and screenshots do not prove upstream service success. No live microphone or provider result was produced in this audit.

## Repository baseline and review inventory

- `main` was at `9267768450485d37e6a3e8fc38d1e4fee04beb9d`; the feature branch was created from it. The supplied `docs/ZUBAAN_PRODUCT_AUDIT_AND_ENTERPRISE_EVOLUTION.md` was committed unchanged on this branch in `03c8199` at the user's request.
- Origin is `https://github.com/Monolithic-Dev/Zubaan.git`; the project status report identifies it as private. Existing local branches cover Phases 01–07 and prior recovery/release work. No tag was listed. PR #23 is open at https://github.com/Monolithic-Dev/Zubaan/pull/23. Its `verify` and `Phase 01 checks` jobs concluded failure with zero steps. GitHub's check annotation states recent account payments failed or the Actions spending limit needs to increase. The PR is `UNSTABLE` and has no review decision; neither check is a code-level CI result.
- Read the project status brief, completion/recovery brief, supplied audit and embedded prompt; all eight present `docs/architecture/` files; all files in `docs/implementation/`, `docs/release/`, and `docs/evaluation/`; the phase index and all seven phase specifications; README, Compose, `.env.example`, CI, provider ADR, and Phase 07 handoff.
- The archive's named `docs/architecture/06*` and `07*` files are absent; canonical phase specs are under `phases/`. `docs/phases/` does not exist. No absent architecture file was inferred or recreated.
- The seven approved phase specifications and Phase 07 handoff explicitly freeze this plan at Phase 07. This work is release evidence and a responsive defect fix; it does not create Phase 08 or implement the finale proposal.
- The initial host run used Node `v26.5.0` / npm `11.17.0`, outside the declared Node `>=24.13.0 <25` and npm `11.6.2` pins. The pinned-runtime clean clone, Docker rebuild, Compose smoke, and 19-test Playwright run were completed afterward; see the verification table below. Those local results do not substitute for GitHub Actions or an independent second machine.

## Requirements and implementation evidence

| ID | Expected behavior | Relevant implementation | Status | Automated evidence | Manual evidence still required | Severity / corrective action |
|---|---|---|---|---|---|---|
| P0-01 / FR-01 | Keyless product entry, fictional example, help, `/healthz`; no auth wall | `src/app/App.tsx`, `src/ui/Home.tsx`, `src/ui/Help.tsx`, `docker-compose.yml`, Nginx config | `PARTIAL` | Local route/browser tests pass; prior `CLEAN_CLONE.md` records a keyless local Docker clone at older SHA | Rebuild current candidate in Docker and independently clone on a second machine; verify exact health response | High: repeat pinned-container/independent clone checks |
| P0-02 / FR-02 | Deliberate consent; bounded Hindi/English speech and read-aloud; graceful errors | `src/voice/`, `src/ui/VoicePreflight.tsx`, `src/ui/SpeechStudio.tsx`, `server/voice-gateway.mjs` | `IMPLEMENTED_UNVERIFIED` | Adapter/gateway mocks and consent/cancel Playwright tests pass | Physical branded Chrome microphone and audible output, consent denial, silence, cancellation, provider timeout/quota/invalid-key cases | Critical: obtain live browser/provider evidence; capability booleans only show env configuration |
| P0-03 / FR-03 | Hindi/Indian English agreement support; separate broader transcription studio | `server/speech-languages.mjs`, `src/nlp/`, `src/i18n/`, `src/ui/SpeechStudio.tsx` | `PARTIAL` | Locale mapping and deterministic parser tests; supported UI paths covered in Playwright | Measure actual locale-specific quality; wider studio locales are not agreement understanding | High: keep claims bounded and run consented language benchmark |
| P0-04 / FR-04 | Bounded proposal parsing, explicit ambiguity resolution; no silent inference | `src/nlp/normalize.ts`, `numbers.ts`, `dates.ts`, `candidate.ts`, `src/app/sessionController.ts` | `VERIFIED_AUTOMATED` | Synthetic parser/evaluator tests pass; deterministic test suite includes Hindi/English examples | Validate real speech recognition-to-term extraction with recorded denominator | High: live benchmark remains a release gate |
| P0-05 / FR-05/07 | Personal save, optional shared review and discard, with separate current-revision decisions | `src/domain/reducer.ts`, `src/app/sessionController.ts`, `src/ui/Product.tsx` | `VERIFIED_AUTOMATED` | Personal and two-role Playwright paths pass, including decline-to-fresh-personal path | Two consenting people rehearse entire live interaction; self-declared roles are not identity | Critical for submission: record human rehearsal |
| P0-06 / FR-06 | Amount-and-unit comprehension check and correction; not acceptance | `src/dialogue/policy.ts`, `src/dialogue/prompts.ts`, `src/domain/reducer.ts` | `VERIFIED_AUTOMATED` | Shared-review E2E covers wrong total then correct daily rate/unit | Observe real conversation/repair; check prompt accessibility and plain language | High: human interaction review |
| P0-07 / FR-08 | Material counter-offer creates revision and invalidates stale decisions | `src/domain/revision.ts`, `src/domain/reducer.ts`, session controller | `VERIFIED_AUTOMATED` | Unit and E2E tests cover changed due date, revision 2, fresh role decisions | Confirm the complete live counter-offer scenario | High: include in two-person rehearsal |
| P0-08 / FR-09/10/11 | Explicit local save, reload/history, bounded JSON export, digest verification, print projection, 100-record cap, and explicit individual deletion | `src/persistence/db.ts`, `recordRepository.ts`, `src/export/snapshot.ts`, `canonical.ts`, `print.ts` | `VERIFIED_AUTOMATED` | Save/reload/export path, full-cap rejection, and confirmed individual-delete regressions pass; an over-limit save leaves all 100 existing records intact | Verify on supported target browser and communicate local-only storage | High: no sync/backup is provided |
| P0-09 / FR-12/13 | Clear source/fallback labels, no sample substitution, reset/consent boundaries | `src/voice/`, `src/ui/`, `server/voice-gateway.mjs` | `VERIFIED_AUTOMATED` | Voice fallback, explicit consent, pending-permission cancel, reset E2E and gateway tests pass | Verify physical browser/provider failure modes and manual privacy language | High: explicitly test errors and user-selected fallback |
| P0-10 / FR-14 | CI jobs execute/pass, public/keyless reproducibility, human voice/accessibility, submission assets | `.github/workflows/ci.yml`, `docs/release/` | `BLOCKED` | Local format/lint/type/test/coverage/eval/build/E2E pass; PR #23 jobs failed before step execution because GitHub reports failed recent account payments or insufficient Actions spending limit | GitHub runner pass, anonymous clone, real voice, human accessibility, demo and PDF | Critical: repository/account owner resolves GitHub Actions billing/spending limit, then rerun checks and complete evidence/assets |
| NFR-01 | Reproducible supported pinned runtime and fresh keyless clone | `.nvmrc`, lockfile, Dockerfiles, Compose | `PARTIAL` | Current source rebuilt with no-cache using pinned Node 24.13.0/npm 11.6.2; empty-env Compose health passed and all 21 Playwright tests passed on this workstation | Teammate/second-machine anonymous clone remains required; repo remains private | High: second-machine/public clone gate remains open |
| NFR-02 | Performance measured against documented target | `docs/release/PERFORMANCE.md` | `MISSING` | No qualifying timing run | Reference-device timings and 100-record p95 | Medium: run approved protocol; do not imply performance from build speed |
| NFR-03 | Voice reliability thresholds measured over frozen live set | `tests/live-protocol.md`, evaluation docs | `MISSING` | Synthetic evaluation has 2 tests; not a live benchmark | Frozen 40 utterances with participants, device, locale, model, attempts and errors | Critical: do not fabricate benchmark |
| NFR-04 | State/revision invariants reject stale/invalid changes | `src/domain/`, `src/app/sessionController.ts` | `VERIFIED_AUTOMATED` | Unit/E2E state and stale decision cases pass | Human scenario still required for usability, not state logic | High if regression; keep revision tests |
| NFR-05 | Typed/sample flow survives provider unavailability | `src/ui/`, voice adapters and controller | `VERIFIED_AUTOMATED` | Provider-disabled/fallback and typed/sample tests pass | Manual offline-after-assets-loaded run | Medium: document offline scope |
| NFR-06 | Secrets server-side; request limits and privacy boundaries | `server/voice-gateway.mjs`, Compose, `.env.example`, Nginx config | `PARTIAL` | Mock gateway suite; static configuration inspection; secrets were not read or emitted | Human threat/privacy review, confirm key rotation/account settings, exercise live errors | Critical: no security certification claim |
| NFR-07 | Accessible responsive UI in both themes at specified widths | `src/styles.css`, semantic React views, Playwright E2E | `PARTIAL` | 21 Playwright tests pass; responsive check covers 320/360/390/768/1024/1440 and dark/light | Keyboard-only, screen reader, contrast and target size review | High: manual accessibility evidence pending |
| NFR-08 | Maintainable build and core parser/domain coverage | npm scripts and coverage configuration | `VERIFIED_AUTOMATED` | Format/lint/typecheck/tests/coverage/build pass; parser branches 91.25%, domain 81.81%, overall branches 65.8% after persistence fixes | Remote CI pass | Medium: preserve exact commands and supported runtime |
| NFR-09 | Local persistence/reload without claiming backup | IndexedDB repository and E2E | `VERIFIED_AUTOMATED` | Save/reload/reset E2E passes | Real browser storage-loss messaging review | High data limitation: no server backup |
| NFR-10 | Operational logs/metrics privacy review | `server/voice-gateway.mjs`, deployment config | `PARTIAL` | Gateway normalizes errors; no transcript logging found on inspected request path | Review runtime proxy/container logs under live failures | Medium: no production observability SLO |
| NFR-11 | Safety claims accurately distinguish roles, consent, money, legal force | UI labels, README, threat review | `PARTIAL` | Product copy and deterministic tests inspected | Human safeguarding/legal review; no legal outcome claim | Critical: synthetic-only demo; no real work data |
| NFR-12 | <=180 second live demo and selectable-text pitch PDF | `docs/release/DEMO_SCRIPT.md`, `PITCH_DECK_OUTLINE.md` | `MISSING` | Script and content outline exist only | Create/review actual video and PDF tied to final SHA | Critical submission artifact gate |
| NFR-13 / FR-15–21 | Cloud/auth/payment ledger and independent device access | Finale proposal only; no Phase 08 | `BLOCKED` | Not in frozen Round 2 implementation; ledger feature disabled | New approved product requirements, privacy/security/legal design | Deferred; do not implement in Round 2 |

## Routes and primary interaction trace

`src/app/App.tsx` dispatches `/`, `/app`, `/app/new`, `/app/voice`, `/app/records`, `/app/records/:id`, `/app/settings`, `/app/settings/voice`, `/help`, and not-found. `src/ui/AppShell.tsx` owns primary navigation and theme preference. Browser test coverage visits core product routes, checks deep links and unknown records, and exercises buttons in the proposal, review, save, export, deletion, voice-studio and reset paths. Static callback inspection found the reviewed primary controls connected to callbacks; the 21-test run is not an exhaustive proof that every possible UI state is accessible or usable.

## Voice and persistence traces

The core app captures consented, bounded audio in the browser, sends it to a same-origin Node gateway, routes Hindi/Sarvam and Indian English/Deepgram, labels result provenance, then uses the same bounded normalization/parser/session/domain logic as typed and sample inputs. Sarvam Saaras v4 is configured for STT; Deepgram Nova-3 for Indian English agreement STT; Sarvam Bulbul v3 is configured for TTS. Credentials are read by the server process from environment variables, not frontend bundles. No live provider request or microphone capture was run in this audit. `/api/voice/capabilities` reports configuration presence only.

Saving is deliberate through the session/repository boundary into IndexedDB. Reads validate stored aggregates; exports use canonical JSON and Web Crypto SHA-256 verification. The digest is self-consistency/tamper detection relative to the exported content, not identity, timestamp, legal signature, payment or backup evidence.

## Current verification run (2026-11-29)

Run from the audit branch with host Node `v26.5.0` / npm `11.17.0` (outside repo pins):

| Command/check | Result |
|---|---|
| `npm.cmd run format:check` | PASS after formatting the new E2E test |
| `npm.cmd run lint` | PASS |
| `npm.cmd run typecheck` | PASS |
| `npm.cmd test` | PASS, 65 Vitest + 6 Node gateway tests |
| `npm.cmd run test:coverage` | PASS, 65 tests; 91.25% parser/NLP branch, 81.81% domain branch, 65.8% overall branch |
| `npm.cmd run eval:synthetic` | PASS, 2 tests (not the live 40-utterance protocol) |
| `npm.cmd run build` | PASS, Vite production output built |
| `npm.cmd run test:e2e` against `http://127.0.0.1:4173` fresh preview | PASS, 21 Playwright tests, including responsive card, 100-record cap, and confirmed single-record deletion regressions |
| Existing Docker app on `:8082` | An initial run against its stale pre-fix image failed the new regression; it was subsequently rebuilt from the branch and all 19 Playwright tests passed |
| Current branch Docker build and Compose smoke | PASS with elevated Docker access on `127.0.0.1:8082` before the capacity fix; pinned image build, health/routes/security headers and 19 Playwright tests passed |
| Isolated PR branch clean clone | PASS on this workstation at `127.0.0.1:8083` before the capacity fix; empty env, no-cache pinned Node 24 build, all provider capability flags false, 19 Playwright tests passed; temporary clone cleaned up |
| Pinned Node CI command set | PASS in clone using Node 24.13.0/npm 11.6.2: format, lint, typecheck, tests (65 Vitest + 6 gateway), coverage, synthetic eval (2), build |
| `npm audit --omit=dev` and full `npm audit` | PASS, 0 vulnerabilities in both |
| Post-fix isolated Compose verification | PASS on `127.0.0.1:8085`; empty env, no-cache pinned Node 24.13.0 image build, healthy services, and all 21 Playwright tests passed; temporary project removed |
| GitHub PR #23 | OPEN; at the last remote check on SHA `03c8199`, both workflows failed with zero steps. Their annotations cite failed recent account payments or an insufficient spending limit; the PR had no review decision. |

### Follow-up defect fixed after the audit prompt was committed

The architecture and Phase 02/04/07 contracts cap browser-local storage at 100 records. `MAX_RECORDS` was defined but unused, allowing a 101st record. `recordRepository.save()` now checks the count inside the same IndexedDB read/write transaction used to create a new record, so concurrent saves cannot pass the cap. Existing-record updates remain allowed at capacity. The UI directs users to export records they want to keep and remove individual records, or discard the unsaved conversation. A Playwright regression seeds 100 synthetic rows, attempts a new save, checks the limit message, and verifies the count remains 100. A saved-record delete is explicitly confirmed and uses atomic epoch/version checks; tests verify cancellation preserves it and confirmation removes it. These are focused persistence conformance fixes within the frozen architecture.

The first responsive regression run intentionally exposed the stale Compose image. The current branch image was subsequently rebuilt, and the responsive regression passed against preview and Docker. Historical `CLEAN_CLONE.md` evidence remains tied to its recorded SHA.

## Release severity summary and corrective actions

1. **Critical: live speech/provider evidence absent.** Run physical microphone, live STT, audible TTS, cancellation and failure cases with fictional content and participant consent; retain denominators and sanitized evidence.
2. **Critical: CI/remote review blocked.** GitHub says recent account payments failed or the Actions spending limit must increase. The repository/account owner must resolve billing, rerun CI to a genuine pass, and obtain human review. The zero-step failure is not evidence of code failure or pass.
3. **Critical: public/independent clone gate pending.** Repository is reported private; changing visibility requires explicit owner approval. Do not make it public from this audit.
4. **Critical: submission artifacts missing.** Record and validate actual <=180s demo and selectable-text PDF against exact final SHA before submission.
5. **High: manual accessibility and complete live shared review pending.** Complete keyboard/screen-reader/contrast/target-size review and two-person scenario.
6. **High: second-machine clone remains outstanding.** The same-workstation isolated keyless clone passed; obtain a separate-machine run.
7. **Medium: GitHub hosted runner blocker.** Local pinned Node 24 checks pass, but GitHub Actions is still prevented from starting by the account payment/spending-limit issue; this cannot be converted into a green GitHub check locally.

## Explicit non-goals

No Phase 08, login, cloud database, PostgreSQL, cross-device sync, real employment data, multilingual agreement interpretation, LLM decision-making, payment ledger, or public visibility change is part of this audit fix.
