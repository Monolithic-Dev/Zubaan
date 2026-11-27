# ZUBAAN — PHASE 02: Core Domain & Working Vertical Slice

**Document baseline:** approved Architecture Freeze v1.1 | **Team:** Code Blooded | **Track:** Livelihoods and small businesses | **Status:** implementation specification, not executed software.

**Predecessor:** Phase 01 completed and reviewed. **Branch:** `feat/phase-02-core-domain-vertical-slice`. **Scope trace:** T-06/07/07a/08/09/09a/10/11/11a/12/12a, partial T-13/15.

This standalone phase document includes normative contracts, precise tasks, test oracles, release boundaries and a complete Claude Code prompt. Read all sections and appendices before implementation. It assumes the preceding phase repository exists, not a blank repo. The phase plan is approved for documentation; execution and merge remain subject to actual gate evidence. The optional payment lifecycle is deliberately deferred by the approved freeze; it is not missing from the product roadmap.

## 1. Objective and release boundary

Deliver the first persisted, working vertical slice, independent of browser speech service availability: a fictional work proposal → valid structured draft → worker personal read-back → optional shared review → separate material checks and decisions → counter-offer preview and revision → renewed decisions → saved record → reload. This is the actual domain engine used by Phase 03, not a demo-only implementation. P02 uses deterministic SAMPLE inputs and explicit MANUAL controls; free-text semantic interpretation and live domain turns arrive in P03. Keep the real P01 preflight available and unchanged. Never label sample confirmations live. Implement security invariants when the feature is introduced; P04 adds export and adversarial assurance, not the first authorization guard.

