# ZUBAAN — PHASE 04: Trust, Security & Persistence Assurance

**Document baseline:** approved Architecture Freeze v1.1 | **Team:** Code Blooded | **Track:** Livelihoods and small businesses | **Status:** implementation specification, not executed software.

**Predecessor:** Phase 03 completed and reviewed. **Branch:** `feat/phase-04-trust-security-assurance`. **Scope trace:** T-03/07a/09a/11a/12a/13/13a/14a/15/16a.

This standalone phase document includes normative contracts, precise tasks, test oracles, release boundaries and a complete Claude Code prompt. Read all sections and appendices before implementation. It assumes the preceding phase repository exists, not a blank repo. The phase plan is approved for documentation; execution and merge remain subject to actual gate evidence. The optional payment lifecycle is deliberately deferred by the approved freeze; it is not missing from the product roadmap.

## 1. Objective and prerequisites

Complete the trust layer of the already working P03 voice vertical slice: exact canonical export and verification, save-time revalidation, explicit privacy boundaries, safe reset/delete, adversarial testing of asynchronous approvals and persistence. This phase is assurance and remaining P0 feature delivery, not a new database or authorization architecture. P02 must already prevent invalid role decisions; P03 must already enforce mic consent. Harden and prove, never delay these invariants to this phase. Require P03 handoff, valid persisted v2 example, actual mic/TTS evidence or lead-recorded blocker, clean deterministic regression. Target 4–6 person-hours (SR export/storage, PV copy/security review). No auth provider, encryption/vault promise, audio retention, remote sharing or independent identities. P1 schema reserved, ledger stays off.

## 2. Files and module interfaces

| File | Work / owner |
|---|---|
| `src/export/canonical.ts` | retain P02 exact canonical algorithm; add strict envelope/golden checks SR |
| `src/export/snapshot.ts` | add `makeExport`, `verifyExport`, typed snapshot and verification results SR |
| `src/export/print.ts` | add print model/rendering instructions; no HTML from untrusted data PV/SR |
| `src/persistence/recordRepository.ts`, `db.ts` | review transaction boundaries, validate reads, reset/delete CAS and caps SR |
| `src/domain/validate.ts`, `revision.ts`, `reducer.ts` | strengthen exact schema/ancestry, review and save guards where tests reveal gaps SR |
| `src/app/sessionController.ts` | add export preview ownership, retained snapshot, invalidate on reset/record changes; consent scope and withdrawal, generation fencing PV |
| `src/ui/{Record,Records,Settings,Review}.tsx`, `src/ui/ExportPreview.tsx` | export/verify UI, refusal/fork, reset warning, unsaved status, copy constraints PV |
| `src/i18n/{en-IN,hi-IN}.ts` | notices including remote audio AND TTS text, limited evidence disclaimer |
| `src/diagnostics/counters.ts` | aggregate sanitized counts only, no raw transcripts |
| `nginx/default.conf`, `Dockerfile`, `docker-compose.yml` | verify existing CSP/headers/read-only runtime; change only reviewed fix |
| `tests/unit/{canonical,snapshot,validate,reducer}.test.ts` | golden/adversarial vectors, approval/consent invariants |
| `tests/integration/sessionController.test.ts` | pending export/hash/save and reset races |
| `tests/e2e/{persistence,trust-export,privacy}.spec.ts` | real IDB/crypto, print/download, hostile string, permission/source labels |
| `docs/security/THREAT_REVIEW.md`, `docs/implementation/PHASE_04_HANDOFF.md` | actual test evidence, unresolved risks, no production security certification |

No migration beyond v1. No new HTTP API, dependencies or env variables. Reuse P01 strict toolchain and CI. Types in Appendix A are normative, no ledger runtime. All domain functions remain pure except explicit effect/repo/crypto ports. If actual P02 signature differs, preserve exported behavior and update handoff with exact mapping, never silently diverge from frozen contracts.

## 3. Evidence and export specification

Evidence in this product means a self-consistency check over a saved synthetic record. Device timestamp is not trusted, a role is not an identity, and SHA-256 alone is not a signature or proof of delivery, truth, voluntariness or legal validity. An attacker who controls the device can rewrite data and recompute hashes. This limitation must appear beside any Verify action and printed record. No raw transcript/audio, Aadhaar, phone number, GPS, fingerprint or automatic upload. Export only after explicit current EXPORT consent, local download/print. No WhatsApp API or automatic link. Verify only inspects, never imports. Plain text values escaped by React; no `dangerouslySetInnerHTML`, untrusted URL or `window.open` with rendered raw strings.

```ts
export type SnapshotBody = {format:'zubaan-record';formatVersion:1;synthetic:true;exportedAt:Instant;record:RecordAggregate};
export type ExportSnapshot = SnapshotBody & {snapshotDigest:Digest};
export type Verification = {selfConsistent:boolean;matchesExpectedDigest:boolean|null;issues:readonly string[];recordId:UUID|null;revisionId:UUID|null};
export function makeExport(savedRecord:RecordAggregate, clock:()=>Instant, hash:HashPort):Promise<Result<ExportSnapshot>>;
export function verifyExport(json:string, expectedDigest?:Digest):Promise<Result<Verification>>;
export function toDownloadText(snapshot:ExportSnapshot):string;
export function toPrintModel(snapshot:ExportSnapshot):PrintModel;
```

`HashPort` existing P02 contract hashes UTF-8 canonical text via Web Crypto, no polyfill. Snapshot body includes full saved aggregate including repository metadata, exact timestamps, all revisions, sources, relevant decisions and consent. Compute digest excluding snapshotDigest. Output canonical full envelope with optional one terminal LF. `makeExport` requires valid committed aggregate, not draft, validates chain and references and each revision digest before compute. Capture snapshot once per preview. Print and download consume exact same snapshot/digest. New export has new time/digest; do not compare separately produced snapshots as if identical. Short first 12 hex is convenience, full digest available. Print view has selectable text, record path, aliases, job, rate unit, days, planned total, proposed advance, date, revision history summary, role checks and provenance, device timestamp, full digest and disclaimer. No actual payment claims. If unsaved draft preview offered, title UNSAVED DRAFT and no saved digest or verify claim.

