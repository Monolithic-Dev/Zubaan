# Requirements traceability and release evidence

Status: **PARTIAL IMPLEMENTATION EVIDENCE; RELEASE GATES NOT SATISFIED**

Snapshot: application behavior tested on merged code at `8e6a71d`; current docs-only `main` is `920d063`. The following status is evidence-specific: automated checks do not establish live speech, usability, independent operation, or release acceptance. `PASS (automated)` means only the referenced deterministic check passed.

## P0 requirements and functional requirements

| ID | Scope | Automated/local evidence | Gate status / outstanding evidence |
|---|---|---|---|
| P0-01 / FR-01 | Keyless welcome, health, synthetic seed, and help | Local Compose health check; clean local clone build and 18 E2E tests; `CLEAN_CLONE.md` | **PARTIAL** — independent/public clone and signed-out check pending |
| P0-02 / FR-02, FR-03, FR-12 | Actual push-to-talk ASR and spoken read-back on a verified setup | Deterministic browser adapter and fallback tests only | **NOT RUN (live)** — branded Chrome microphone, supported locale, and audible TTS verification pending |
| P0-03 / FR-03 | Hindi/English and bounded Hinglish | Locale/provider capability wiring and deterministic language tests | **PARTIAL** — actual language-specific speech quality is unmeasured |
| P0-04 / FR-04 | Bounded daily-rate proposal and clarification | Parser, number, date, normalization, validation, and synthetic evaluator tests | **PARTIAL** — live recognition-to-term performance is unmeasured |
| P0-05 / FR-07, FR-08 | Personal save, optional shared review, and discard | E2E personal-decline and shared-review flows | **PARTIAL** — consenting two-person live roleplay pending; role is not identity proof |
| P0-06 / FR-06 | Material comprehension question and repair | E2E typed proposal and comprehension/review scenarios | **PARTIAL** — end-to-end live spoken mismatch and repair pending |
| P0-07 / FR-05, FR-09 | Field correction/counter-offer, revision, and two role decisions | Reducer/revision/session tests and E2E revised-term flow | **PARTIAL** — manual complete live workflow pending |
| P0-08 / FR-10, FR-11 | Persistence, history, digest, JSON and print export | Persistence, snapshot, print, and E2E save/reload/export/reset coverage | **PARTIAL** — independent browser/device review and release evidence archive pending |
| P0-09 / FR-02, FR-12, FR-13 | Recovery, no-save, reset, consent, and explicit mode labels | Voice fallback and reset E2E; static configuration review | **PARTIAL** — physical browser/provider behavior and full manual privacy review pending |
| P0-10 / FR-14 | Tests, live voice evidence, clean clone, and submission assets | Local type/lint/format/test/eval/build/coverage and Playwright evidence | **BLOCKED** — remote CI has no passing run; public clone, actual voice, video, PDF, and approvals absent |
| FR-01–FR-14 | P0 functional scope | 65 Vitest + 6 gateway tests, 2 synthetic evaluator tests, 18 E2E tests recorded on implementation tree | Automated evidence is not equivalent to all acceptance gates; see individual rows and NFR/T tables |
| FR-15–FR-17 | Optional P1 event/payment ledger | No Phase 07 implementation authorized | **DEFERRED** by approved freeze; T-17–T-19 not release evidence |
| FR-18–FR-19 | Future closure/authenticated access | Not implemented | **FUTURE**; T-20/T-21 excluded from current release scope |

## Non-functional requirements

| ID | Status | Evidence / gap |
|---|---|---|
| NFR-01 Reproducibility | PARTIAL | Local no-env clone build and keyless smoke passed; anonymous second-machine public clone not run. See `CLEAN_CLONE.md`. |
| NFR-02 Performance | NOT RUN | No reference-device warm-use or 100-record p95 measurement. See `PERFORMANCE.md`. |
| NFR-03 Voice reliability | NOT RUN | No valid 40-attempt live benchmark; no measured thresholds. |
| NFR-04 State integrity | AUTOMATED PARTIAL | Domain/session/persistence tests pass on recorded suite; no claim beyond tested cases. |
| NFR-05 Degraded availability | AUTOMATED PARTIAL | Keyless shell and fallback flows tested; manual offline-after-assets-loaded exercise not recorded. |
| NFR-06 Privacy/security | PARTIAL | No-key startup and repository/config review; npm audits reported zero advisories on 2026-11-28. No certification or complete human review. |
| NFR-07 Accessibility | AUTOMATED PARTIAL | Responsive E2E bounds at 320/390/768/960 and theme checks pass; manual keyboard, screen-reader, target-size, and contrast audit pending. |
| NFR-08 Maintainability | AUTOMATED PARTIAL | Local format/lint/typecheck/tests/build passed; core branch thresholds met. Remote CI blocked before steps. |
| NFR-09 Durability | AUTOMATED PARTIAL | Local persistence/reload/reset tests passed; no backup/restore guarantee. |
| NFR-10 Observability | PARTIAL | Static/config review only; no formal sanitized operational-log review attached. |
| NFR-11 Safety | PARTIAL | UI/automated guard review; no real-world legal, identity, payment, or harm claim is made. |
| NFR-12 Demo | NOT RUN | No qualifying <=180-second actual-voice video or selectable-text PDF. |
| NFR-13 Future scale | DEFERRED | No production-scale claim or measurement is in scope. |