Prerequisites: Phase 01 merge and `PHASE_01_HANDOFF.md`, successful static smoke and recorded preliminary actual speech gate (if failed, lead's written decision to continue deterministic work while resolving voice; no release waiver). Verify Node/npm/image pins, lockfile, P01 interfaces and test scripts. Target SR 6–8 and PV 2–3 person-hours; coordinate with P03 vocabulary design but no overlapping edits before contracts are committed. No ledger, remote auth, data import, arbitrary agreements, legal validation, or PII.

## 2. File plan and dependency ownership

| Path under repo | Operation / owner | Exact responsibility |
|---|---|---|
| `src/domain/types.ts` | extend / SR | add all frozen Revision, Decision, PersonalReview, Consent, RecordCandidate/Aggregate, reserved ledger type definitions; do not duplicate P01 primitives |
| `src/domain/validate.ts` | add / SR | runtime validators, strict field allowlists, calendar/paise/range checks, aggregate validation |
| `src/domain/revision.ts` | add / SR | diff, construct immutable body, validate ancestry, create prepared digest through port |
| `src/domain/reducer.ts` | add / SR | pure transition function, state, guards, commands/effects, no IO |
| `src/domain/selectors.ts` | add / SR | planned total, schedule end, provenance, current role decisions, eligibility |
| `src/export/canonical.ts` | add / SR | pure canonical serialization + injected SHA-256 port; used now for revision integrity, P04 extends export |
| `src/persistence/migrations.ts` | add / SR | version 1 only; upgrade creates three stores and indexes |
| `src/persistence/db.ts` | add / SR | open/close/versionchange, typed transaction adapter, browser failure mapping |
| `src/persistence/recordRepository.ts` | add / SR | validated save/list/get/delete/reset and epoch/idempotency |
| `src/app/sessionController.ts` | add / SR+PV | sole current session/role/turn owner, context creation, effect lifecycle, subscribed snapshots |
| `src/app/routes.ts`, `App.tsx`, `config.ts` | modify / PV | HOME/HELP/PREFLIGHT/CONVERSATION/RECORDS/RECORD/SETTINGS; no URL secret, no new deps |
| `src/dialogue/policy.ts`, `prompts.ts`, `comprehension.ts` | add / PV | guided structured input and exact material review; P03 extends text/live |
| `src/ui/Conversation.tsx`, `Review.tsx`, `Record.tsx`, `Records.tsx`, `Settings.tsx` | add / PV | thin controls driven by snapshot; no direct writes |
| `src/i18n/en-IN.ts`, `hi-IN.ts` | extend / PV | shared message keys, provisional localized labels, not speech quality claim |
| `src/app/demoSeed.ts` | add / SR | one explicit fictional starter scenario, fixture IDs; no auto-approved or fabricated record |
| `tests/unit/{validate,revision,reducer,canonical,selectors,comprehension}.test.ts` | add | pure contract tests |
| `tests/integration/sessionController.test.ts` | add | fake clock/id/hash/repo; races |
| `tests/e2e/{vertical-slice,persistence}.spec.ts` | add | actual IndexedDB in browser with deterministic input, reload, tab and failure flows |
| `tests/fixtures/phase02-scenarios.json` | add | fixed inputs/oracles described below |
| `docs/implementation/PHASE_02_HANDOFF.md` | add | actual results, exports/types, known gaps, next phase contract |

Maintain P01 scripts, pins, port and static HTTP surface unchanged. No environment variables. IndexedDB transactions are tested in Playwright real browser rather than adding a second in-memory DB dependency. Unit tests use injectable repository ports only. Vitest config must include integration tests and exclude E2E. Preserve P01 provider tests. Add no routing library, no state framework, no HTTP API.

## 3. Runtime schemas, date and currency validation

Normative exact persisted types and physical DB layout are embedded in Appendix A. Use those shapes verbatim. Runtime validation is not a TypeScript cast. At domain boundary, accept only plain object records with expected own keys, no unknown keys, no accessors/prototypes, arrays bounded before iteration; require canonical UUID lower-case, ISO UTC timestamps, lowercase 64-hex digest. Reject lone surrogate and forbidden controls; NFC + trim at input normalization, then require canonical values in persisted input. Do not automatically transform an invalid persisted record. `Result<T>` error shape inherited from P01. Never expose raw browser exceptions in UI.

Required named exports (exact argument types from appendix):

```ts
export function validateTerms(partial: unknown, referenceDate: DateISO): Result<Terms>;
export function parseDateISO(value: unknown): Result<DateISO>;
export function addCalendarDays(date: DateISO, days: number): Result<DateISO>;
export function validateCandidate(value: unknown): Result<RecordCandidate>;
export function validateAggregate(value: unknown): Result<RecordAggregate>;
export function plannedTotal(terms: Terms): number;
export function lastWorkDate(terms: Terms): DateISO;
export function sourceSummary(record: RecordCandidate): Source | 'MIXED';
```

Calendar algorithm: regex YYYY-MM-DD, year/month/day integer, Gregorian leap rule `%4 && (%100!=0 || %400==0)`, verify day within month; add date-only days via UTC calendar components (not free-text Date parsing, not browser local timezone), format zero-padded ISO. Use lexicographic comparisons only on validated ISO date strings. `referenceDate`=2026-11-27 fixed demo by default; explicitly label calendar. DEVICE mode (if offered) obtains IST date with Intl `formatToParts`, immutable in session; no need for an actual time setting in Round 2. Require start ≥ referenceDate, ≤ ref+365; due ≥ start+plannedDays−1. The frozen +365-day proposal horizon applies to start; require a valid due date within the supported proposal context, and never clamp. If the intended due date is outside supported parsing vocabulary, ask for an explicit valid absolute date. Use integer paise only, safe integer checks before/after multiplication; 30×1,000,000=30,000,000 fits exact bound. Planned total is not earned wages; advance is proposed, not received; never display a balance as already paid. `rateUnit:'DAY'`, currency INR only after explicitly confirmed rate; unknown advance missing until user indicates zero. Input validation error returns `field` where relevant. Partial draft accepts missing values but never publishes as validated Terms.

Canonical test scenario (all fixtures fictional, fixed date):

```json
{"workerAlias":"Raju","hirerAlias":"Suresh ji","workLabel":"painting","startDate":"2026-12-07","plannedDays":3,"dailyRatePaise":70000,"rateUnit":"DAY","proposedAdvancePaise":50000,"paymentDueDate":"2026-12-13","currency":"INR"}
```

Derived end Dec 9, planned ₹2,100; proposed advance ₹500. A date patch to Dec 12 yields same total, all other material fields identical. Invalid examples: 0/31 days, decimal days, 0/1,000,001 paise, advance > total, invalid dates 2026-11-31, deadline before Dec 9, unknown field `isAccepted`, NaN, extra prototype. For change validation, apply only allowed term keys (fixed unit/currency immutable in P0); no unrestricted `Object.assign` from external input. Return CLARIFY for incomplete candidate rather than mutating validated revision.

## 4. State reducer and revision engine

```ts
type StableStage = 'CONSENT'|'DRAFT'|'CLARIFYING'|'READBACK'|'PERSONAL_READY'|
 'REVIEWING'|'REPAIRING'|'ONE_ACCEPTED'|'BOTH_ACCEPTED'|'PERSONAL_SAVED'|'SHARED_SAVED'|'DISCARDED';
type Stage = StableStage | 'PATCH_PREVIEW'|'REVISION_PENDING'|'SAVING';
type Draft = {terms:Partial<Terms>;fieldSources:Partial<Record<keyof Terms,Source>>};
type PatchPreview = {patch:Partial<Terms>;fieldSources:Partial<Record<keyof Terms,Source>>;
 baseRevisionId:UUID;baseDigest:Digest;changedFields:(keyof Terms)[];returnState:StableStage;proposedBy:Role;source:Source};
```

Session state includes sessionId, generation, role, locale, referenceDate, clockMode, fresh recordId, epoch, stage, draft, revisions, decisions, personalReviews, consents, optional active ReviewContext (exact frozen fields), patchPreview, pending revision body, pending save candidate+command, current error, sharedEverEntered, worker account snapshot before sharing, savedRecord or null. No raw utterance. Keep transient review context separate from persisted schema. Use discriminated actions and effects; controller injects UUID/clock/crypto and dispatches typed requests, never arbitrary state objects. Define a single reducer `reduce(state,action): Result<{state:SessionState;effects:readonly DomainEffect[]}>`. Export `createSession(initial)` with injected IDs/date/epoch. Stable reducers can return same immutable state on ignored stale duplicate; report typed error, no effects. Never throw for user input. Controller handles unexpected errors conservatively. No React/DOM/DB/network/Date.now/random in domain reducer. `DomainEffect` union includes HASH_REVISION(body,token) and SAVE_RECORD(candidate,epoch,commandId,token); in P03 delivery effect orchestrated by controller; no async in reducer.

| Action (internal, controller constructed) | Precondition | Next / effect |
|---|---|---|
| START, GRANT_CONSENT | current session; role/scope notice acknowledged | consent entry; enter DRAFT only deliberate choice |
| SET_DRAFT_FIELDS | DRAFT/CLARIFYING and allowed typed fields | merge explicit candidate with per-field source; validate completeness, no save |
| PREPARE_FIRST_REVISION | complete valid terms, role worker | REVISION_PENDING; revisionNo=1, parent null; changedFields all sorted; hash effect |
| REVISION_HASHED | same active effect, exact pending body, 64hex digest validated by trusted effect | install immutable revision, READBACK; new material edit goes REVIEWING only if shared review entered; before shared review return to READBACK and require fresh worker personal confirmation |
| READBACK_PRESENTED | current revision and role, explicit TEXT acknowledge (P02) | assign fresh readbackId/mode; enable PERSONAL_CONFIRM or CHECK |
| PERSONAL_CONFIRM | WORKER, distinct active turn, delivered exact revision | record PersonalReview, PERSONAL_READY |
| WORKER_SHARE / HIRER_OPT_IN | worker authorizes exact terms first; explicit handover; hirer voluntary opt-in | REVIEWING with appropriate current role; no automatic acceptance |
| CHECK_ANSWER | current CHECK turn, current readback | MATCH enables fresh DECISION turn; mismatch/unknown REPAIRING; not assent |
| DECIDE | current expected DECISION, unconditional explicit decision, ACCEPT requires MATCH and same-session shared consent | one role → ONE_ACCEPTED; other → BOTH_ACCEPTED; DECLINE exits shared review |
| PREVIEW_PATCH | current valid candidate, READBACK or shared pre-save stable stage | PATCH_PREVIEW, save prior stable stage, invalidate active unfinished review |
| CANCEL_PATCH | current preview | return saved stage; prior valid terminal decisions intact; new unfinished-role review required |
| CONFIRM_PATCH | PATCH_REVIEW turn, exact diff still valid | identical material → no revision/no approval gain; material → REVISION_PENDING; on hash success append n+1, invalidate both current approvals/checks, retain historical decisions |
| FORK_PERSONAL | worker explicitly chooses after shared refusal/withdrawal | new record ID, revision1 parent null; worker chooses own terms, strips all shared decisions/consent/history, fresh readback and save |
| REQUEST_SAVE | PERSONAL_READY or BOTH_ACCEPTED, current worker SAVE consent, no withdrawal | prepare validated RecordCandidate, freeze same command for retry, SAVING |
| SAVE_OK | current save token, returned valid exact aggregate, transaction complete | terminal saved stage; record list updated |
| SAVE_ERROR | current token | return eligible unsaved stage; retry exact candidate or discard; no saved badge |
| STOP/DISCARD/RESET | any active stage | invalidate generation; no new write; discard unsaved; reset semantics below |

Generate fresh turn ID per semantic interaction. Controller constructs immutable `TurnContext` with all frozen fields including source, expectedField/checkKey; compare all fields; consume final input once. ReviewContext exact fields in Appendix A. Personal and CHECK answers are never DECISION. Two roles must independently go through readback, RATE_UNIT check and explicit acceptance. Use mandatory RATE_UNIT as deterministic first shared check; optionally ADVANCE_STATUS / DUE_DATE when asked, not required extra UI. `check` evaluates typed amount equal and `unit:'DAY'`; missing unit UNKNOWN, TOTAL mismatch. Readback TEXT presentation requires user click “I have reviewed these terms” distinct from accept. P02 uses explicit structured answer controls (source MANUAL), sample answer buttons SAMPLE. Role handover clear active input, switch role after user gesture, invalidate generation, preserve approved decisions on unchanged revision. Decline action allowed even without completed check, before opt-in exit without creating Decision. No same-role second decision per revision. Cancel patch cannot mint assent. Hash failure leaves unchanged revision/preview; UI retry or cancel. Historical checks/decisions immutable; derived accepted role count only tail digest. Stage alone never authorizes save.

Hash pipeline: `canonical(value):string`, `sha256Hex(text,cryptoPort):Promise<Result<Digest>>`, `buildRevisionBody(input):Result<RevisionBody>` and `prepareRevision(body,hash):Promise<Result<Revision>>`. Use TextEncoder + subtle.digest; no await inside pure reducer. Hash body excluding digest; include parent digest, timestamps, sources. Check `EffectToken` all fields plus pending body identity and generation before dispatch. Revision preparation may complete after cancel/role change: drop. No-op canonical material equality before minting next ID/hash; source-only change is no-op. Implement full canonical subset in P02 (P04 verifier later). Runtime deep copies at state/persistence boundary to prevent UI mutation. Never manufacture saved status if Web Crypto unavailable.

## 5. Local API and persistence implementation

Export `createRecordRepository(deps):RecordRepository` with `open():Promise<Result<void>>`, `readControl():Promise<Result<{key:'control';epoch:UUID;schemaVersion:1}>>`, `save(candidate,expectedStorageVersion,epoch,commandId):Promise<Result<RecordAggregate>>`, `get(recordId)`, `list()`, `delete(recordId,expectedVersion,epoch)`, `reset(epoch)` and `close()` typed Result returns. Use no HTTP endpoint. The schema table and original API are normative in Appendix A. Migration 0→1 only: create `meta`, `records`, `settings` stores with keyPaths; two record indexes; initialize control in upgrade using injected UUID; if existing unexpected schema, fail visible; do not delete DB automatically. `onblocked` show close other tabs; `onversionchange` close and request reload. Read invalid record fails integrity, list may show safe generic invalid count, no invented repairs. Use actual browser storage, no localStorage as a misleading backup.

Save algorithm (ordered): validate candidate, revalidate chain/references/current role decisions/consents and bounds, compute revision hashes/commandDigest outside tx; create readwrite transaction spanning meta/records; read epoch and current record; epoch mismatch RESET_OCCURRED; exact lastCommandId+digest returns existing on transaction completion; same ID different digest CONFLICT; creation expectedVersion=null requires fresh current-session ID, no existing row; P0 updates forbidden (except idempotent retry); count ≤100 (block if 100 and new); put immutable aggregate with storageVersion=1, lastCommandId, lastCommandDigest, updatedAt device UTC; resolve only oncomplete; onabort/error mapped error, no success. Do not await crypto/timers inside IDB transaction. Command digest includes operation, expected version, epoch, recordId, exact candidate. On uncertain result retry same immutable object, same command and epoch, never new time/body/ID; after session exit cannot retry. Use per-transaction request chaining. Validate max 256 KiB UTF-8 serialized. Reset transaction clears records/settings and rotates epoch; new session only after success, no stale response. Delete individual record only expected version/epoch; no reuse of deleted IDs; invalidate preview. `list()` sorted updatedAt descending, stable tie recordId. No storage backup or security claim.

Example service response (abbreviated IDs in prose only): save valid shared candidate with epoch E1, command C1 → `{ok:true,value:{...candidate,storageVersion:1,updatedAt:...,lastCommandId:C1,lastCommandDigest:...}}`; same C1/body/E1 → same saved value; old epoch E0 → `{ok:false,code:'RESET_OCCURRED',messageKey:'storage.resetOccurred',retryable:false}`. Invalid daily rate returns INVALID_INPUT with dailyRatePaise. No actual payment network. Persisted `ledgerEvents:[]`, `eventReviews:[]` always; no feature flag enabling reserved code.

## 6. Controller and UI binding

Implement `createSessionController(deps)` with `snapshot`, `subscribe`, `start(locale,path?)`, `grantConsent(scope)`, `submitManual(field/value or typed answer)`, `runSample(fixtureId)`, `confirmReadback`, `openSharedReview`, `handover`, `submitDecision`, `previewPatch`, `cancelPatch`, `confirmPatch`, `save`, `discard`, `reset`, `dispose` returning Result or async Result as appropriate. `beginTurn(expected,source)` private to controller (actual P01 TurnContext); never UI-supplied role or revision. `submitDecision` derives current role and turn; typed UI action MANUAL; cannot call while CHECK/PATCH_REVIEW. `runSample` maps fixture to explicit source not preaccepted state; goes through identical candidate/validation pipeline. `sampleSeed` is a deterministic scenario template, not a stored real agreement: create new IDs via controller, persist only after explicit save, then reload must retain. No demo data auto-reseed after reset. Default home example can remain static. Do not add a second route with separate state or fake API.

Use a single subscription lifecycle and event handlers; pure components render immutable snapshots and derived controls; effect cleanup no automatic input. Record screen shows path, current terms, revision history and source summary; Phase 04 adds export. Accessibility keyboard, labels, 44px primary targets, focus next required field, role headings and concise errors, no color-only status. Synthetic-only banner always; personal is “personal record on this device”, not “private vault”. Readback must show rate unit, total and proposed advance (not paid); prompt delivery TEXT. On storage error show unsaved and discard/retry; no fake check code. Keep P01 preflight route separate with no competing speech operation.

## 7. Ordered implementation tasks

1. Read handoff, run P01 gates and create branch. Commit type additions and shared validators first, write invalid fixture tests before reducer.
2. Implement canonical subset + revision bodies/diff/async hash effect. Assert deterministic golden hashes independently via Node crypto in tests. Commit pure reducers and selectors with tests.
3. Implement role review and personal path, consent and fresh fork; implement session controller with injected ports and race tests. Confirm exact stable transitions before UI.
4. Implement actual IndexedDB v1 creation and repository; real browser E2E save and reload before expanding UI. Test transaction abort and reset both orderings. No new deps.
5. Build minimal Home→Conversation/Review→Record screens, manually typed field controls/sample buttons, precise source labels. Complete canonical shared path and personal path. Keep preflight functional; no export placeholder pretending success.
6. Integrate two-person review, check, fix date via patch, show historical decision, reject stale approval. Execute verification, record actual gaps, PR and handoff. Do not start NLP/voice integration in this branch.

## 8. Minimum test matrix and objective oracles

| ID / frozen test | Case | Expected |
|---|---|---|
| P02-01 T-06 | valid fixture and invalid ranges/date/unit/unknown keys | exact canonical or typed error, no state write |
| P02-02 T-07 | Dec13→Dec12 | exactly one field diff; new parent digest; total unchanged |
| P02-03 T-07a | same normalized date or cancel patch after one/two accepts | no new version; same valid old decisions |
| P02-04 T-08 | amount 70000 but TOTAL or absent unit | mismatch/unknown, no accept; explicit DAY unlocks decision only |
| P02-05 T-11a | CHECK yes, old hash, stale role, repeated turn, absent consent | all forbidden paths rejected |
| P02-06 T-10 | role handover | new active role, no counterpart read before consent; no identity claim |
| P02-07 T-09 | personal save, discard | saved only after consent; discard leaves count unchanged |
| P02-08 T-09a | decline after revision2 | fresh record ID/revision1, fresh readback, zero shared metadata |
| P02-09 T-11 | material revision after one/two accept | current approvals reset both, old history retained |
| P02-10 T-12 | actual IDB save and reload | same version, valid chain, 1 record only |
| P02-11 T-12 | exact retry / command reuse different body | same result / conflict, no duplicates |
| P02-12 T-12a | reset-first and save-first interleavings | no surviving old record or stale success |
| P02-13 T-12a | quota/error/abort before oncomplete | unsaved, no fabricated record |
| P02-14 T-13 | canonical strings/NFC/array/key order | independent golden digest, invalid Unicode rejected |
| P02-15 T-15 | hostile alias string | safe text or reject; never HTML |
| P02-16 T-05 | role/locale/cancel while hash pending | late hash cannot install |
| P02-17 T-01 | keyless Docker, P01 preflight still reachable | home 200 and no runtime secrets |

Use deterministic UUID generator, fixed UTC clock, injected deferred hash/repo promises to control completion ordering. E2E use browser context with isolated DB, same-origin second page for races; avoid `sleep` assertions, wait for explicit state. No test skipped to make branch green. Record exact counts and coverage; target ≥80% branch domain modules by final release, critical guards all tested now. Manual actual P01 speech regression on built origin if available, not P02 completion proof of live agreements.

## 9. Phase exit and handoff

DoD: P02-01–17 pass or documented blocking issue; real persisted synthetic vertical slice from public-clone-compatible app; one current saved shared revision with two distinct role decisions; personal fork and no-save paths; correct date/rate arithmetic; exact IDB schema; no fake approval, no raw audio, no ledger; same P01 build and CI scripts. Record actual phase timing and remaining schedule. Handoff must list exported signatures, migration version, fixture IDs, sample versus manual state, commit SHA, test output, known issues, P03 owner and unmerged changes. `FR-04/06` only structured-input subset, not final NLP/speech passed; FR-11 export pending. Phase 03 must consume this reducer/ports, not rewrite domain.

### 10. Binding local controller and crypto ports for subsequent phases

Use `type HashPort = (canonicalText:string)=>Promise<Result<Digest>>` as exported interface in `src/export/canonical.ts`; `hash` wraps Web Crypto with injected test equivalent. Use `RecordRepository` from §5. Controller start obtains epoch and fresh IDs; UI never provides epoch or command ID. `snapshot()` returns read-only `SessionState` view plus capability booleans; `subscribe(listener:()=>void):()=>void`; each synchronous intent returns `Result<void>`; `start(locale:Locale):Promise<Result<void>>`, `save():Promise<Result<void>>`, `reset():Promise<Result<void>>`, `discard():Result<void>`, `dispose():void`. `grantConsent(scope:Consent['scope']):Result<void>` current role only. `runSample(fixtureId:string):Result<void>`; `submitManual(field:keyof Terms,value:unknown):Result<void>`; use separate `submitCheckAnswer(answer:AnswerCandidate):Result<void>` and `submitDecision(outcome:'ACCEPT'|'DECLINE'):Result<void>`. `confirmReadback():Result<void>` acknowledges current TEXT presentation only; `confirmPersonal():Result<void>` separate worker personal decision. `openSharedReview():Result<void>`, `handover(role:Role):Result<void>` permitted only when policy selects that role, never caller-selected arbitrary identity; `previewPatch(candidate:Candidate):Result<void>` internal typed validation, UI passes structured edit request not arbitrary source. `cancelPatch():Result<void>`, `confirmPatch():Result<void>`. `start` is worker, PERSONAL until optional shared opt-in; no default shared consent. All commands funnel reducer guards, controller creates current context. `save()` only after explicit current worker SAVE consent. `reset()` owns epoch rotation; repo input epoch is checked in transaction. P03 extends with `beginMic`, `finishMic`, `cancelVoice`, `submitText`, `playReadback`, `selectLocale` using existing ports and generation, not a second controller. P04 adds export preview operations. Exact persisted `Candidate`, `AnswerCandidate`, `ReviewContext` reproduced in Appendix A.


---

## Cross-phase delivery rules (normative)

### Source precedence, ownership and execution budget

The user has approved architecture freeze v1.1 and all general documents. The approved freeze (including normative v1.1 addenda in each source) overrides older draft prose. The phase binds implementation details but does not override product invariants. Read this entire file, its embedded appendix and prior handoff(s) before writing. The complete original seven-file baseline is also shipped in this ZIP. Copy those documents under `docs/architecture/` only after checking public-safety content; keep their bytes unchanged if possible and record any redactions. If previous implementation differs in path/name but behavior is correct, map existing exports in handoff and preserve compatibility rather than rewriting wholesale. If a conflict affects semantics, security or P0 requirements, stop and record a proposed ADR for lead approval. No code or tests are claimed to have run by this document.

Official supplied requirements: public GitHub, root `docker-compose.yml`, home without keys, about 300+ meaningful original lines, ≤3 minute YouTube public/unlisted demo, selectable-text PDF on problem/solution, users/reach, dependencies/failure/cost, launch/growth, optional working live URL, one submission. Dashboard cutoff Nov30 23:59 IST; verify authenticated rubric and date; public site older date means internal readiness Nov29 evening. Internal voice/benchmark gates not official score weights. Two-person team: SR owns systems/reliability, PV owns product/voice; agree shared interface changes before coding. Protect final 6–8 working hours, feature freeze by Nov29 noon or earlier. No parallel work on same controller/types without agreed branch owner. No extra backend, network SDK, cloud auth, hosted LLM, automatic deployment, government integration, payment gateway, real data, P1 interactive ledger or production-scale claim. P1 reopen only after P0 release candidate AND mandatory assets ready AND explicit lead approval. P0 does not depend on real speech provider keys, but actual voice depends on browser/OS/internet; fallback is not proof of speech. All synthetic data fictional, persisted only by explicit save.

### Prerequisite and build hygiene

Use actual P01 pinned Node/npm/lockfile and Docker image digests, not guessed latest versions. Before edits, check `git status --short`, branch, prior commit SHA/handoff, `node --version`, `npm --version`, `docker compose version`, actual scripts; `npm ci` must preserve lockfile. If pins, compatible toolchain, prerequisite feature or gate missing, log blocker and do not silently install unapproved versions. If no remote or credentials, complete local work and report publish/review pending, never fabricate PR or CI. Follow source repo structure. No env needed; optional public VITE_BUILD_VERSION only. No other VITE secrets. Existing CI uses Playwright Chromium deterministic adapters; actual Chrome microphone tests manual. Do not add fake tests or suppress failures. Source/labels must distinguish LIVE_ASR, TEXT, SAMPLE, MANUAL, aggregate MIXED, separate readback TTS/TEXT. Test failure and cancellation, not only happy path. If a new dependency is genuinely needed, document why existing stack insufficient, exact compatible version, licence and audit, request approval, update lock with npm and verify. No dependency drift during release.

### Verification commands (run actual results and preserve logs)

```bash
node --version
npm --version
git status --short
npm ci
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run test:coverage
npm run build
npx playwright install chromium
npm run test:e2e
docker compose config --quiet
docker compose up --build -d
for i in $(seq 1 30); do
  if curl -fsS http://localhost:8080/healthz >/dev/null; then break; fi
  sleep 2
done
curl -fsS http://localhost:8080/healthz
curl -fsS http://localhost:8080/ >/tmp/zubaan-smoke.html
E2E_BASE_URL=http://localhost:8080 npm run test:e2e
# Actual host Chrome manual checks before teardown, if required for phase.
docker compose down
```

Use `set -e` for script execution; assert final health bytes `ok\n`, required status codes and visible home, not status only. CI cannot prove real voice. Run `npm audit --omit=dev` and `npm audit` when dependencies change or at trust/release gate; inspect actual advisory/applicability; no force upgrades or ignoring blockers. `npm run eval:synthetic` from P05 onward only. If tests cannot run due to missing Docker/browser/network, mark NOT_RUN with reason, owner and next verification action; never PASS. Windows equivalent PowerShell/WSL supported (curl.exe if alias conflict). Never delete user data or use global Docker prune; no `down -v`. Record command, exit code, timestamp, environment, commit, actual observed output, pass/fail/not-run and residual limits. Keep reports free of raw live transcripts/audio, secrets or private account identifiers.

### Git collaboration and PR gate

Start only after predecessor merge/signoff. `git fetch origin` and `git switch main && git pull --ff-only` if authorized remote exists; otherwise verify approved local main SHA. Clean tree or separate worktree, no unrelated changes. Create branch named below, stage explicit paths, inspect staged diff, make meaningful Conventional Commits after focused checks. Suggested commit list is ordering guidance, not an artificial commit-count target; no empty commits. Push only after owner approval, no force-push or direct main merge. Open PR against main using actual remote if authorized. PR title `feat(scope): ...` or appropriate type, body: objective, source docs and phase, predecessor SHA, FR/NFR/T trace, file list and design choices, screenshots synthetic only, tests with actual results, voice-source labels, security/privacy, migration impact, limitations, rollback, remaining time and handoff link. Reviewer (other team member) checks contracts, security, stale effects, source labels, actual startup and test evidence, approves explicitly; CI must be green or documented non-run blocker, no fake approval. Squash merge once approved, record actual merged SHA; retain meaningful branch commits in PR history. Delete branch only after merge verified. If branch not merged, mark handoff provisional. No auto submission.

### Rollback and handoff

Before merge revert specific failing commit or fix in branch, never reset unrelated work or force push; after merge create `revert/phase-NN-<reason>` from current main and `git revert <actual-squash-sha>` via reviewed PR, rebuild and retest. On DB/schema change don't assume downgrade: preserve retained exported synthetic data where safe, review version compatibility, no silent deletion. P02 introduces schema v1; later phases keep it. Restore prior verified static build only; no guaranteed device data restore. If provider outage, honest degraded mode with no release gate bypass. Document impact, cause, owner, evidence and follow-up. Handoff `docs/implementation/PHASE_NN_HANDOFF.md` must include baseline and merged SHA, dependency pins/lock hash, phase scope and status, actual exported API/file paths, schema migration status, test IDs/results/commands and evidence, actual live checks if applicable, known blockers, security caveats, rollback command/known-good SHA, remaining time, next-phase prerequisites, reviewer and merge status. No fabricated links or counts. At phase end stop; do not automatically execute next phase. User may hand next file to Claude Code only after review.

## Phase-specific Git commits and merge evidence

Branch `feat/phase-02-core-domain-vertical-slice` from reviewed predecessor main. Suggested ordered commits:

- `feat(domain): define strict work terms and validation`
- `feat(domain): add immutable revisions and guarded role decisions`
- `feat(storage): persist synthetic records with epoch and CAS checks`
- `feat(ui): connect deterministic personal and shared workflows`
- `test(domain): cover revision, refusal and persistence invariants`
- `docs(handoff): record phase 02 verification and contracts`

Review scope trace T-06/07/07a/08/09/09a/10/11/11a/12/12a, partial T-13/15. Require the phase-specific minimum test matrix, predecessor regressions and actual verification output. Do not merge an unresolved critical blocker. Record the squash commit and update `docs/implementation/PHASE_02_HANDOFF.md`; no automatic next phase.


---

## Appendix A — Frozen domain, schemas, APIs and trust guards

The following is reproduced from the approved v1.1 source (or explicitly named Phase 01 contract) for independent execution. Original section numbering is retained; apply the normative freeze clarifications where older prose differs. It is not a request to implement excluded or future modules.

## 5. Data types and domain validation

TypeScript contract notation (design, not executable files). All persisted types must have runtime validators; TypeScript alone does not validate JSON. No arbitrary patch or HTML rendering. Reject unknown keys on imported/constructed domain objects. No import UI in P0; verification can inspect exported JSON without saving it. IDs generated via `crypto.randomUUID()` on supported context, no ID inferred from names. UUID lowercase canonical. UTC timestamp `YYYY-MM-DDTHH:mm:ss.sssZ` from injected clock; date `YYYY-MM-DD` valid Gregorian calendar, no UTC day conversion. Dates in Asia/Kolkata, `referenceDate` stored per session. All persisted objects `schemaVersion:1` at aggregate root; no `undefined` in canonical objects. Use explicit null when optional by schema. Strings NFC normalized, trim, no controls other than allowed whitespace, 1–80 chars alias, 1–120 chars work label; no identity identifiers, no raw transcript. `currency` INR, `rateUnit` DAY. Proposed bounds (engineering safety caps, not wage laws): plannedDays integer 1–30, dailyRatePaise 1–1,000,000 (₹0.01–₹10,000), proposedAdvancePaise 0–planned total, payment amount 1–30,000,000 paise; dates in demo/support horizon referenceDate to +365 days for proposal, deadline ≥ last scheduled day. Explicitly explain unsupported terms; never change or enforce laws. Scheduled days contiguous startDate through start+days−1 for MVP example; gaps, multiple jobs or past-start agreements outside P0. If offered terms outside bounds, explain limitation, allow discard; no silent clamping. `Number.isSafeInteger` for all currency and derived values. `plannedTotalPaise` derived not saved in terms. Device times not trusted.

```ts
type UUID = string; type DateISO = string; type Instant = string; type Digest = string; // 64 lowercase hex
type Role = 'WORKER'|'HIRER'; type Locale = 'hi-IN'|'en-IN';
type Source = 'LIVE_ASR'|'TEXT'|'SAMPLE'|'MANUAL';
type Path = 'PERSONAL'|'SHARED';
type Terms = { workerAlias:string; hirerAlias:string; workLabel:string;
  startDate:DateISO; plannedDays:number; dailyRatePaise:number; rateUnit:'DAY';
  proposedAdvancePaise:number; paymentDueDate:DateISO; currency:'INR' };
type RevisionBody = { schemaVersion:1; recordId:UUID; revisionId:UUID; revisionNo:number;
  parentRevisionId:UUID|null; parentDigest:Digest|null; terms:Terms;
  changedFields:(keyof Terms)[]; fieldSources:Record<keyof Terms,Source>;
  proposedBy:Role; source:Source; createdAt:Instant };
type Revision = RevisionBody & {digest:Digest};
type Decision = {decisionId:UUID; revisionId:UUID; revisionDigest:Digest; role:Role;
  turnId:UUID; sessionId:UUID; outcome:'ACCEPT'|'DECLINE'; check:'MATCH'|'MISMATCH'|'UNKNOWN'|'SKIPPED';
  checkKey:'RATE_UNIT'|'ADVANCE_STATUS'|'DUE_DATE'|null; source:Source; locale:Locale;
  readbackId:UUID|null; readbackMode:'TTS'|'TEXT'|null; checkSource:Source|null;
  sharedConsentId:UUID; createdAt:Instant};
type PersonalReview = {reviewId:UUID; revisionId:UUID; revisionDigest:Digest;
  role:'WORKER'; turnId:UUID; sessionId:UUID; readbackId:UUID; readbackMode:'TTS'|'TEXT';
  source:Source; locale:Locale; createdAt:Instant};
type Consent = {consentId:UUID; sessionId:UUID; role:Role; scope:'MIC'|'SHARED_REVIEW'|'SAVE'|'EXPORT';
  noticeVersion:'v1'; acceptedAt:Instant; source:Source};
type WorkEvent = {eventId:UUID; revisionId:UUID; kind:'WORK'; workDates:DateISO[];
  reportedBy:Role; source:Source; createdAt:Instant};
type PaymentEvent = {eventId:UUID; revisionId:UUID; kind:'ADVANCE'|'PAYMENT'; amountPaise:number;
  paymentDate:DateISO; direction:'HIRER_TO_WORKER'; reportedBy:Role; source:Source;
  distinctFromEventId:UUID|null; createdAt:Instant};
type EventReview = {reviewId:UUID; eventId:UUID; eventDigest:Digest; role:Role;
  turnId:UUID; outcome:'ACK'|'DISPUTE'; reasonCode:'NOT_RECEIVED'|'WRONG_AMOUNT'|'WRONG_DATE'|'OTHER'|null;
  counterAmountPaise:number|null; source:Source; createdAt:Instant};
type LedgerEvent = (WorkEvent|PaymentEvent) & {digest:Digest};
type Closure = {ledgerDigest:Digest; role:Role; turnId:UUID; createdAt:Instant}; // F only
```

Partial draft uses `Partial<Terms>` (unknown omitted) in memory only. Required fields include proposed advance explicitly 0 if none; no inferred defaults except currency/unit once supported unit is explicitly heard/confirmed. Distinguish actual advance candidate from proposed advance; actual does not alter terms. `changedFields` sorted lexicographically, v1 all keys; revision n≥2 diff exact fields, no empty change. `fieldSources` records the actual input channel for each canonical field (including the rateUnit; currency follows the explicitly confirmed INR rate); copy unchanged fields' source tags when making a revision. `source` on a revision identifies the input that supplied/confirmed that revision's creation or patch, never replaces field-level origin. Source per decision identifies the assent input. `checkSource` identifies the comprehension answer input separately, `readbackMode` identifies the delivered prompt (TTS or TEXT), and neither proves comprehension. Aggregate display `sourceSummary` is derived from fieldSources, revision input, personal/shared decision, non-null check and optional event/review input sources; procedural consent/save/export clicks are not counted as semantic input. If multiple sources label `MIXED`, if all sample inputs `SAMPLE`; readback mode displayed separately. A sample-derived field remains SAMPLE until explicitly replaced from a new source; manual or voice confirmation alone does not turn a sample proposal into a live proposal. The source summary is derived, not another persisted field. Consent metadata stored only relevant to explicit saved record; no device fingerprint. No full claims text in P0; P1 reason code/amount optional with bounded synthetic text not needed. Domain-level role is self-declared, not an authenticated identity. `DECLINE` never counts as ACCEPT. A decline during opted-in review may have null readbackId/readbackMode/checkSource and SKIPPED check; before shared opt-in it is a path exit, not a Decision. `check=MATCH` and non-null readbackId/readbackMode/checkSource required for each accepted role in P0; user may skip or fail and still save personal account (label no mutual). The role can decline after successful teach-back; teach-back does not itself accept anything.

### 5.1 Durable schema — IndexedDB database `zubaan-demo` v1

Choose aggregate persistence to reduce implementation time: one complete record written atomically, no orphan foreign keys or cross-store history inconsistency. Normalized logical entities nested in single record rather than SQL tables; no actual relational DB. Use object stores below; JSON schema via runtime validators, exact types above. IndexedDB indexes only outer scalar fields; aggregate bounded ≤20 revisions, ≤40 role decisions per revision, ≤100 ledger events, ≤200 event reviews, ≤20 personal reviews, max 256 KiB serialized, ≤100 records; on limit offer export/delete/discard, no silent truncate. For P0 ledger arrays always empty. Whole aggregate stored per record under keyPath `recordId`.

| Store | Key / indexes | Value schema / constraints |
|---|---|---|
| `meta` | keyPath `key`, unique | `{key:'control', epoch:UUID, schemaVersion:1}`; generated on first open; reset rotates epoch in transaction; not user data |
| `records` | keyPath `recordId`; index `updatedAt`, nonunique; `path`, nonunique | `RecordAggregate` below; UUID unique; validate references and history before write; no raw audio |
| `settings` | keyPath `key`, unique | `{key:'preferences',locale:Locale}`; optional non-sensitive setting; consent never restored automatically; delete on reset |

```ts
type RecordAggregate = {
 schemaVersion:1; recordId:UUID; storageVersion:number; path:Path; synthetic:true;
 referenceDate:DateISO; clockMode:'FIXED_DEMO'|'DEVICE';
 createdAt:Instant; updatedAt:Instant; currentRevisionId:UUID;
 revisions:Revision[]; decisions:Decision[]; consents:Consent[];
 personalConfirmedRevisionId:UUID|null; personalReviews:PersonalReview[]; sharedReviewedRevisionId:UUID|null;
 ledgerEvents:LedgerEvent[]; eventReviews:EventReview[];
 lastCommandId:UUID; lastCommandDigest:Digest; // storage command idempotency for immediate retry
};
type RecordCandidate = Omit<RecordAggregate,'storageVersion'|'updatedAt'|'lastCommandId'|'lastCommandDigest'>;
```

Constraints: revisions start at 1, contiguous parent chain; `currentRevisionId` equals tail; record IDs match all revisions; digests recomputable; decisions reference existing revisions and same digest, globally unique turn/decision IDs per aggregate, roles valid; acceptance may be historical but only latest revision counts. At most one terminal decision per role per revision. Decline exits the shared session; to attempt shared review again start a new record/session, never manufacture a no-op revision. No overwriting. Shared saved record requires two valid current accepts, shared opt-ins and explicit SAVE consent from worker; no decline for that revision. Decision.sharedConsentId references matching role SHARED_REVIEW consent; controller requires current-session consent. If personal review occurs again after changed terms, create new PersonalReview rather than overwrite prior approval. Each personal review references its exact revision/digest, explicit worker readback and unique turn; bound to current revision when recorded. Personal saved record requires personalConfirmedRevisionId=current and corresponding PersonalReview; no current shared assent claim even if old revisions had decisions. If shared review was ever entered and personal saving is selected, always fork a fresh record ID and revision 1 with parent null, only explicitly reconfirmed worker terms and original field provenance. Discard shared history, decisions, consents and drafts from that fork; do not copy counterpart-only metadata. Read back forked digest and record a fresh worker PersonalReview and SAVE consent. Never silently convert a counter-offer into personal fact. Only saved records visible on list. P0 saved records read-only, no post-save edit; start separate new record if needed. P1 only appends ledger to shared record; no alteration of accepted terms. History deletion via reset/record delete (not a WORM vault). P1 events refer to current shared reviewed revision only, unique event IDs, max 100; review unique per role/event/turn, cannot override DISPUTE in R2. Each event has at most one current review per role; dispute terminal in P1, resolution/reversal F only. Distinctness check for identical date/kind/amount prevents ambiguous duplicates; same-day separate events explicitly distinguished. No implicit acceptance from reporting. Closure not stored in v1; future migration required.

```mermaid
erDiagram
  RECORD ||--|{ REVISION : contains
  REVISION ||--o{ DECISION : reviewed_by
  REVISION ||--o{ PERSONAL_REVIEW : worker_readback
  RECORD ||--o{ CONSENT : authorizes_actions
  REVISION ||--o{ LEDGER_EVENT : anchors
  LEDGER_EVENT ||--o{ EVENT_REVIEW : receives
  RECORD {
    string recordId PK
    int storageVersion
    string path
    string currentRevisionId FK
    boolean synthetic
  }
  REVISION {
    string revisionId PK
    string recordId FK
    int revisionNo
    string parentRevisionId FK
    string digest
    int dailyRatePaise
    int plannedDays
    int proposedAdvancePaise
    string startDate
    string paymentDueDate
  }
  DECISION {
    string decisionId PK
    string revisionId FK
    string revisionDigest
    string role
    string turnId UK
    string outcome
  }
  PERSONAL_REVIEW {
    string reviewId PK
    string revisionId FK
    string revisionDigest
    string turnId UK
    string source
  }
  CONSENT {
    string consentId PK
    string role
    string scope
    string noticeVersion
  }
  LEDGER_EVENT {
    string eventId PK
    string revisionId FK
    string kind
    string digest
  }
  EVENT_REVIEW {
    string reviewId PK
    string eventId FK
    string role
    string outcome
    string turnId UK
  }
```

This ER diagram is logical; physical schema is nested document in IndexedDB object store, not a requirement to implement SQL. P1 arrays absent only logically disabled, physically empty arrays required for v1. Future remote model: transactional PostgreSQL with separate `accounts`, `participants`, `records`, `revisions`, `role_decisions`, `events`, `event_reviews`, `consents`, `share_grants` and `audit`; foreign keys and UNIQUE(record, revisionNo), UNIQUE(revision, role), UNIQUE(event, role), optimistic version updates; design and migration not authorised in R2. Future consent revocation/withdrawal design must preserve safety, not promise indefinite append-only PII.

### 5.2 Atomic operations and concurrency

`openDB()` upgrade creates stores/indexes in `onupgradeneeded`, abort on failure. No silent drop on schema mismatch; show recovery/reset choice. On `versionchange` close connection and ask reload. `readControl()` at session start captures epoch; `saveRecord(candidate:RecordCandidate, expectedStorageVersion|null, epoch, commandId)` computes and validates canonical digests **before** opening readwrite tx (Web Crypto promise may make IDB tx inactive); inside tx read meta and target record; compare epoch and storageVersion; check record cap; For an immediate retry, compare command ID and `lastCommandDigest` before the ordinary version check, after checking epoch. Command digest is computed before the transaction over canonical `{operation:'SAVE',recordId,expectedStorageVersion,epoch,body}`; body is the candidate aggregate excluding repository-owned `storageVersion`, `updatedAt`, `lastCommandId` and `lastCommandDigest`. Same command ID and digest returns existing record; same command ID with a different digest is CONFLICT. A replay older than the last command fails ordinary CAS. Validate expected version (null means no existing record); write aggregate with `storageVersion=(old??0)+1`, lastCommandId, lastCommandDigest, updatedAt in same tx. No `await` unrelated network/crypto inside live transaction; use IDB request chaining. Resolve success only `oncomplete`, abort/rollback otherwise. Multiple tabs do not share active dialogue session; saved record CAS protects conflicts; on stale version reload record, never replay stale approval automatically. `BroadcastChannel` optional for notice; not a security mechanism. Reset in same transaction clears records/settings, rotates control epoch, stops active mic/speech and cancels pending UI turns; stale tab writes fail epoch comparison. New tab/session must deliberately start after reset; no automatic restore of drafts. Delete one record CAS on version/epoch; old saved aggregate cannot resurrect via expected existing version; no save of deleted ID with null precondition except new random ID. If storage disabled/quota error, show unsaved status, safe discard or explicit print preview; no fabricated saved badge.

## 6. API / interface contracts

### 6.1 HTTP surface actually shipped

| Method/path | Contract | Expected status |
|---|---|---|
| GET `/` | HTML bootstrap, no secrets, home and help; cache revalidate | 200 |
| GET `/assets/*` | build fingerprinted static CSS/JS; immutable cache | 200 or 404 |
| GET `/healthz` | static text `ok\n`; no model or DB probes | 200 |
| Others | no mutation/API endpoints, `/api/*` returns 404, unknown methods blocked | 404/405 |

No JWT, CORS API, database passwords or actual auth service. `/healthz` measures static availability only. Separate voice capability indicator probes browser availability, permission, locale voices and runtime errors. F-02 remote HTTP API contract sketch (NOT to implement): authenticated `/v1/records`, `/v1/records/{id}/revisions`, `/v1/records/{id}/decisions`, `/v1/events/{id}/reviews`; server verifies membership, scoped capability, expected revision/ETag and idempotency token; return 409 stale, 403 unauthorized, 422 invalid, no voice identity inference. Full OpenAPI required only with approved future architecture, not a fake current API.

### 6.2 Local service interface and error envelope

```ts
type ErrCode = 'INVALID_INPUT'|'UNSUPPORTED_TERMS'|'MISSING_FIELD'|'AMBIGUOUS'|
 'NO_CONSENT'|'WRONG_ROLE'|'STALE_TURN'|'STALE_REVISION'|'INVALID_STATE'|
 'NEEDS_READBACK'|'NEEDS_CHECK'|'CONFLICT'|'DUPLICATE'|'RESET_OCCURRED'|
 'STORAGE_UNAVAILABLE'|'LIMIT_EXCEEDED'|'INTEGRITY_FAILED'|'UNSUPPORTED'|
 'PERMISSION_DENIED'|'NETWORK'|'NO_SPEECH'|'TIMEOUT'|'TTS_UNAVAILABLE'|'ABORTED';
type Result<T> = {ok:true; value:T}|{ok:false; code:ErrCode; messageKey:string;
  retryable:boolean; field?:keyof Terms};
type TurnContext = {sessionId:UUID; generation:number; turnId:UUID; role:Role; locale:Locale;
  revisionId:UUID|null; revisionDigest:Digest|null; expected:Expected; source:Source;
  expectedField:keyof Terms|null; checkKey:'RATE_UNIT'|'ADVANCE_STATUS'|'DUE_DATE'|null;
  eventId:UUID|null; eventDigest:Digest|null; referenceDate:DateISO};
type Expected = 'PROPOSAL'|'SLOT'|'PATCH_REVIEW'|'PERSONAL_CONFIRM'|'CHECK'|'DECISION'|'EVENT'|'EVENT_REVIEW'; // READBACK is a delivery effect, not input
type InputEvent = {context:TurnContext; text:string; confidence:number|null; isFinal:boolean};
type Intent = 'PROPOSE'|'FILL_SLOT'|'CORRECT'|'COUNTER_OFFER'|'CONFIRM'|'DECLINE'|
 'CHECK_ANSWER'|'QUERY'|'REPEAT'|'HELP'|'STOP'|'REPORT_WORK'|'REPORT_PAYMENT'|
 'ACK_EVENT'|'DISPUTE_EVENT'|'UNKNOWN';
type AnswerCandidate = {amountPaise?:number; unit?:'DAY'|'TOTAL'; date?:DateISO;
 advanceStatus?:'PROPOSED'|'RECEIVED'};
type EventCandidate = {kind:'WORK';workDates:DateISO[]}|
 {kind:'ADVANCE'|'PAYMENT';amountPaise:number;paymentDate:DateISO;direction:'HIRER_TO_WORKER'}|
 {kind:'DISPUTE';reasonCode:'NOT_RECEIVED'|'WRONG_AMOUNT'|'WRONG_DATE'|'OTHER';counterAmountPaise:number|null};
type Candidate = {intent:Intent; patch:Partial<Terms>; fieldSources:Partial<Record<keyof Terms,Source>>; missing:(keyof Terms)[];
  ambiguous:(keyof Terms)[]; status:'READY'|'CLARIFY'|'UNSUPPORTED'; source:Source;
  reason:string|null; answer?:AnswerCandidate; event?:EventCandidate}; // ephemeral candidate, never a write
```

Expected state and role never read from transcript text; provided by controller. Limit one turn input to 500 Unicode chars after final transcript; raw input discarded after parsing, no logging. `confidence` 0–1 or null; invalid provider value becomes null. All service calls return typed result or catch unexpected failures at controller boundary (show generic retry). UI cannot set internal accepted state directly.

| API (local interface) | Inputs → result | Guards / side effects |
|---|---|---|
| `startSession(clock, locale, epoch)` | → session | In-memory only, worker active, synthetic notice |
| `grantConsent(session, role, scope, turnId)` | → consent | explicit current opt-in, no mic if absent |
| `beginTurn(session, expected)` | → TurnContext | fresh UUID; role, rev/digest, locale from state; one active turn |
| `asr.start(ctx,onEvent)` / `asr.stop()` / `abort()` | interim/final/error callbacks | capability + consent + no TTS; epoch fence; final once |
| `tts.speak(text,locale,token)` / `cancel()` | Promise result | stop ASR and await/reconcile end; bounded timeout |
| `extract(input, draft, context)` | → Candidate | pure; final only; no mutation; 03 rules |
| `validateTerms(partial, referenceDate)` | → Terms or errors | complete strict schema, absolute dates, unit/bounds |
| `previewPatch(state,candidate)` | → diff | explicit allowlist; preserve other fields |
| `commitRevision(state,patch,turnId,clock)` | → next state | confirmed patch, full validation, create digest outside store; invalidates approvals |
| `recordReadback(state,revisionId,readbackId,role,readbackMode)` | → next state | current revision, prompt presented, TTS success or explicit manual mode; no assent |
| `recordCheck(state,input,expectedQuestion)` | → next state | current turn, compare typed values/unit; mismatch→repair |
| `decide(state,role,revId,digest,turnId,outcome)` | → next state | explicit current review, consent, match and readback for ACCEPT; decline always allowed in active role review |
| `confirmPersonalReadback(state,role,revId,digest,turnId)` | → next state | worker only, explicit current readback response; record PersonalReview, not mutual assent |
| `savePersonal(state,consent)` / `saveShared(state,consent)` | → RecordCandidate | worker deliberate safe save; complete branch-specific invariants |
| `repo.save(candidate:RecordCandidate,expectedVersion,epoch,commandId)` | → saved aggregate | atomic CAS above, no actual save claim before commit |
| `repo.get/list/delete/reset` | → result | validate returned records; delete epoch and CAS; reset all |
| `makeExport(savedRecord)` / `verifyExport(json,expectedDigest?)` | → preview / verification | stable format; no persistence/import; external expected digest needed for retained-copy claim |
| `reportEvent` / `reviewEvent` / `projectLedger` | → aggregate candidate / projection | P1 only, exact current accepted terms and event digest; atomic save |

### 6.3 State machine and sequence (core)

Conversation state in memory; persistent status derived from aggregate/path, not a mutable UI flag. Separate orthogonal voice state IDLE/SPEAKING/LISTENING/PROCESSING/ERROR. State changes must obey both. Each live or manual input consumes a turn; next question requires new turn UUID. Two review decisions must be separate role turns; no background ASR accepted. `Repeat` cancels current turn and creates fresh turn without changing terms. `Stop` cancels all effects; offer discard/save eligible personal only. Do not restore active consent on reload.

```mermaid
stateDiagram-v2
  [*] --> Consent
  Consent --> Draft: voluntary input choice
  Draft --> Clarifying: missing / ambiguous
  Clarifying --> Draft: answer
  Draft --> Readback: complete valid terms
  Readback --> Draft: correction confirmed
  Readback --> PersonalReady: worker confirms own account
  PersonalReady --> PersonalSaved: explicit save succeeds
  PersonalReady --> Reviewing: worker opts in / hirer opts in before own turn
  Reviewing --> Repairing: check mismatch
  Repairing --> Reviewing: repeat readback and check
  Reviewing --> PatchPreview: counter-offer
  PatchPreview --> Reviewing: confirm new revision / invalidate
  PatchPreview --> Reviewing: cancel before first accept
  PatchPreview --> OneAccepted: cancel after first accept
  PatchPreview --> BothAccepted: cancel after both accept
  Reviewing --> OneAccepted: first current role accept
  OneAccepted --> PatchPreview: amendment
  OneAccepted --> BothAccepted: second current role accept
  BothAccepted --> SharedSaved: explicit save succeeds
  BothAccepted --> PatchPreview: before save, change
  Reviewing --> Readback: decline / fork worker account
  OneAccepted --> Readback: decline / fork worker account
  Repairing --> Readback: unresolved / fork worker account
  Consent --> Discarded: exit
  Draft --> Discarded: exit
  PersonalReady --> Discarded: discard
  Reviewing --> Discarded: discard
  BothAccepted --> Discarded: discard
  SharedSaved --> [*]
  PersonalSaved --> [*]
  Discarded --> [*]
```

| Transition guard | Required behavior |
|---|---|
| DRAFT → READBACK | Complete valid draft; initial revision generated; no saved state |
| READBACK → PERSONAL_READY | Worker confirms displayed/spoken exact revision; no counterpart label |
| REVIEWING → REPAIRING | Missing/unknown/mismatch answer; cannot accept; short retry then alternate path |
| REVIEWING → PATCH_PREVIEW | Candidate diff explicit; cancel any active review turn |
| PATCH_PREVIEW → REVIEWING | Confirm material edit, new immutable revision; fresh readback/check/consents (shared scope consent stays unless withdrawn); prior decisions historical |
| REVIEWING → ONE_ACCEPTED | Correct role/readback/check, explicit unconditional accept, current revision/digest/turn |
| ONE_ACCEPTED → BOTH_ACCEPTED | Other role, same current revision/digest, separate review with readback/check; no decline |
| ANY review → personal/discard | Voluntary refusal; no auto-save; if returning personal account reconfirm own terms |
| BOTH_ACCEPTED → SHARED_SAVED | explicit save consent; revalidate all guards; repository transaction complete |
| Save failure | remain unsaved eligible state; show retry/export/discard; no false success |

```mermaid
sequenceDiagram
  actor W as Worker
  participant UI as UI / turn coordinator
  participant A as ASR/TTS adapter
  participant N as NLP candidate
  participant D as Domain engine
  actor H as Hirer
  participant DB as IndexedDB
  W->>UI: consent, tap mic and speak
  UI->>A: start(turnId, role, locale)
  A-->>UI: final transcript and confidence
  UI->>N: extract candidate
  N-->>UI: slots + ambiguity
  UI->>D: validate draft
  D-->>UI: candidate / clarification
  UI->>A: stop ASR, speak readback
  W->>UI: confirm own terms, opt in to shared review
  H->>UI: deliberate handover and opt in
  UI->>A: current terms and check
  H->>UI: material answer / counter-offer
  UI->>N: extract patch candidate
  UI->>D: confirmed patch, make revision 2
  D-->>UI: invalidate pending acceptance
  UI->>W: fresh readback, check and decision
  W->>D: accept revision 2 through UI
  UI->>H: separate readback, check and decision
  H->>D: accept revision 2 through UI
  W->>UI: explicit save
  UI->>DB: validated aggregate + CAS epoch
  DB-->>UI: transaction committed
  UI-->>W: self-declared role-confirmed record
```

## 7. Canonical serialization and evidence contract

`canonical(value)` recursive deterministic JSON subset: null, booleans, strings NFC, safe integers only, arrays in prescribed order, plain objects keys sorted by JS code-unit order (ASCII schema keys); JSON escaping via `JSON.stringify` on scalar strings; no undefined, NaN, Infinity, duplicate keys, arbitrary prototypes or unknown properties. No whitespace; UTF-8 via TextEncoder. This subset is compatible with JCS-style ordering for schema values but do not claim certified RFC implementation; golden vectors cross-check. Revision digest SHA-256 of `RevisionBody` excluding `digest`; output lower hex. Parent digest included, timestamps/device clock included. Never include localized UI string. Export body `{format:'zubaan-record',formatVersion:1,synthetic:true,exportedAt,record:aggregate}` with all relevant saved nested entities; compute `snapshotDigest=sha256(canonical(body))` and output `{...body,snapshotDigest}`. Do not hash digest into itself. Export can include storageVersion/lastCommandId/lastCommandDigest (synthetic metadata) but does not authorize mutation. Export print displays record ID, version, terms, history summary, label, source, device time and snapshot digest only if generated from same snapshot. JSON full digest verified by recomputation; short digest display first 12 hex only for convenience, not independent security. Verify recomputes chain and all decisions/reviews refs, export digest; report `selfConsistent` vs `matchesExpectedDigest` (nullable if no expected); refuse unknown schema or oversized file; no saving import. A self-consistent rewrite is not detected without trusted external copy. No digital signature, verified timestamp, identity proof or legal claim. Retain prior exported file for comparison; do not claim permanent immutability.

## 10. Normative freeze clarifications (v1.1)

These are implementation contracts, not source code. Apply together with 03 §10.

### 10.1 Session, read-back and approval boundary

- One controller owns one active session, role, `generation` counter and active turn. `generation` increments on cancel, role/locale change, edit preview, reset and disposal. The immutable effect token contains sessionId, generation, turnId, expected action, role, locale, revisionId/digest (or both null for unversioned proposal), event ID/digest if relevant. The controller compares **all** fields against its own current context, not against caller-provided metadata. UI events are untrusted requests. Never restore in-flight effects, role consent or approval on reload. React effects only subscribe/dispose; a user gesture initiates microphone/speech, never mount or StrictMode effect.
- Review data in memory: `ReviewContext` = `{sessionId, generation, role, revisionId, revisionDigest, locale, sharedConsentId, readbackId, readbackMode, checkKey, checkSource, checkResult, decisionTurnId}`. Delivery completion is from current TTS token or explicit TEXT presentation acknowledgement, not merely dispatch. A fresh `CHECK` turn follows delivery, a separate `DECISION` turn follows MATCH; question/answer is never assent. Record `sessionId` on Decision and PersonalReview; matching role/session SHARED_REVIEW consent must exist and not be withdrawn at commit. No identity proof. Explicit DECLINE/STOP always allowed as safe controller action, even if mic unavailable. Use `PERSONAL_CONFIRM` for explicit worker-only readback answer. `PATCH_REVIEW` accepts only patch preview, never a final role decision.
- Shared review opt-in states: worker opt-in first, then hirer handover and opt-in; no shared prompt/data shown to hirer before worker authorises sharing of the reviewed terms, and no hirer mic before own consent. Shared opt-in covers saving a mutually role-confirmed synthetic record locally; final worker SAVE consent still required. Withdrawal destroys active review and routes to discard or freshly confirmed personal fork; never preserve a shared saved claim on withdrawn session. No real confidential data in this prototype.
- Candidate fields may be partial. Complete `validateTerms` only at material readback/revision creation. Use `fieldSources:Partial<Record<keyof Terms,Source>>` in Candidate and draft metadata; each explicit field gets its input source, unchanged fields retain old tags, and fixed currency follows explicitly confirmed INR rate. Candidate is not a mutation. `commitRevision` is two-step: pure reducer validates proposed new body and enters `REVISION_PENDING`; effect computes digest and dispatches `REVISION_HASHED(token,body,digest)` only if still current; pure reducer validates prepared body/context, and then installs revision. No asynchronous crypto inside pure reducer. Cancel invalidates pending effect. Hash failure returns unchanged revision with error. First complete revision created before readback. No-op patch (equal canonical material terms) returns unchanged revision and no confirmation gain; changing source alone cannot create a material revision, and the old source remains.
- Patch preview records `returnState` and current revision; pending readback/check/decision turn invalidated while preview open. Cancel returns to prior stable state (zero/one/two accepted roles); accepted immutable decisions on unchanged revision remain valid, incomplete role must freshly review. Confirm material change resets current approvals/checks for **both**, creates exactly one new revision; historical decisions retained for shared history. One terminal role decision per revision; if both accepted and one withdraws before save, exit shared review instead of creating a second decision.
- Persist only after explicit save. `saveShared` must revalidate latest two ACCEPTs, exact revision digest, distinct roles/turns/decision IDs, MATCH/readback/check provenance and matching role/session consents, no decline, worker save consent in same session. `savePersonal` must revalidate worker review of tail digest; after any shared session always fork into new record/revision 1 and obtain fresh personal readback, explicit personal confirmation and SAVE consent. Persist no counterpart decisions or shared consent in personal fork. Both paths require synthetic=true. No raw utterances.

### 10.2 Persistence and verification limits

- `repo.save` takes prepared immutable candidate, CAS version/epoch and command ID; creation requires expectedVersion=null and **fresh** ID minted once for the current creation session. An existing saved record cannot be reopened for P0 edits or recreated after deletion. P0 saves one time; P1 update contract dormant. Immediately retry only exact same candidate/command ID after uncertain result, not a reconstructed body with a new timestamp. Check persisted digest/refs and transaction completion; reset rotates epoch before accepting new work. For in-flight save/reset ordering, reset and save share stores: if save commits first reset clears it, if reset commits first stale save fails. UI must not display old success after reset; await reset completion before new session. Atomic commit ≠ fsync/backups.
- Hashing strings: normalize to NFC before serialization; reject lone surrogates, invalid keys, noncanonical schema fields and duplicate JSON object keys in verification. Canonical JSON output generated by app only. To avoid adding a duplicate-key parser, accept only exact canonical JSON text (optional single terminal LF) in verification: parse, runtime-validate, reserialize canonical full envelope and require exact equality; duplicate keys, alternate ordering/whitespace or altered Unicode fail as unsupported encoding. Limit input by UTF-8 bytes ≤512 KiB before parse, schema bounds after parse. Verify does not import/persist. Golden vectors include non-ASCII, key order and negative cases. A fresh export has a fresh timestamp and digest; compare the same retained file or its exact independently retained digest, not two separately exported files. Print and JSON preview reuse one generated snapshot; if record/epoch changes invalidate preview. UNSAVED DRAFT print contains no verified saved record/digest claim.
- Use secure context feature checks for `crypto.randomUUID` and `crypto.subtle` as well as mic. If missing, still show welcome/help and sample explanation; do not produce a fake digest or saved confirmation; instruct localhost/HTTPS. No insecure crypto polyfill. Local TTS/ASR provider status is independent of static health.

### 10.3 P1 reservation

No runtime ledger flag activation, implementation or test obligation in frozen P0. Preserve schema types and empty arrays; no ledger route or interactive simulated payment. Reopen all-or-none only after signed P0 RC and submission artifacts with sufficient time. If approved later: enforce both event reviewers in separate role turns with event digest, terminal ACK/DISPUTE, event date ≤ event clock including WORK dates, forbid overlaps with *all* non-disputed work claims (disputed work blocks overlapping work pending human resolution, so reject overlap for all stored WORK events in P1). Distinct duplicate review must use explicit confirmation before write; actual payment direction is hirer→worker, sum acknowledged only, safe integer bounds check all totals. No settlement or reversals. Proposed ledger is not independently validated by the current design audit.



---

## Appendix B — Relevant Phase 01 interface prerequisites

The following is reproduced from the approved v1.1 source (or explicitly named Phase 01 contract) for independent execution. Original section numbering is retained; apply the normative freeze clarifications where older prose differs. It is not a request to implement excluded or future modules.

### 5.1 `src/domain/types.ts` — stable subset, no domain engine yet

Declare and export the following types exactly. This is the subset of frozen 02 §5/6.2 necessary for voice context. Later phases add the aggregate/decision/revision types to this same file rather than redefine primitives. Do not introduce class-based entities, arbitrary IDs inferred from alias, or a second `Role`/`Source` union.

```ts
export type UUID = string;
export type DateISO = string;
export type Instant = string;
export type Digest = string;
export type Role = 'WORKER' | 'HIRER';
export type Locale = 'hi-IN' | 'en-IN';
export type Source = 'LIVE_ASR' | 'TEXT' | 'SAMPLE' | 'MANUAL';
export type Path = 'PERSONAL' | 'SHARED';
export type Terms = {
  workerAlias: string; hirerAlias: string; workLabel: string;
  startDate: DateISO; plannedDays: number; dailyRatePaise: number;
  rateUnit: 'DAY'; proposedAdvancePaise: number;
  paymentDueDate: DateISO; currency: 'INR';
};
export type ErrCode = 'INVALID_INPUT'|'UNSUPPORTED_TERMS'|'MISSING_FIELD'|'AMBIGUOUS'|
  'NO_CONSENT'|'WRONG_ROLE'|'STALE_TURN'|'STALE_REVISION'|'INVALID_STATE'|
  'NEEDS_READBACK'|'NEEDS_CHECK'|'CONFLICT'|'DUPLICATE'|'RESET_OCCURRED'|
  'STORAGE_UNAVAILABLE'|'LIMIT_EXCEEDED'|'INTEGRITY_FAILED'|'UNSUPPORTED'|
  'PERMISSION_DENIED'|'NETWORK'|'NO_SPEECH'|'TIMEOUT'|'TTS_UNAVAILABLE'|'ABORTED';
export type Result<T> = {ok:true; value:T} | {
  ok:false; code:ErrCode; messageKey:string; retryable:boolean; field?:keyof Terms;
};
```

IDs/ISO/digest are string aliases at compile time; runtime validation at the domain boundary is a later deliverable. Use `crypto.randomUUID()` for session/turn ID on secure supported context. No insecure ID fallback for a real session. For insecure/crypto-missing origins show home, help and static fictional sample explanation only; do not offer a functioning secured turn or fake digest. Tests inject deterministic UUIDs. Use a fresh preflight session ID on entering or explicitly restarting; ephemeral. `Result<void>` success is `{ok:true,value:undefined}`. No raw thrown browser error messages exposed.

### 5.2 `src/voice/types.ts` — frozen context and interfaces

```ts
import type {UUID, DateISO, Digest, Role, Locale, Source, Terms, ErrCode, Result} from '../domain/types';
export type Expected = 'PROPOSAL'|'SLOT'|'PATCH_REVIEW'|'PERSONAL_CONFIRM'|
  'CHECK'|'DECISION'|'EVENT'|'EVENT_REVIEW';
export type TurnContext = {
  sessionId:UUID; generation:number; turnId:UUID; role:Role; locale:Locale;
  revisionId:UUID|null; revisionDigest:Digest|null; expected:Expected; source:Source;
  expectedField:keyof Terms|null; checkKey:'RATE_UNIT'|'ADVANCE_STATUS'|'DUE_DATE'|null;
  eventId:UUID|null; eventDigest:Digest|null; referenceDate:DateISO;
};
export type InputEvent = {context:TurnContext; text:string; confidence:number|null; isFinal:boolean};
export type EffectToken = Readonly<{
  sessionId:UUID; generation:number; turnId:UUID; expected:Expected|'READBACK';
  role:Role; locale:Locale; revisionId:UUID|null; revisionDigest:Digest|null;
  eventId:UUID|null; eventDigest:Digest|null;
}>;
export type AsrCapabilities = {
  supported:boolean; secureContext:boolean; provider:string; localProcessing:'YES'|'NO'|'UNKNOWN';
};
export type AsrEvent =
  | {type:'STARTED'; context:TurnContext}
  | {type:'INTERIM'; context:TurnContext; text:string}
  | {type:'FINAL'; input:InputEvent}
  | {type:'ERROR'; context:TurnContext; code:ErrCode}
  | {type:'ENDED'; context:TurnContext};
export interface AsrAdapter {
  capabilities():AsrCapabilities;
  start(context:TurnContext, emit:(event:AsrEvent)=>void):Result<void>;
  stop():void;
  abort():void;
}
export type VoiceInfo = Readonly<{
  voiceURI:string; name:string; lang:string; localService:boolean; default:boolean;
}>;
export interface TtsAdapter {
  voices():readonly VoiceInfo[];
  speak(text:string,locale:Locale,token:EffectToken):Promise<Result<void>>;
  cancel():void;
}
```

These discriminated event shapes are the Phase 01 binding of the normative port names and signatures. `READBACK` is an effect-token tag, not an input `Expected`. New expected input values must not be introduced for preflight; use `PROPOSAL` but never run domain parser. The `TurnContext` carries complete immutable identity even for unversioned probe (`revisionId`, `revisionDigest`, `expectedField`, `checkKey`, `eventId`, `eventDigest` all null). Role is `WORKER` in preflight, not inferred from speaker or text. `referenceDate` fixed `2026-11-27`. One event context is cloned/frozen internally on start; do not accept mutable UI metadata as authority. Match **all** context fields (including source and expected field) to the controller-owned active context, not only turn ID. `EffectToken` compare all fields; TTS uses expected `READBACK`. No success event can trigger save or approval.

Sample local call/event (fictional, illustrative; IDs abbreviated in prose only — actual runtime UUIDs canonical):

```json
{
  "context": {
    "sessionId": "00000000-0000-4000-8000-000000000001",
    "generation": 1,
    "turnId": "00000000-0000-4000-8000-000000000002",
    "role": "WORKER", "locale": "hi-IN", "revisionId": null,
    "revisionDigest": null, "expected": "PROPOSAL", "source": "SAMPLE",
    "expectedField": null, "checkKey": null, "eventId": null,
    "eventDigest": null, "referenceDate": "2026-11-27"
  },
  "text": "Teen din painting, saat sau roz, paanch sau advance.",
  "confidence": null, "isFinal": true
}
```

The sample output remains SAMPLE and is a transcript probe, not structured extraction. A real browser final has `source:'LIVE_ASR'` only when received from the real adapter for an explicitly initiated active turn. TTS delivery is a separate flag (e.g. `voicePlayed=true` after current utterance `onend`) and does not change source. Text entered in textbox uses TEXT; no field-manual controls in Phase 01 (MANUAL reserved). When copying sample text into textbox yourself, text source is TEXT for this probe; shipped “try sample” buttons must use SAMPLE. Do not expose a mode switch that changes the provenance of an already produced event.



---

## Independently executable Claude Code prompt — Phase 02

```text
You are the senior engineer implementing only Zubaan Phase 02: Core Domain & Working Vertical Slice.

Read this entire Markdown, all embedded normative appendices and the actual Phase 01 handoff. Read approved architecture v1.1 in docs/architecture if present. If source is unavailable, use the embedded exact contracts, report missing cross-check, and do not invent additional requirements. Inspect current repo files and exported types before modifying. The product is approved; do not reopen idea selection. Work from the reviewed predecessor commit on feat/phase-02-core-domain-vertical-slice. If the prerequisite is not implemented or a mandatory gate is blocked, record the blocker and do not pretend completion.

Goal for this phase: Implement the validated synthetic personal/shared agreement workflow and actual IndexedDB save/reload. Establish pure reducer and single session controller. Complete exact-version check/decision, counter-offer and fork contracts. Keep live preflight working; do not add free-text parser, live agreement integration, full export UI or ledger.

Implement the named file-level changes in the specified task order, using existing types and single controller, pinned packages, exact schemas, runtime guards, typed results, accessibility and test oracles. Do not create alternative app, separate mock domain, unauthorized dependency or fake success path. The source of truth is the freeze addenda, then approved contracts, then phase-specific details. Resolve path/name differences by mapping existing exports, and stop for lead review if semantic contracts conflict. Keep P1 interactive ledger, authentication, remote access, government systems and paid providers out. Never collect real worker data, store raw audio, imply legal enforceability or verified identities, or label SAMPLE/TEXT/MANUAL as live. Preserve keyless docker compose up --build and canonical localhost:8080; host speech depends on browser/OS/provider, not container health.

Follow the phase-specific tasks, tests and verification commands. Write focused unit/integration/E2E tests with deterministic fake adapters and real IDB/crypto as specified. Execute commands, report actual exit codes, failures and observed results. Manual microphone, participant, public clone, external asset and reviewer tasks require real human action or verified access; mark pending/not run if unavailable, never fabricate. Preserve prior tests and document actual coverage; block silent wrong critical commitments, stale approvals and unsafe behavior. No broad scope changes or unapproved environment variables.

Use meaningful Conventional Commits, explicit staged diffs, peer PR review and squash-merge only after actual authorization. Do not force push, submit, publish or tag without lead approval. Follow rollback instructions. Complete docs/implementation/PHASE_02_HANDOFF.md with actual commit/status, changed files, contracts, tests, evidence, limitations, blockers, review/merge status and next prerequisites. Return a concise implementation report distinguishing done, failed, not run and deferred. Stop after this phase. Do not start Phase 03 or any unrelated work.
```