Canonical algorithm from P02: recursive strict subset null/boolean/NFC string/safe integer/arrays ordered/plain object keys sorted by JS code-unit order; no undefined, floats, NaN, Infinity, arbitrary prototype/accessors, lone surrogates or unapproved keys; JSON.stringify only scalar escaping; UTF-8 encoding, no whitespace. Validate all schema first. Object order sorted independent of insertion. No certified RFC claim. Compute golden vectors independently with Node crypto; e.g. SHA-256 of UTF-8 `abc` = `ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad`; canonical `{b:2,a:"नमस्ते"}` → `{"a":"नमस्ते","b":2}`. Include negative vectors and canonical mismatch.

Verification order: cap UTF-8 bytes ≤512KiB before JSON.parse; accept strict canonical full envelope or exact +single LF; parse inside try/catch; validate outer shape and exact schema/limits, require canonical reserialization equals input byte-for-byte (reject duplicates, whitespace variants, noncanonical Unicode); recompute snapshotDigest and all revision digests independently, ancestry, parent digest, contiguous revisions, current tail, record IDs, decisions/check/readback references, personal/shared branch invariants, sources and consent. If canonical malformed return typed INVALID_INPUT / LIMIT_EXCEEDED; structurally valid but digest mismatch returns verification selfConsistent=false with finite issue keys, never display verified. If external expected digest supplied, validate format and compare to recomputed envelope-body digest; `matchesExpectedDigest:null` if absent. Self-consistent rewrite may pass selfConsistent but fails known retained digest; show difference explicitly. No storing verified external file. Don't recompute command digest from nonexistent historical epoch, validate format only (repo controls command idempotency when saving); note limitation. Import is excluded. Use `Blob` with JSON media type, generated safe filename `zubaan-<canonical record UUID>-r<n>.json`, `URL.createObjectURL`, revoke after download lifecycle; no auto download. Print via current React-rendered snapshot and CSS `@media print`, no remote PDF service or image of text.

## 4. Session consent, state and persistence assurance

Use P01/P02/P03 ports and complete frozen ReviewContext. `MIC`, `SHARED_REVIEW`, `SAVE`, `EXPORT` are role/session scoped v1 records; TTS notice/opt-in in memory as provider permission, delivery tracked separately, not fake persisted identity. No restore consent on reload. If material notice changes, version and re-consent with lead-approved schema; do not change noticeVersion silently. Worker must authorize sharing current terms before hirer sees them; hirer separate voluntary opt-in and role turn. No new mic if consent revoked; generation invalidated before effects cancelled. Shared consent must match role/session and be current at decision+save; decline after opt-in may create terminal DECLINE with SKIPPED/null review fields; pre-opt-in refusal just exits. After any shared review personal fork always new record/revision1, no shared history, new worker personal readback and save. Do not silently use unaccepted counter-offer as personal fact; show own prior terms, allow explicit edits/reconfirm. Role switch is not authentication. Avoid coercive score, forced mutual acceptance or automatic sharing. If shared-device privacy uncertain advise discard, no guarantee against OS profile/other tab/devtools. No real deployment before independent safety review.

Revalidate candidate on save independent of UI stage: exact current tail, 2 distinct current ACCEPTs for shared, matching digest, roles, distinct turn/decision IDs, MATCH and readback/check provenance, corresponding current-session shared consent and worker SAVE consent, no decline/withdrawal; personal exact worker PersonalReview and SAVE consent, no shared metadata for fork. Stale token fields all checked. Preview cancellation preserves unchanged terminal decisions but unfinished role review must restart; source-only no-op cannot inflate live provenance. All arrays bounded: ≤20 revisions, ≤40 decisions/rev, ≤20 personal reviews, record ≤256KiB, ≤100 records; ledger/event reviews empty. Reject unknown keys. Reset and save share meta/records transaction; reset includes settings clear and fresh epoch. On reset request cancel tokens/preview and stop mic/TTS immediately, await actual transaction success before starting new session. Reset-first stale save fails; save-first reset removes it; ignore old success after reset. If reset fails display error, do not claim deletion. Other tabs stale epoch writes fail; no auto-replay. `delete` current version/epoch and explicit confirmation; no resurrection with old ID. On storage quota/abort/unavailable fail visibly, exact retry only, no localStorage fallback. P0 aggregate read-only post-save. Record list no automatic seed insertion after reset. No secure erase or deletion of external exports/provider copies.

## 5. Threat model, security controls and operations

| Threat | Control and test | Residual risk |
|---|---|---|
| Spoofed participant / background voice | separate active role turns, explicit click, rate unit check, no identity claim | device role self-declared |
| Stale provider callback or approval | generation/turn/role/rev/digest/expected/locale checks, consumed once, cancel fence | provider reliability |
| Contract tampering | strict schema, immutable revisions, parent hash, expected retained copy | attacker can recompute all hashes |
| Shared phone exposure/coercion | optional personal/discard, no raw speech, no auto share, limited synthetic use | no real safe vault |
| XSS/hostile input | allowlist, React text, CSP, no eval/HTML, caps | dependency flaws |
| Local storage loss | atomic commit, explicit errors, export optional | browser eviction/device loss |
| Cross-tab reset race | epoch CAS, oncomplete success only, reject stale update | no confidentiality |
| Speech provider leakage | explicit opt-in notice for audio/text; no secret; synthetic-only | external retention outside control |
| Denial of service | bounded input, revisions, records, timers; graceful error | device/provider outage |
| Supply chain | lockfile, exact pins, audit, reviewed Docker digest, no secret | registry/outage/known issues |

Run Nginx GET/HEAD-only smoke, CSP and Permissions-Policy mic self, no CDN remote assets, no permissive wildcard added to fix browser provider; test actual Chrome after build. Inspect dev/prod logs and browser console, no raw audio/transcript/body or secret. Do not claim provider network use absent just because app `fetch` absent. CI fake only; real Chrome manual. `npm audit` record advisory, applicability, mitigation and owner; no `npm audit fix --force` or suppression to pass. High/critical exploitable unresolved issues block release; document limitations. Public repo remove user data from history/artifacts, not just working tree. Security report severity, scenario, actual evidence path, remediation, residual, owner, status. Do not record actual private data for tests.

## 6. Execution order and verification