## Test trace

| Test ID | Evidence recorded | Status |
|---|---|---|
| T-01 | Local keyless clone Compose build/health; `CLEAN_CLONE.md` | PARTIAL; independent/public clone pending |
| T-02 | Automated typed/sample and fallback E2E paths | PARTIAL; manual offline-after-load browser check pending |
| T-03 | Automated explicit-consent/no-start test and adapter coverage | PARTIAL; physical mic path pending |
| T-04 | No human 40-attempt result | NOT RUN |
| T-05 | Browser ASR adapter unit coverage | AUTOMATED PARTIAL; live fragment/voice behavior pending |
| T-05a | Deterministic lifecycle tests exist in adapter/controller suites; no live speech result | AUTOMATED ONLY; re-review named oracles before marking passed |
| T-06 | Parser/normalization/number/date/validation suite and synthetic evaluator | AUTOMATED PARTIAL; real speech input quality pending |
| T-07 | Revision/reducer unit and E2E changed-term coverage | AUTOMATED PARTIAL |
| T-07a | No-op/material-change/cancel behavior covered by domain regression suite | AUTOMATED PARTIAL; manual review pending |
| T-08 | Typed comprehension and shared-review E2E paths | AUTOMATED PARTIAL; live spoken repair pending |
| T-09 | Decline-to-fresh-personal-path E2E | AUTOMATED PARTIAL; human two-role exercise pending |
| T-09a | Personal-path regression appears in product-recovery E2E coverage | AUTOMATED PARTIAL; inspect fresh-state details during human review |
| T-10 | Separate role paths exercised by deterministic E2E | AUTOMATED PARTIAL; self-declared roles do not authenticate people |
| T-11 | Session, policy, turn, and reducer tests | AUTOMATED PARTIAL |
| T-11a | Session-controller and decision-context regression suites | AUTOMATED PARTIAL; no identity proof |
| T-12 | Save/reload/reset/export browser E2E | AUTOMATED PARTIAL |
| T-12a | Reset/late callback and persistence regression suites | AUTOMATED PARTIAL; no storage backup guarantee |
| T-13 | Canonical snapshot/export unit and E2E tests | AUTOMATED PARTIAL |
| T-13a | Snapshot/canonical parser suites | AUTOMATED PARTIAL; exact oracle cases are represented by unit tests, not a separate signed report |
| T-14 | Voice unavailable/fallback and cancellation E2E | AUTOMATED PARTIAL; live provider/network behavior pending |
| T-14a | Unsupported capability/fallback code tests | AUTOMATED PARTIAL; physical insecure-origin check pending |
| T-15 | Reset, consent, and hostile-input relevant tests; static source/config review | PARTIAL; no external-storage deletion claim |
| T-16 | Local lint/type/test/build/coverage and 18 Playwright; GitHub jobs have zero steps | BLOCKED for remote CI and submission evidence |
| T-16a | Built-container keyless smoke and E2E; no physical branded-Chrome run | PARTIAL |
| T-17–T-19 | P1 ledger excluded | DEFERRED |
| T-20–T-21 | Future closure/authentication excluded | FUTURE |

## Evidence provenance

Commands and result counts above are the recorded local implementation checks on 2026-11-28; the clean-clone run is separately detailed in `CLEAN_CLONE.md`. GitHub Actions on PRs #17–#20 were marked failed before job steps executed, so they produced no code-level CI result. This record does not turn unrun/manual tests into passes. Human reviewer names and sign-off are pending.

## Current release-candidate evidence update (2026-11-29)

This update supplements the historical snapshot above; it does not convert live or human gates into passes.

| Area | Latest recorded evidence | Remaining gate |
|---|---|---|
| Pinned runtime and build | Clean clone with Node 24.13.0 / npm 11.6.2; format, lint, typecheck, tests, coverage, synthetic evaluation, and production build passed. | GitHub Actions must execute and pass on the current PR head. |
| Browser and container | 21 Playwright tests passed against the current source preview and latest no-cache, empty-env Compose build; health and browser flows passed. Persistence regressions cover the 100-record limit, data preservation, and confirmed single-record deletion. | Independent second-machine clone and human review remain open. |
| GitHub Actions | At the last remote check on PR SHA `03c8199`, both workflows failed before any step; annotations cite account payment or spending-limit status. | Resolve the account gate and obtain a genuine remote pass. Local commands are not a remote CI pass. |
| Live voice and shared review | No real microphone, provider request, audible TTS, or two-person rehearsal was run. | Record consented manual results with fictional data. |
| Accessibility and submission | Responsive automation passed; no manual assistive-technology review, demo video, or final PDF is recorded. | Complete and attach those human/submission artifacts against the final candidate. |
