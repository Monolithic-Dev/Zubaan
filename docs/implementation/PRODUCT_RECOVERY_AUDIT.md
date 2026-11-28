# Product recovery audit

**Audit date:** 28 November 2026  
**Audited revision:** `7a76578` (`main` merge of PR #14)  
**Scope:** recovery directive gates A–C and G, with no hosted provider, authentication, or payment-ledger activation.

## Executive finding

The current website is a polished landing page plus a voice capability preflight. It is not an agreement product yet. The domain reducer, session controller, bounded parser, IndexedDB repository, revision hashing, export verification, and several UI components exist, but the only application routes are `HOME`, `HELP`, and `PREFLIGHT`. `Home` routes both prominent actions to preflight. No UI calls `createSessionController`, and there is no reachable saved-record/history/settings flow. Thus, the core modules are disconnected from the product experience; the screenshots accurately show this gap.

## Repository and runtime evidence

- Git history contains seven phase merges and the latest merged UI work (`7a76578`); working tree initially had one untracked file, the user-supplied `docs/ZUBAAN_PRODUCT_COMPLETION_AND_RECOVERY.md`. It was preserved.
- Active starting branch: `feat/voice-setup-help-ux`, equal to `origin/feat/voice-setup-help-ux`; recovery work is isolated on `fix/product-recovery-core-flow`.
- `src/app/routes.ts` declares only `HOME | HELP | PREFLIGHT`.
- `src/app/App.tsx` constructs browser ASR/TTS adapters only for `VoicePreflight`; no product session or record repository is wired.
- `src/ui/Home.tsx` labels the primary action “Check voice setup” and sends both hero and close actions to preflight.
- `src/ui/VoicePreflight.tsx` invokes a separate `createPreflightTurnManager`, with fixed prompt/sample results. It does not parse into agreement terms.
- `src/app/sessionController.ts`, `src/nlp/extract.ts`, `src/domain/reducer.ts`, `src/persistence/recordRepository.ts`, and `src/export/snapshot.ts` provide reusable parts, but are not called from the visible application.
- `src/ui/AppShell.tsx` has an “Account preview” dialog; it truthfully says accounts are unavailable, but the recovery contract prefers removing login/signup affordances in favour of guest/local preferences.
- `nginx/default.conf` serves only `/`, `/index.html`, and assets; all other paths are 404. Deep links and SPA refresh are not supported.
- No agreement lifecycle E2E spec exists. Existing E2E files cover foundation/preflight and voice fallback only.
- `gh auth status` reports the configured GitHub token for `Mahakisore7` is invalid. PR state and GitHub checks could not be freshly queried. Git history proves PR #14 was merged locally; it does not prove the current remote check state.
- Browser/physical microphone and speaker evidence is not inferred from source inspection. It remains a manual verification gate.

## Requirement traceability

Severity: **P0 blocker** means the required product outcome is not reachable; **P1 gap** means useful product/release work remains; **Deferred** is deliberately out of current scope.

| Requirement | Status before recovery | Evidence / root cause | Corrective action |
|---|---|---|---|
| FR-01 launch/home | Partial | Static Docker shell exists; home leads into diagnostics | Route home CTA into guest workspace; retain keyless launch |
| FR-02 consent and capture | Partial | Preflight has explicit mic consent; agreement scope does not | Bind consent to active worker/session and explicit voice action |
| FR-03 actual speech | Partial | Browser adapter exists only in preflight | Route final ASR through the bounded parser and current agreement controller; leave physical mic evidence pending |
| FR-04 structured terms | Disconnected | Parser and term validator exist; no visible workflow consumes candidates | Use one controller for SAMPLE, TEXT, and LIVE_ASR; clarify unresolved fields |
| FR-05 revision/counter-offer | P0 blocker | Revision hashing exists; UI has no revision editor/history | Add field-specific amendment path and show immutable revisions |
| FR-06 comprehension repair | P0 blocker | `evaluateCheck` and dialogue policy exist; no agreement screen invokes them | Require unit-aware teach-back and visibly repair mismatches |
| FR-07 personal path | Disconnected | Controller/reducer contain personal concepts; no UI path | Explicit review, optional personal confirmation, save only on request |
| FR-08 shared review | P0 blocker | Domain actions exist but are unreachable | Separate role review and explicit consent/handover UI |
| FR-09 exact-version decisions | P0 blocker | Reducer/controller have decision scaffolding; visible app does not use it | Bind each decision to current revision, digest, role, session, consent, check and readback; reject stale callbacks |
| FR-10 persistence/reload | Disconnected | IndexedDB repository exists; app never opens it | Persist only after explicit save; records route loads actual saved data |
| FR-11 portable export | Disconnected | Snapshot/export/verification modules exist; no route/action uses them | Add record export and verification from saved snapshot |
| FR-12 degradation | Partial | Preflight has fallback/errors; no product voice path | Preserve typed/sample fallback and explicit source/provider state in product flow |
| FR-13 privacy | Partial | Synthetic labels and no audio persistence in visible probe | Make consent, unsaved state, reset and no-identity claims visible in product workflow |
| FR-14 release | Partial/unverified | Compose and scripts exist; remote CI inaccessible | Run actual scripts/build/E2E/Docker when available; document any external blocker |
| FR-15–17 payment ledger | Deferred | Types use `never`; feature flag is false | Keep hidden; no fake ledger or balance UI |
| FR-18–19 | Future | Explicitly deferred in freeze | No work in recovery scope |

## Additional implementation risks

1. `createSessionController` stores the draft but its current decision flow does not itself enforce every frozen interaction guard. A route must not treat a reducer stage alone as proof of consent/readback/teach-back.
2. `validateCandidate`/`validateAggregate` currently provide shallow structural checks. Persistence display/export must not turn an unverified object into a trust claim; recovery changes should strengthen only the boundary needed by the shipped workflow and add regressions.
3. `src/nlp/extract.ts` is deliberately bounded and currently extracts only a subset (days, money, one date); aliases, due date, payment/advance distinctions and ambiguity are not fully understood from open speech. Unresolved terms must be asked explicitly, never guessed.
4. `AppShell` navigation and nginx path handling need to stay coherent; client routes must work on refresh in the built Docker app.
5. Current CI cannot be freshly inspected while GitHub auth is invalid. Earlier session screenshots reported GitHub Actions billing/spending-limit blocks. Treat that as historical context, not a newly verified status.

## Recovery sequence and exit evidence

1. **A — agreement path:** implement guest session, sample/text/voice inputs, one bounded semantic/domain pipeline, missing-field clarification, readback, comprehension check/repair, field amendments, separate reviews, explicit save and cancellation.
2. **B — voice:** use existing browser adapters and current controller, never claim actual physical voice verification until tested on branded Chrome.
3. **C — usable product:** reachable workspace, saved records/details/export, local settings, removal of fake-auth calls-to-action, keyboard/responsive states.
4. **G — release:** run repository-defined format, lint, typecheck, unit, E2E and production build; exercise the built app and Compose startup. Record every unavailable external/manual check separately.

This audit describes the pre-change baseline. Follow-up commits must update implementation evidence and unresolved gates without rewriting historical results or claiming an unperformed physical microphone test.

## Recovery implementation and verification

**Recovery revision:** local `fix/product-recovery-core-flow`, fast-forwarded to `origin/main` at `7a76578` before these changes. The table above is a historical baseline; the following statuses describe the current branch.

| Requirement | Current status | Evidence and remaining limit |
|---|---|---|
| FR-01 launch/home | Implemented | Landing actions open the guest workspace or fictional demo. |
| FR-02 consent and capture | Partial | Explicit per-role microphone notice; physical device permission/capture has not been exercised. Typed and sample inputs do not request microphone access. |
| FR-03 actual speech | Partial | Browser `SpeechRecognition` final results are fenced and submitted to the same controller/parser as typed input. Live provider, hardware capture, and provider-offline behavior still need manual verification. |
| FR-04 structured terms | Partial | Supported day/rate/advance and constrained date values are extracted; ambiguity and missing fields stay visible for confirmation. Names and unrestricted conversation are not inferred. |
| FR-05 revision/counter-offer | Partial | A changed payment due date creates a hashed new revision and invalidates current decisions. Other fields do not yet have an equivalent dedicated amendment path. |
| FR-06 comprehension repair | Partial | Shared review requires an amount plus `per day` teach-back; incorrect/total-only answers remain unaccepted. This is not a broad comprehension assessment. |
| FR-07 personal path | Implemented | Worker text/sample workflow requires current readback, explicit personal confirmation, and separate save action. |
| FR-08 shared review | Implemented with limits | Worker opt-in precedes shared review; hirer terms remain hidden until hirer opt-in; both roles review separately. Decline exits the shared state and offers a fresh worker-only record with a new session/record and no shared decisions/history. |
| FR-09 exact-version decisions | Partial | Acceptance checks current role, revision digest, readback, rate-unit check, and session-bound shared consent. Final shared save returns to worker and requires both role consents and two distinct current-version acceptances. Physical cross-device identity is not established; this is a shared-device prototype. |
| FR-10 persistence/reload | Implemented | IndexedDB saves only after explicit action; browser E2E saves, reloads, and reopens a local record. |
| FR-11 portable export | Implemented | Saved snapshot digest is verified before JSON download; browser E2E checks the verified result. |
| FR-12 degradation | Partial | Typed/sample fallback and visible browser speech errors are available. Provider-offline and actual microphone denial recovery need device testing. |
| FR-13 privacy | Partial | Local-only records, explicit capture/save/reset actions, synthetic-only disclaimers, and destructive reset confirmation are present. Browser speech services may process audio/text remotely; reset does not delete downloaded exports. |
| FR-14 release | Partial | Current production image builds and serves on alternate port 8081; health, deep-link, missing asset/API paths and Playwright pass. Canonical port 8080 is occupied by an unrelated `spark` container, so Compose could not own its configured port here. PR #15 is open and was inspected. Both GitHub Actions checks failed before starting a runner: GitHub reports failed recent account payments or an insufficient spending limit. No code-level CI result was produced. |
| FR-15–17 payment ledger | Deferred | No ledger UI, events, balances, or payment claims were added. |
| FR-18–19 | Deferred by approved freeze | Outside this recovery scope. |

### Verification run

Commands run on the current source:

- `npm run format` — pass.
- `npm run lint` — pass, zero warnings.
- `npm run typecheck` — pass.
- `npm test` — pass, 43/43 tests across 20 files.
- `npm run eval:synthetic` — pass, 2/2 metric tests. This is not the 50-case P0 accuracy benchmark or the 40-live-attempt benchmark.
- `npm run test:coverage` — pass, 62.66% statements, 60.00% branches, 61.53% functions, 67.27% lines. The session controller has direct lifecycle coverage; persistence and IndexedDB boundaries remain weakly covered. No coverage threshold is configured.
- `npm run test:e2e` against a fresh Docker image on `http://127.0.0.1:8081` — pass, 11/11 Playwright tests: landing/workspace, voice fallback, typed extraction, personal save/reload/export, two-role teach-back and consent, revision 2, decline-to-personal fork without shared history, reset, and deep links.
- `docker compose build` — pass. HTTP checks: `/healthz` 200, `/app/new?demo=1` 200, missing `/assets/*` 404, missing `/api/*` 404. `docker compose config --quiet` passed earlier in the recovery run.
- Physical desktop Chrome microphone, dynamic spoken readback audibility, provider degradation, the 50-case P0 benchmark, the 40-live-attempt protocol, clean-clone release, and submission video/PDF are **not run**. No field-validation or production-readiness claim is made.

### Delivery gate and unresolved work

- PR #15 exists at `https://github.com/Monolithic-Dev/Zubaan/pull/15`, is open, has no approval yet, and reports `mergeStateStatus: UNSTABLE`. Both checks (`CI` and `Phase 01 checks`) failed before runner startup. Their annotations state: “The job was not started because recent account payments have failed or your spending limit needs to be increased.” This is a GitHub billing/spending-limit blocker, not a code failure; rerun CI after the repository account issue is resolved.
- GitHub returned HTTP 403 for both the main-branch protection and repository rulesets endpoints, with the message “Upgrade to GitHub Pro or make this repository public to enable this feature.” Branch protection and required review settings could not be inspected for this private repository; no approval is recorded on PR #15.
- Do not merge without required CI and owner review. The user requested the PR approval checkpoint; no merge is authorized for this recovery change.
- Before calling the product release-ready, complete device-level speech checks and the frozen synthetic/live evaluation protocols, strengthen IndexedDB boundary coverage, and finish the release assets.

### Follow-up: provider integration and visual recovery (28 November 2026)

The branch now includes a same-origin Node voice gateway. Hindi STT routes to Sarvam Saaras v4, Indian English STT to Deepgram Nova-3, and spoken read-back to Sarvam Bulbul v3. Both local `.env` keys are present in the gateway environment (presence verified without printing values); this does not validate key authorization, provider credits, or a real provider round trip. Automated provider tests mock the upstream APIs and do not consume credits. Do not treat mocked transcript/audio as live acoustic evidence.

The agreement read-back layout now has spaced alerts, responsive term cards, a sticky navigation bar, consistent light/dark secondary controls, and scroll positioning that keeps the page back link and label visible below the navigation. The Help screen identifies provider routing and reports configuration without claiming that upstream access is healthy. Gateway requests are bounded to 15 seconds/5 MB of captured audio, 500 synthesis characters, 30 second upstream timeouts, and in-memory per-route rate limits; no audio is persisted by Zubaan.

Latest local verification against this branch:

- `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` (43 unit tests plus 6 mocked gateway tests), and `npm run build` passed.
- `npm run test:e2e` against the rebuilt Compose image at `http://127.0.0.1:8082` passed 13/13 tests, including mobile/desktop term-card bounds, sticky navigation, dark/light button contrast, readable scroll positioning, help configuration, and recovery flows.
- Compose health returned 200. `/api/voice/capabilities` returned configured flags for both STT locales and TTS; no credential values are exposed. The `/api/voice` proxy and invalid-request handling were smoke checked.
- The app is running locally on port 8082. Port 8080 remains occupied by the unrelated `spark` service and port 8081 by the earlier Zubaan preview; neither was stopped.
- Live microphone capture, real Deepgram/Sarvam request validity, audible TTS, acoustic quality, frozen accuracy protocols, and production review gates remain unverified. CI/billing status must be checked again after the follow-up push.

### Follow-up: expanded speech access (28 November 2026)

Per the product owner request, the same-origin gateway now offers Sarvam Saaras v4 transcription for its 22 documented Indian languages plus Indian English; English agreement recognition remains routed to Deepgram. Sarvam Bulbul v3 playback is enabled for its 11 documented languages with explicit recommended speaker IDs. The new `/app/voice` studio is intentionally isolated from agreement understanding: it requires explicit fictional-audio disclosure, uses a user-selected locale, caps recording at 15 seconds, keeps text transient in the page, supports cancel/copy/clear, and permits exact transcript read-back where Bulbul supports the locale. Transcripts in non-Hindi/English locales are not interpreted, approved, or persisted. The agreement workflow remains Hindi/English only until prompts, parser, repair dialogs, and safety evaluation receive language-specific review.

Gateway mocks cover every configured Saaras STT locale and Bulbul TTS locale; this verifies request mapping only. Real credentials, credits, linguistic transcription quality, speaker pronunciation, and physical microphone/speaker operation remain manual checks. The frontend does not receive provider credentials.

Expanded-access verification completed on the rebuilt Docker app:

- `npm run format:check`, `npm run lint`, and `npm run typecheck` passed.
- `npm test` passed 43 Vitest tests and all 6 mocked Node gateway tests; the provider test visits 22 Sarvam Indic STT locales and all 11 Bulbul TTS locales with fake credentials/upstream responses.
- `npm run build` passed. `docker compose up -d --build` rebuilt both images; the voice Dockerfile includes the locale catalogue module.
- `GET /healthz` returned 200. `GET /api/voice/capabilities` reports 23 configured STT locales and 11 configured TTS locales, without credential values. This is configuration presence only, not real provider authentication, credits, or quality validation.
- `E2E_BASE_URL=http://127.0.0.1:8082 npm run test:e2e` passed 17/17 Playwright tests on the running Docker app. The added tests cover Bengali mock transcription/read-aloud, explicit consent, copy/clear, both themes, the landing CTA, mobile navbar containment, and cancellation of a pending permission prompt.
- Desktop and mobile screenshots were visually inspected in light/dark themes. The mobile navbar keeps all controls within the 390 px viewport; compact labels preserve accessible names.

The live credentials were not used for upstream requests. Acoustic quality in the expanded languages and voice pronunciation still require human listening checks before claiming production-ready multilingual agreement support.

### PR delivery correction (28 November 2026)

The delivery-gate section above reflects the initial recovery checkpoint. The repository owner merged PR #15 at merge commit `16b9152` at 13:23 UTC. The voice gateway, UI refinements, permission lifecycle fix, and language studio commits were pushed after that merge, so they are not in `main` from PR #15. They have been collected on `feat/multilingual-speech-expansion` in [PR #16](https://github.com/Monolithic-Dev/Zubaan/pull/16) for owner review. PR #16 is open and its two checks failed before any workflow steps for the same account billing/spending-limit reason. No code-level CI result was produced; rerun checks once the account issue is resolved.