1. Review P03 tests and freeze exact aggregate/controller interfaces; run adversarial save/role tests first. Fix any guard before adding export.
2. Build strict export canonical verification and golden vectors, preview/download/print. Validate saved record from actual IDB. Exercise malformed JSON and oversized inputs safely.
3. Add consent/withdrawal/reset/delete UI and state regression, provenance and safe error messaging. Verify no private content or audio persisted.
4. Exercise multi-tab IDB and delayed callbacks. Inspect actual Docker CSP, logs, dependency scan. Complete threat review with teammate.
5. Run full P01–04 CI and real Chrome smoke; document known gaps and handoff to evaluation. No extra features.

| Test / trace | Objective oracle |
|---|---|
| P04-01 T-13/13a | exact canonical saved envelope verifies; JSON/print use same digest; new export timestamp differs |
| P04-02 T-13a | edit value, parent or digest without recompute → selfConsistent=false |
| P04-03 T-13a | coherent rewrite with recomputed hashes → selfConsistent true possible, expected retained digest mismatch |
| P04-04 T-13a | duplicate keys, wrong schema, alternate whitespace, lone surrogate, >512KiB refuse |
| P04-05 T-11a | interrupted TTS, wrong session consent, CHECK answer yes, old role/revision/turn, same role twice → no accept/save |
| P04-06 T-07a | no-op/cancel with one/two accepted preserves valid decisions; new material edit resets both |
| P04-07 T-09a | decline/withdraw after patch, new personal ID/parent null, no copied shared metadata, fresh save |
| P04-08 T-12a | real IDB concurrent save/reset both orderings; stale response ignored and no resurrection |
| P04-09 T-12 | quota abort, duplicate command conflict, deletion stale CAS, cap → visible unsaved/no corruption |
| P04-10 T-15 | no mic before consent; reset clears local records/preferences only; no automatic export |
| P04-11 T-15 | hostile strings rendered safely; logs/storage no raw audio/transcript; notice both provider modalities |
| P04-12 T-14a | insecure origin shell only, missing crypto no fake digest, missing voice TEXT not TTS |
| P04-13 T-16a | Docker headers/health/404 and actual Chrome voice smoke, no credential |

DoD: all P0 trust features usable, exact retained export and print model, local storage and approval invariants tested, documented limits visible, zero known silent wrong critical commits. P04 cannot certify identity/legal enforceability/private vault. Handoff include snapshot schema version, golden vector hashes, threat register, actual scan/test evidence, current storage schema, rollback notes and unresolved blockers; P05 evaluation uses stable commit and fixtures. No P1, no phase 05 benchmark claims yet.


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

Branch `feat/phase-04-trust-security-assurance` from reviewed predecessor main. Suggested ordered commits:

- `feat(export): create canonical retained snapshots and verification`
- `feat(privacy): enforce consent-scoped export and reset`
- `fix(domain): harden save and stale review guards where needed`
- `test(security): cover malformed evidence, fork and concurrent reset`
- `docs(security): record threat review and residual limitations`

Review scope trace T-03/07a/09a/11a/12a/13/13a/14a/15/16a. Require the phase-specific minimum test matrix, predecessor regressions and actual verification output. Do not merge an unresolved critical blocker. Record the squash commit and update `docs/implementation/PHASE_04_HANDOFF.md`; no automatic next phase.


---

## Appendix A — Frozen domain and canonical evidence contracts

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

## Appendix B — Frozen engineering security and operations requirements

The following is reproduced from the approved v1.1 source (or explicitly named Phase 01 contract) for independent execution. Original section numbering is retained; apply the normative freeze clarifications where older prose differs. It is not a request to implement excluded or future modules.

## 2. Threat modelling and trust boundaries (STRIDE + abuse cases)

Assets: canonical terms and revisions, explicit role decisions, consent metadata, optional event claims and acknowledgements, synthetic local copy, exported record and digest, repo and build artifacts, microphone permission, participant safety. Adversaries: benign error, nosy household/employer on shared phone, coercive participant, malicious transcript or imported data, stale browser callback/parallel tab, dependency compromise, provider outage, user misled by fake claims, attacker controlling local storage. Trust boundary: user/role (unverified) ↔ browser, browser origin ↔ provider, browser ↔ explicit local export, public repo/build chain ↔ static host. There is no application server holding worker information.

```mermaid
flowchart LR
  subgraph U[Untrusted human and device environment]
    W[Worker role]
    H[Hirer role]
    X[Other device users / extensions]
  end
  subgraph B[Application origin]
    C[Consent and turn controller]
    G[Deterministic domain guards]
    R[(Local IndexedDB)]
    C --> G --> R
  end
  subgraph P[External browser / OS provider]
    A[ASR / TTS]
  end
  W --> C
  H --> C
  C <-->|explicit speech processing| A
  R -->|explicit preview only| E[Exported copy outside app]
  X -.->|device access residual risk| R
  GH[Public repository and CI] --> N[Nginx static assets]
  N --> C
```

Risk rating qualitative L/M/H likelihood and impact (planning estimate, not audited). Blocker means fix or cut feature; residual risks remain documented. T-IDs trace to 01 and §8.

| Threat / STRIDE | L/I | Control | Test / residual risk |
|---|---|---|---|
| Role spoof / S: one person says yes as both | H/H | deliberate handover, separate role context/readback/check/turn; no voice identity claim | T-10/T-11; same-device cannot establish who spoke |
| Coercion or retaliation / abuse | H/H | optional shared review, refusal/no-save, no automated messages, no worker scoring, neutral prompts | T-09/T-15; cannot detect coercion, block real pilot |
| Misheard amount/date / integrity | H/H | strict candidates, unit readback, targeted repair, explicit patch and review | T-06/07/08; both may still misunderstand, no guarantee |
| Replay, stale approval / T | M/H | unique turn IDs, expected role/rev/digest, invalidation on edit, idempotency | T-05/11; local attacker can bypass app |
| Concurrent writes/reset resurrection / T | M/H | aggregate CAS storageVersion+epoch, tx completion, stale tab rejection | T-12/15; storage can still be manually modified |
| Rewriting history and digest / T/R | M/H | canonical digest parent chain, retained-copy comparison, provenance labels | T-13; self-contained digest cannot establish authenticity/time |
| Unauthorized access to local records / I | H/H | no real data, explicit save/exit, warning on shared phone, reset, no automatic share | T-09/15; browser owner can inspect; no privacy guarantee |
| Unconsented speech/provider processing / I | M/H | per-role/turn opt-in, no hidden capture, clear provider notice, stop on hide/exit | T-03/14; external service terms not controlled |
| XSS / malicious transcript / T/I/E | M/H | React escaped text, no innerHTML, strict runtime schema/length, CSP, no arbitrary command | T-15; dependency/extension compromise residual |
| Export PII, forwarding or malicious JSON / I/T | M/H | synthetic only, preview, explicit export, no import persistence, bounds/recompute; blob URL revoke | T-13/15; recipient copies not revocable |
| Duplicate / disputed payment counted / T | M/H | event ID+digest, unique role review, strict projection, dispute excluded | T-17–19; no payment truth claim |
| Invalid amounts, overflows, date coercion / T | M/H | bounded safe integers, exact currency/date grammar, reject invalid; no rounding | T-06/18; supported subset only |
| Provider unavailable / D | H/M | adapter, bounded timeout/retry, labelled manual/sample; actual live tested setup | T-04/14; no SLA for third-party voice |
| Storage quota or device loss / D | M/M | bounded records, atomic tx, honest unsaved state, optional safe export | T-12; no production backup/recovery |
| Repo supply chain / secrets leak / E/I | M/H | lockfile, image/action pins, review licence/scans, CI least permissions, no secrets committed | T-16; no certified audit |
| Public hosting mixed content / I | M/H | HTTPS only optional, no real-data onboarding, no third-party assets, no caching sensitive exports | T-16; omit unstable live link |
| Harmful legal claims / abuse | M/H | no signature, legality/entitlement/wage recovery determination; deck review | T-15/16; counsel required before pilot |

Stop-work triggers for release: any false mutual confirmation, silent wrong committed critical field, microphone starts without consent, raw audio persisted or accidentally uploaded, sample presented as live, high/critical exploitable security issue, dispute reduces shared amount, or Docker cannot start. Disable entire affected optional module if safe; mandatory defect requires correction or approved scope change. For real-world worker harm: stop pilot, do not expose records, seek appropriate independent human safeguarding support; no automated employer notification. This is a synthetic prototype, not a deployed crisis or mediation service.

## 3. Authentication, authorization and access control

### 3.1 Round 2

No login, account creation, password, OTP, JWT, remote role or trusted identity. A deliberate role choice plus consent is interaction state only. Enforce role authorization in domain reducer as **workflow guard**, not security boundary. Only active role can issue current decision; current expected action, revision ID/digest, fresh turn and readback/check verified before accept. No action via UI query parameter or DOM role switch that bypasses controller. Role selection does not grant access to hidden real data; there is no secure account separation on one device. Personal path stores worker-approved account only, no other role's unaccepted discussion by default. Save and export controlled by deliberate worker choice with notice; no automatic notification. Delete/reset available without fake password. Warn not to use employer/shared device for sensitive real info. Do not promise that hiding a screen, PIN or incognito protects against device controller. Browser/OS permission is not product consent.

| Action | Worker | Hirer | Guard |
|---|---|---|---|
| Start own account | yes | not as owner in P0 | synthetic worker path |
| Correct candidate | active role | active role | preview and explicit patch confirmation |
| Shared review | voluntary | voluntary | both opt in, independent role turns |
| Accept current revision | yes | yes | same exact revision, current role/turn/check, unconditional response |
| Refuse / stop | yes | yes | always safe path; no penalty |
| Save/export own or shared record | deliberate worker action | not unilateral owner | preview, consent, valid path and source; no counterpart unaccepted history on personal copy |
| P1 event report/review | active role | active role | shared saved record, event digest, separate roles, no implicit acknowledgement |
| Delete local demo | explicit local action | device owner may access | reset warning; not actual authorization boundary |

### 3.2 Finale / production prerequisite (not a commitment to build now)

Before real data or independent-device use: review whether worker can control safe device/channel; select standard OIDC/passkey/OTP only after privacy/accessibility evaluation, not voice biometric or shared employer account. Use authenticated server-side principal and membership checks at record, revision, event and export level; deny by default. Role-specific short-lived invitations with revocation, audience restriction, expiry, single-use token, explicit consent and independent device access. Never expose entire worker history to hirer. Confirmations require authenticated account role, expected revision/digest and explicit intent but do not certify legal identity, liveness or voluntariness. Backend data validation, idempotency and transaction CAS; secure cookie HttpOnly/SameSite/Secure or reviewed token model, CSRF defense if cookie-based, TLS, least privileges, rate limits, strict CORS if needed. Separate admin access and audited break-glass; no employer-led forced onboarding. Test broken object-level auth, privilege escalation, invitation replay and revocation, cross-device conflict, recovery and export deletion. Encryption at rest with managed key lifecycle, encrypted backup and restore, access/deletion policy, safe retention and legal/provider review. Design an authenticated API only when F-02 approved (02 conceptual endpoints). Current prototype must not use mock login to suggest this is implemented.

## 4. Privacy, consent and legal boundaries

### 4.1 Data classification and retention policy

R2 accepts fictional aliases and synthetic job/payment examples only. A live voice can still be personal information; inform speaker of possible remote browser processing and obtain consent before mic. No raw audio retained by Zubaan. Do not collect Aadhaar, phone, bank details, GPS, biometrics, employment IDs or real case records; no analytics/advertising. Instruct testers not to say real information; cannot guarantee users comply. No automatic remote processing beyond selected browser speech. Use local text/sample path if user declines speech processing. Provider retention/deletion is outside app control; do not promise no external retention. No LLM API in P0/P1. Do not print raw transcript to console or CI artifact. Debug logs are sanitized status/error codes only.

| Data | Classification | Location/lifecycle | Retention/delete |
|---|---|---|---|
| Audio stream | Sensitive potential personal | browser/OS ASR; app no MediaRecorder, no upload route | app requests abort and invalidates callbacks immediately on exit/turn; browser/provider shutdown may lag; provider terms apply |
| Interim/final transcript, candidate confidence | Sensitive potential personal | memory while active turn and visible review; no full transcript persistence | clear when turn consumed, stop/discard/reset or reload; no logs |
| Canonical terms, source labels, consents, decisions | Synthetic test records; real equivalent sensitive | explicit saved IndexedDB aggregate | until user deletes/reset/clears origin; test cleanup at end of session; no automatic retention guarantee |
| Active session and role tokens | ephemeral | memory | cleared on reload/exit/reset; no restored consent |
| Non-sensitive locale preference | local settings | IndexedDB | until reset |
| Export JSON/print/PDF | user-controlled copy | downloads/print outside app | user manages; cannot recall; warning before export |
| Test fixture JSONL | synthetic | Git repo with version/licence | retain as reproducibility evidence |
| Volunteer test audio (optional research only, not app) | sensitive | local owner-controlled access, explicit separate consent | delete within 7 days after eval; no public upload by default |
| Diagnostic counters | aggregate nonidentifying | in-memory; explicit report export | reset on reload; no telemetry service |
| CI/test logs | engineering | GitHub Actions | synthetic only; shortest reasonable retention (e.g. 7 days artifacts); review before publish |

No auto-backup to cloud or support inbox. Browser storage origin-scoped, not encrypted secure vault; may be cleared/evicted. Delete resets all local records/settings and rotates epoch; old tabs cannot restore via stale writes; current pending callbacks cancelled. Do not claim provider logs/downloads deleted. Per-record delete uses CAS and no stale resurrection. Consent choices: MIC processing (each role/session), SHARED_REVIEW, SAVE, EXPORT separately; withdrawal stops further processing, no implied consent from agreement. Consent records include noticeVersion, scope, role, source, device time; they are role action records, not proof of lawful consent. If shared review ends, no automatic save or share; worker may reconfirm own record or discard. Do not use real-data backups for demo or seed.

### 4.2 Notice and data protection/legal review

Use localized short notice before first voice turn: “This is a demonstration. Use fictional details. Your browser may send speech to its recognition service and text to its speech synthesis service. Zubaan does not store your audio. A saved record is kept on this device and other people with access may see it. You can stop or use text.” Separate handover notice: “You are choosing the hirer role. Your response is not identity verification or a legal signature. Review only if you wish.” Save and export warn copy may be visible and cannot be recalled. Clear provenance labels for personal, role-confirmed, reported, acknowledged, disputed, synthetic and input source. Do not state that a record protects worker's legal right or proves payment. No fairness score, wage-floor decision, payroll/benefit eligibility or legal enforceability judgment. A local hash can detect differences against retained copy, not certify origin/time or prevent all tampering.

[DPDP Act](https://www.indiacode.nic.in/bitstream/123456789/22037/1/a2023-22.pdf), [DPDP Rules notification summary](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190655&lang=1&reg=3), [Indian Contract Act](https://www.indiacode.nic.in/handle/123456789/12845), [Code on Wages](https://www.indiacode.nic.in/indiacode/handle/123456789/15793?view_type=browse) are prior-research legal references. No compliance certification or legal conclusion; counsel must check current commencement, jurisdiction, applicable labour rules, data flows and provider terms before real-data use. A voice record may have legal significance depending on facts but Zubaan does not decide admissibility/enforceability. Production privacy review requires data mapping, legal basis/notice, minimization, consent/withdrawal, access/delete/redress, processor contracts, cross-border/retention terms, incident process, independent safe access and harm assessment.

## 5. Secure engineering and API design

Current app HTTP only GET static assets and `/healthz`; no backend mutation endpoints. Nginx blocks `/api/*`, disallows arbitrary writes and directory listing, sets correct MIME and max request limits. No CORS needed. Browser local service is validated boundary: `Result<T>` codes defined in 02, validate input length, allowed keys, safe integers, normalized dates, term caps, role/turn context, schema and digest refs. Avoid prototype pollution by mapping explicit fields, not merging arbitrary JSON. No `eval`, dynamic script, innerHTML, dangerous Markdown render or transcript interpolation in attributes/URLs. React text nodes escape untrusted data. Sanitize print using safe DOM/React, never raw HTML string; export UTF-8 JSON with generated safe filename based on UUID/date, no user-controlled path. Reject oversize/unknown schema/duplicate key where feasible in verification; no import persistence. Blob URLs revoked after download; no share API auto-post. No remote third-party assets, fonts or trackers. Clipboard and print explicit action only. Ensure consent cannot be bypassed by sample adapter or manual UI; sample doesn't need mic consent, save/export still separate.

Proposed response headers at static host (test browser speech capability under chosen CSP; adjust narrowly if provider/browser requires it, record ADR): `Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; media-src 'self' blob:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'`. Inline style allowance only if needed by UI; no unsafe-inline scripts/eval. `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, `Permissions-Policy: microphone=(self), camera=(), geolocation=()`, frame restrictions via CSP; no wildcard cross-origin permissions. HTTPS host HSTS when appropriate, not localhost. Browser speech (including remote TTS text) may be provider-managed outside fetch/CSP; test actual path, do not assert header blocks provider processing. Do not loosen entire CSP blindly. No service worker or stale persistent cache of records. Cache index no-cache/revalidate; fingerprinted assets immutable. No export responses served by Nginx. Logs no query strings with data; app never puts terms/transcripts in URLs. Default bind 127.0.0.1:8080; documented `http://localhost:8080` (secure-context treatment varies by browser) for mic; arbitrary LAN IP not reliable. Optional live hosting HTTPS only with synthetic notice, no real data entry promotion.

### 5.1 Dependency and secrets policy

Lock exact package versions in package-lock; npm ci reproducibility. Select stable Node compatible Vite/Vitest, pin base image tags and immutable digests during implementation; no `latest` tags. Use trusted official/project maintained images, non-root runtime user, minimal packages, no Docker socket or host mounts, no privileged mode. Review direct/transitive dependencies and licences; include notices for icons/fonts/assets; no unlicensed copied repo or code padding. No `.env` needed; no runtime key; `.env*` and credential/record/audio files ignored (allow `.env.example` only if future nonsecret settings; not required now). Vite `VITE_*` values become public client code, never secrets. If optional hosted service approved later, server-side secret store, least privilege, rotate/revoke; cannot put API key in static frontend. CI default `permissions: contents: read`, no secrets for PRs from forks, avoid `pull_request_target` with untrusted code, pin Actions by commit SHA after verified selection. Review generated code and assets, security-sensitive invariants manual. Run dependency audit and container scanner where feasible; triage exploitability, block unresolved critical/high relevant issues, record exceptions approved both. Do not invent scan results or claim certification. Use `git diff --check`, secret scanning (gitleaks or equivalent selected verified version), manual `git status` and history review before public push. If secret accidentally exposed: revoke/rotate immediately, remove from history and artifacts, notify affected owner, assess exposure; history rewrite alone insufficient.

## 6. Docker, configuration, build and deployment contract

Root `docker-compose.yml` defines single service `web`, build from root Dockerfile, port `127.0.0.1:8080:8080`, no env_file, secret, runtime volumes, backend or model dependency. Multi-stage: builder official Node LTS compatible pinned digest, copy package files, `npm ci`, copy source, `npm run build`; runtime non-root Nginx-compatible pinned image serving dist at `/usr/share/nginx/html` (actual chosen image path verified), listen 8080. Prefer unprivileged Nginx image or explicit non-root config and writable temp/pid paths; read-only FS with `/tmp` tmpfs if tested. `healthcheck` calls `http://127.0.0.1:8080/healthz` inside container using available wget/curl; verify executable exists. `interval:10s`, `timeout:3s`, `retries:3`, `start_period:10s` proposed defaults. No `depends_on`; static health not speech test. `restart: unless-stopped` optional local convenience, not required. .dockerignore excludes node_modules, dist, .git, local recordings, exports and secrets. First build needs package/image registry network; secret-free ≠ offline first install. After loaded assets, text/sample processing uses local logic; no fresh offline load guarantee. No heavy optional model downloads on start. Do not require judge to run separate seed/migration/secret command.

Conceptual compose contract (illustrative, not written as implementation file):

```yaml
services:
  web:
    build: {context: ., dockerfile: Dockerfile}
    ports: ["127.0.0.1:8080:8080"]
    healthcheck:
      test: ["CMD-SHELL", "wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1"]
      interval: 10s
      timeout: 3s
      retries: 3
      start_period: 10s
```

Select health command based on actual image; no claim it exists until verified. Config in `src/app/config.ts`: `SYNTHETIC_ONLY=true` (hardcoded, no disabling in R2), `ENABLE_LEDGER=false` for R2 freeze; explicit lead-approved reopening required even if P0 passes, `DEFAULT_LOCALE='hi-IN'` or explicit selector before speech, `SCHEMA_VERSION=1`, `DEMO_REFERENCE_DATE='2026-11-27'`, `ASR_START_TIMEOUT_MS=5000`, `LISTEN_TIMEOUT_MS=15000`, `SILENCE_TIMEOUT_MS=5000`, `TTS_TIMEOUT_MS=30000`, `ASR_DRAIN_TIMEOUT_MS=3000`, `MAX_FAILED_ATTEMPTS=2`, `PROVIDER_LOW_CONFIDENCE=0.6` heuristic only for meaningful calibrated-on-dev scores; unknown otherwise, `MAX_RECORDS=100`, caps per 02, `BUILD_VERSION` injected from tag/commit (nonsecret). Clock mode visible. No runtime secrets/config required. If changing timeout/threshold document and re-evaluate. Feature flag only whole ledger module, never disable integrity or consent checks.

### 6.1 Command contracts (planned, not run now)

```bash
# development / verification after source is implemented
npm ci
npm run lint
npm run format:check
npm run typecheck
npm run test          # vitest run, deterministic unit/integration
npm run test:coverage # domain/parser branch coverage target
npm run build
npx playwright install chromium
npm run test:e2e      # synthetic/fake input browser flows
npm run eval:synthetic # deterministic fixture evaluator

# judge path, no .env
# from public repo root
docker compose config --quiet
docker compose up --build
# separate terminal
curl -fsS http://localhost:8080/healthz
curl -fsS http://localhost:8080/ >/dev/null
docker compose ps
# stop after testing
docker compose down
```

For Windows use `curl.exe` or browser/cmd equivalent; README gives explicit expected `ok` and URL. Actual package scripts must match names; no fake claims from placeholder scripts. Clean clone verification on second machine: fresh clone at candidate tag, no .env, no preexisting app DB (new browser profile), fresh build/pull; check no secret prompt, home/seed/help/health, sample and real voice on supported setup, reload/export, reset, stop. Capture sanitized logs and exact commit; record OS/CPU/browser/Docker versions and build time. Use `docker compose up --build -d --wait` in CI if supported by verified Compose version; otherwise poll health with bounded timeout. Smoke check index content and correct JS/CSS load via browser, not just 200. Test no network to ASR *after loaded assets* and confirm text/manual mode. Initial clone/build network intentionally required.

### 6.2 CI/CD workflow design

```mermaid
flowchart LR
  B[Feature branch] --> PR[Pull request + trace IDs]
  PR --> V[lint / format / typecheck]
  V --> U[unit + invariant + fixture tests]
  U --> C[coverage + static build]
  C --> E[Playwright synthetic E2E]
  E --> D[Docker build / health / main screen smoke]
  D --> S[dependency + secret + image review]
  S --> M[peer approval / squash merge]
  M --> R[release candidate tag]
  R --> L[manual live voice + clean clone + safety review]
  L --> F[release tag / optional HTTPS deploy]
```

Run on PR and main push. Use Node version from verified pin, cache npm downloads keyed by lockfile (not untrusted outputs), `npm ci`, checks above; no cloud credentials. Parallel unit/static and E2E only if simpler; Docker smoke bounded timeout, teardown always. Artifact: test XML/JSON and sanitized Playwright trace/screens for failed synthetic cases only, no real voice/PII, short retention. Require green checks and teammate review before merge; GitHub protections if available, otherwise enforce manual checklist with documented evidence. Build from release commit, never deploy arbitrary branch or unreviewed artifact. Optional deploy static dist at HTTPS host after smoke, public synthetic-only; no forced cloud integration. Prefer manual deployment with documented build hash; public host does not satisfy judge Docker requirement by itself. Never commit credentials, sensitive screenshots or worker audio. CI automation verifies mocks and shell, cannot verify human speech. Manual live results separate.

## 8. Test strategy and requirements verification

Use testing pyramid: pure unit tests for normalization/date/numeric parser, candidate semantics, state transitions, hashing, ledger math; integration tests for IndexedDB CAS/abort/epoch and adapter events (real browser IDB for critical integration; fake IDB optional for unit); Playwright Chromium deterministic E2E with fake adapter source SAMPLE, supported browser live manual tests; manual accessibility/security checks; Docker clean clone. Coverage branch target ≥80% core domain/parser (NFR-08), but all critical guards explicitly tested regardless coverage. Property tests (or bounded exhaustive cases) for accepted revision uniqueness, no unrelated field mutation, balance conservation and idempotency. Test fake clock and fixed UUIDs injected, no external provider in CI. Do not use snapshots alone to prove behavior. No financial arithmetic in UI. Test real Web Crypto digest vectors and canonical ordering/Unicode, expected retained digest mismatch, altered parent refs, unknown schema, safe error. Test `storageVersion` conflict, duplicate command, reset old epoch, abort leaves no partial save; multi-tab test. Test microphone callbacks start/end/error/stale, TTS cancellation, context binding, repeat and visibility change. Live provider benchmark 03 separate.

| Test ID | Requirement | Test procedure / oracle | Type / blocking |
|---|---|---|---|
| T-01 | FR-01 NFR-01 | Fresh public clone, compose without .env, health=ok, home/help/seed renders, no key prompt | Docker/manual P0 |
| T-02 | FR-01 NFR-05 | After load disable network, use sample/text to produce local record; no live success claim | Browser P0 |
| T-03 | FR-02 | No consent→mic not called; grant→explicit click, stop/handover/hide cancels; deny no retry spam | Unit/E2E/live P0 |
| T-04 | FR-03 NFR-03 | 40 real utterances and spoken readback, hi/en/Hinglish tested subset; critical metrics and actual device report | Manual live P0 |
| T-05 | FR-03 | Interim no mutation; final consumed once; old token callback ignored after stop/handover | Unit/integration P0 |
| T-06 | FR-04 | Z01–34 and valid/invalid range/date/unit, no guessed missing field; gold patch/oracle | Unit P0 |
| T-07 | FR-05 | rate correction and deadline patch; only exact keys changed; preview cancellation preserves revision | Unit/E2E P0 |
| T-08 | FR-06 | 700 total vs 700/day mismatch→repair; match still needs explicit decision; two misses→personal/discard | Unit/E2E P0 |
| T-09 | FR-07 | contractor decline; personal only after own terms confirmed, discard no persistence; unsafe phone warning | E2E P0 |
| T-10 | FR-08 | two separate role opt-ins/turns/readbacks; same role cannot accept twice for mutual; no identity claim | E2E P0 |
| T-11 | FR-09 NFR-04 | stale revision/digest, conditional yes, wrong role/turn, duplicate callbacks, patch resets pending, concurrent saved CAS | Unit/integration P0 |
| T-12 | FR-10 NFR-09 | save transaction completion, reload exact terms/decisions, quota/abort, version mismatch, max cap; no false saved | Browser integration P0 |
| T-13 | FR-11 | export preview, recompute canonical digest, compare known digest, tamper detects mismatch, self-consistent rewrite caveat | Unit/E2E P0 |
| T-14 | FR-12 | no mic/unsupported/no-speech/network/TTS missing/timeout, retry twice total, clear source label, stop | Unit/E2E/manual P0 |
| T-15 | FR-13 NFR-06/07/11 | reset/delete cancels turns and rejects stale epoch, no audio/real data, hostile text escapes, privacy notice, accessible controls, no automatic export | Security/manual/E2E P0 |
| T-16 | FR-14 NFR-01/08/10/12 | CI green, coverage target, smoke, peer clean clone, scan/line count/repo, live evidence, video+PDF checks | Release P0 |
| T-17 | FR-15 | acknowledged distinct work dates within scheduled range; overlap/extra days rejected; report not earned until both ack | Unit/E2E conditional P1 |
| T-18 | FR-16 | proposed advance zero receipt; actual 500 ack, work 2100, payment1000, net600; duplicate idempotent; negative net label | Unit/E2E conditional P1 |
| T-19 | FR-17 | disputed 600 outside shared projection; separate claim/counter; no resolution or verdict; repeat not double count | Unit/E2E conditional P1 |
| T-20 | FR-18 | future closure exact digest both roles, no unresolved/zero net; invalidated on ledger change | F not implemented |
| T-21 | FR-19 | future authz across users/devices, share expiry/revocation, backup/restore, real privacy/harm review | F not implemented |

Additional acceptance tests: at 320/360/768/1280 width no clipped main controls, contrast, keyboard/visible focus, accessible names and live status, no color-only meaning. At 100 synthetic records measure warm load/save (NFR-02), cap reject. Verify field-level input provenance, personal/shared decision source, and readback mode in exported record and demo recording; sample-derived field remains SAMPLE after manual/live assent. All test outcomes initially NOT RUN. Test report fields: ID, scope, commit, environment, input scenario, expected, observed, pass/fail/not run, evidence path, reviewer, date, follow-up. Blocker cannot be waived silently. Optional module off counts not run, not passed. Real voice tested on actual browser, no mocked result in performance figures. Test coverage targets not claims. 03 evaluation logs separate, no volunteer raw audio in CI.

## 9. Observability, failure response and operating runbook

Local prototype telemetry only: `buildVersion`, `adapterSupported`, `localeVoiceAvailable`, current voice state, source, counters for attempts/errors/retries/clarifications/accepted-role-guard rejections/storage errors, parse time/save time and aggregate live evaluation durations. No alias/record ID/transcript/audio in console; exception logs sanitize before export. Use `performance.now()` for latency. No persistent user analytics, remote log forwarding, alerting SaaS or vendor dashboard. Health route reports static container only; show browser diagnostic status separately. Actual SLO targets defined NFR-02/03/05; report observed values only. For optional live link manually check HTTPS load and shell before submission; no SLA. Future monitored deployment requires data minimization, redaction, availability/load tests, alert ownership and incident escalation, not in R2.

| Symptom | Diagnosis | Recovery / decision |
|---|---|---|
| Compose build fails | registry/network, incompatible Node/lock, port occupied, image pin | verify Docker/Compose versions, inspect build logs; fix pinned build; document alternate port only with explicit origin/storage caveat; do not add keys |
| Health OK, blank UI | asset path/CSP/JS error | inspect console sanitized; test build served under `/`; revert candidate if needed |
| Mic missing | secure context, constructor, consent/permission, locale/provider | use supported Chrome localhost/HTTPS, short turns; clear error; text/sample labelled; no claim live works |
| TTS unavailable | voices list delayed or missing, playback permission | wait bounded, retry selected locale, text/manual; live acceptance requires tested output |
| Stale/incorrect terms | parser or state guard | stop session, discard candidate, new review; fix fixture/regression, never silently save |
| Storage conflict/quota | origin, epoch, CAS, cap | reload saved state, explicit retry/export/reset if safe; no automatic overwrite |
| Data exposed or unsafe user report | shared device, export, provider, logs | stop demo/pilot, disable sharing path, clear local if requested/safe, preserve only appropriate incident metadata, review cause; no promise recall |
| Dependency/secret incident | scan or report | revoke affected credentials, quarantine release, patch/revert, rerun checks, document scope |

Incident severity P0 critical (unsafe commitment/exposure/non-start), P1 major (core voice unusable on tested setup), P2 degraded optional (ledger omitted or secondary browser fallback), P3 cosmetic. Use issue template severity, symptoms, commit, environment, steps, sanitized evidence, owner, fix/retest. Do not confuse severity P1 with scope P1; issue labels `sev-critical/major/minor`. Pair triage before freeze. If fatal blocker cannot fix, disclose and seek approved reduced scope; do not submit misleading prototype.

## 11. Architecture freeze release addendum (v1.1)

- Default port `127.0.0.1:8080:8080` and canonical URL `http://localhost:8080`. Document host browser (not inside Docker), user mic and speakers, internet for browser ASR, first build registries and local TTS availability. A healthy container cannot prove mic, TTS, crypto, storage or language support. On insecure origin home/help still loads; secure-only actions fail visibly. Optional HTTPS deployment is not a release dependency. No live link if unreliable.
- Use Node supported LTS meeting Vite requirements, select exact compatible dependencies and image digest during first approved build, commit lockfile, `npm ci`. Prefer unprivileged Nginx image, correct /tmp pid/temp paths, port 8080, verify actual executable for health check (curl or wget), static config and GET/HEAD only; no broad catch-all returning index for missing `/assets` or `/api`. Test CSP and permissions under actual built app; avoid weakening for ASR; browser-managed remote speech outside app fetch path disclosed. No runtime model install. Do not use `--wait` unless Compose version supports; human command remains `docker compose up --build`.
- No audio/identifiable transcripts in telemetry, CI, or public files; no actual worker data. Consent is per role/session and current turn checked. TTS text may be processed remotely; notice includes that fact, not just ASR. Reset cancels current effects, rotates epoch transactionally, waits before new session and clears in-memory views; other tabs with stale epoch cannot write. No secure deletion guarantee or deletion of exported/provider copies. No claim of encryption/private vault. Personal fork strips shared history and obtains fresh explicit confirmation.
- CI Playwright fake adapter only; actual branded Chrome human speech test separate. Run test additions T-05a fragment/drain, T-07a no-op/cancel preview preserves valid decisions, T-09a fresh personal fork, T-11a review context and same-session consent, T-12a save-reset ordering, T-13a canonical export verification, T-14a insecure origin and TTS unavailable, T-16a actual Chrome build smoke with CSP. T-17–19 only if lead reopens P1. Freeze feature development by Nov 29 noon or earlier if required; reserve final 6–8 working hours for clean clone, regression, video, PDF and submission. P1 is deferred unless a P0 release candidate AND submission assets are ready and lead explicitly approves reopening. No optional infrastructure added during hardening.



---

## Independently executable Claude Code prompt — Phase 04

```text
You are the senior engineer implementing only Zubaan Phase 04: Trust, Security & Persistence Assurance.

Read this entire Markdown, all embedded normative appendices and the actual Phase 03 handoff. Read approved architecture v1.1 in docs/architecture if present. If source is unavailable, use the embedded exact contracts, report missing cross-check, and do not invent additional requirements. Inspect current repo files and exported types before modifying. The product is approved; do not reopen idea selection. Work from the reviewed predecessor commit on feat/phase-04-trust-security-assurance. If the prerequisite is not implemented or a mandatory gate is blocked, record the blocker and do not pretend completion.

Goal for this phase: Finish exact canonical export, retained digest verification, print and trust/privacy controls; independently revalidate saved aggregates and run adversarial regression. Preserve version/role/consent gates already implemented. Do not imply identity proof, legal validity or private vault; no auth, ledger or migration.

Implement the named file-level changes in the specified task order, using existing types and single controller, pinned packages, exact schemas, runtime guards, typed results, accessibility and test oracles. Do not create alternative app, separate mock domain, unauthorized dependency or fake success path. The source of truth is the freeze addenda, then approved contracts, then phase-specific details. Resolve path/name differences by mapping existing exports, and stop for lead review if semantic contracts conflict. Keep P1 interactive ledger, authentication, remote access, government systems and paid providers out. Never collect real worker data, store raw audio, imply legal enforceability or verified identities, or label SAMPLE/TEXT/MANUAL as live. Preserve keyless docker compose up --build and canonical localhost:8080; host speech depends on browser/OS/provider, not container health.

Follow the phase-specific tasks, tests and verification commands. Write focused unit/integration/E2E tests with deterministic fake adapters and real IDB/crypto as specified. Execute commands, report actual exit codes, failures and observed results. Manual microphone, participant, public clone, external asset and reviewer tasks require real human action or verified access; mark pending/not run if unavailable, never fabricate. Preserve prior tests and document actual coverage; block silent wrong critical commitments, stale approvals and unsafe behavior. No broad scope changes or unapproved environment variables.

Use meaningful Conventional Commits, explicit staged diffs, peer PR review and squash-merge only after actual authorization. Do not force push, submit, publish or tag without lead approval. Follow rollback instructions. Complete docs/implementation/PHASE_04_HANDOFF.md with actual commit/status, changed files, contracts, tests, evidence, limitations, blockers, review/merge status and next prerequisites. Return a concise implementation report distinguishing done, failed, not run and deferred. Stop after this phase. Do not start Phase 05 or any unrelated work.
```
