# ZUBAAN | Technical Architecture

> **Architecture review revision v1.1 — 27 Nov 2026.** Product positioning approved by the lead; architecture changes below are proposed for approval. `ARCHITECTURE_REVIEW_AND_FREEZE.md` records the cross-document decisions and release gates. The normative v1.1 contract in 02 and 03 supersedes earlier illustrative examples where they differ. No implementation or test results are claimed. P1 is deferred by default; it may be reopened only by explicit lead approval after all P0 gates and protected submission time are satisfied.

**TRD · HLD · LLD · ADRs · data and service contracts**

| Control | Value |
|---|---|
| Baseline | Approved `FINAL_IDEA_SPECIFICATION.md`; engineering v1.1 (proposed architecture freeze), 27 Nov 2026 |
| Scope | P0 core; P1 deferred by default; approved reopening only after P0 and submission readiness; F finale; X excluded |
| Deployment | One static service; local browser data; synthetic-only |
| Authority | This document owns domain types, persistence and service contracts; 01 owns requirements; 03 owns speech policy; 04 release/security; 05 UX |
| Status | Design only; awaiting general-document approval; no packages installed or code implemented |

## 1. TRD and architectural drivers

One worker, one hirer, one short daily-rate job, INR, whole days. The product must open on a clean machine without keys, demonstrate actual hi-IN/en-IN voice and bounded Hinglish with repair and exact-version decisions, preserve personal records if shared review is declined, and export local evidence with honest provenance. A local record is not verified identity, legal contract signature, proof of payment or private vault. P0-01–10 are non-negotiable; P1-01–03 optional as a complete slice; F-01 closure and F-02 independently authenticated devices deferred. No user data should cross to an application server because none exists in R2. Browser/OS speech providers may process audio separately.

Engineering constraints: two people, internal freeze/readiness Nov 29, account deadline Nov 30 23:59 IST. Static assets must not depend on a runtime service for startup. Keep model-based recognition outside the deterministic write boundary. Pure functions are independently testable. Persist only explicitly saved confirmed records, not every utterance. All money is integer paise; ISO calendar dates use Asia/Kolkata for date interpretation, UTC ISO timestamps describe device events. No payroll, government APIs, UPI, biometrics, third-party messaging, vector DB, auth service or mandatory LLM. No invented REST API for local data.

## 2. Technology decisions and ADR register

Current official technical documentation consulted on 27 Nov 2026; comparisons describe capabilities and fit, not benchmark results. Select compatible stable versions in first implementation phase, record actual version outputs, exact lockfile and image digests. Do not invent exact patch versions or container digests. Vite's current guide describes Node version constraints; select supported Node LTS satisfying selected Vite/Vitest release (candidate Node 24 LTS; confirm compatibility). Browser target Chrome stable desktop and Android, recorded actual versions; Firefox/Safari fallback only until validated. No claim that all browsers support recognition.

| Layer | Selected | Considered / why not now | Source (official/project docs) |
|---|---|---|---|
| UI | React + TypeScript, strict | Vanilla JS less dependency but manual UI consistency; Vue viable, no decisive advantage over selected stack; Next.js static export possible but SSR/server features unnecessary | [React](https://react.dev/learn), [Vue](https://vuejs.org/guide/introduction.html), [Next static export](https://nextjs.org/docs/app/guides/static-exports), [TS](https://www.typescriptlang.org/docs/) |
| Bundler/style | Vite, Tailwind + CSS tokens | No runtime CSS CDN; no full UI kit/remote font requirement; no SSR | [Vite](https://vite.dev/guide/), [Tailwind Vite](https://tailwindcss.com/docs/installation/using-vite) |
| Domain state | Pure TS reducer + small effect coordinator | Redux/XState useful for bigger distributed flow; no new state dependency required. Explicit transition table is testable | [React reducer](https://react.dev/learn/extracting-state-logic-into-a-reducer) |
| Data | Native IndexedDB | localStorage synchronous strings/no multi-store atomicity; SQLite normally embedded but needs server or WASM integration for browser; PostgreSQL powerful shared transactions but no central data/auth needed | [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API), [SQLite fit](https://www.sqlite.org/whentouse.html), [Postgres transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html) |
| API | Local typed application commands + static HTTP | FastAPI/Express suitable if secure multi-device accounts needed, otherwise introduces runtime deployment and unnecessary data exposure | [FastAPI](https://fastapi.tiangolo.com/), [Express](https://expressjs.com/) |
| ASR | Browser SpeechRecognition adapter | Keyless developer setup but restricted support and potential remote processing; Whisper.cpp local CPU candidate requires model/runtime test; Sarvam Saaras offers code-mix modes but hosted credentials/cost; IndicConformer/Indic-Transcribe resource/accuracy gate | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition), [whisper.cpp](https://github.com/ggml-org/whisper.cpp), [Sarvam](https://docs.sarvam.ai/api/api-guides-tutorials/speech-to-text/overview) |
| TTS | SpeechSynthesis + reviewed bilingual templates | Hosted TTS adds key/provider; IndicF5 local model needs weights and compute; no cloning or mandatory model; text fallback not equivalent to TTS | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis), [IndicF5](https://github.com/AI4Bharat/IndicF5) |
| NLP / LLM | Lexicons, typed candidates, rules, explicit FSM | Optional LLM structured output can propose a candidate, not certify meaning or commit records. Local LLM adds resource burden, hosted adds key/PII risk. No LLM in P0/P1 | [Structured outputs](https://developers.openai.com/api/docs/guides/structured-outputs) (comparison only) |
| Integrity | Web Crypto SHA-256 + specified canonical JSON subset | Blockchain, digital signatures, trusted timestamp unnecessary and misleading at this scope | [SubtleCrypto.digest](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest), [RFC 8785](https://www.rfc-editor.org/rfc/rfc8785) |
| Export | JSON + print CSS | Server PDF rendering not needed; no third-party upload; no automatic WhatsApp | Browser native print; [MDN printing](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Printing) |
| Deployment | Docker Compose v2, multi-stage Node→Nginx | No DB/microservices, serverless lock-in, K8s or model server. HTTPS optional live site | [Compose health/startup](https://docs.docker.com/compose/how-tos/startup-order/), [Docker multi-stage](https://docs.docker.com/build/building/multi-stage/), [Nginx docs](https://nginx.org/en/docs/) |
| Tests/CI | Vitest, fake adapter, Playwright Chromium, real speech manual | Unit runner alone cannot validate browser UI; browser automation cannot establish model quality; no heavy hosted testing required | [Vitest](https://vitest.dev/guide/), [Playwright](https://playwright.dev/docs/intro), [GitHub Actions](https://docs.github.com/en/actions) |

ADR records (Accepted for proposed general baseline; actual package/image pins and speech spike pending):

| ADR | Decision, drivers and trade-off | Reopen only if |
|---|---|---|
| ADR-01 | Static local-first; zero server auth and DB. Small attack surface, no sync or strong privacy. | F-02 approved and threat/sync design complete |
| ADR-02 | Native browser ASR and TTS with injectable adapters; no keys, but live internet/device dependency. | G1 fails; shorten turns then test local ASR on reference CPU |
| ADR-03 | Rule-first NLP and pure reducer. Bounded coverage, predictable verification. | Benchmark shows material failures due to parsing not recognition; optional model reviewed |
| ADR-04 | Immutable reviewed revisions, role/turn binding; new edit voids current acceptance. History is local and deletable. | New post-start effective-date model, not under P0 |
| ADR-05 | Persist explicit saved aggregate in one IndexedDB transaction; CAS + reset epoch. Device loss possible, no automatic cloud backup. | Storage unavailable or approved sync requirement |
| ADR-06 | Integer paise, calendar dates, explicit provenance and partial ledger. No deductions/repayment conclusion. | New rate unit or payroll jurisdiction reviewed |
| ADR-07 | Synthetic-only, no stored raw audio, no mandatory sign-in. Decline/no-save first-class. | Partner safety and privacy review, independent access verified |
| ADR-08 | Canonical digest and retained-copy comparison, not signature; no external timestamp. | Trusted independent timestamp/key lifecycle legally reviewed |
| ADR-09 | One Docker service + health endpoint, pinned build; P1 disabled unless entirely tested. | Concrete deployment need rather than architectural preference |
| ADR-10 | Separate simulated E2E tests and actual speech evidence; no claim based on mock. | Only broaden evaluation with reproducible protocol |

## 3. HLD — context, containers and trust boundaries

```mermaid
flowchart LR
  W[Worker role] -->|deliberate mic or accessible text| UI
  H[Hirer role, optional] -->|separate review turn| UI
  J[Judge / synthetic tester] --> UI
  subgraph B[Browser origin: Zubaan local synthetic app]
    UI[React screens and consent]
    CO[Dialogue coordinator]
    SA[ASR / TTS ports]
    NLP[Normalization and candidate extraction]
    D[Pure domain reducer and guards]
    C[Canonical digest / export]
    DB[(IndexedDB)]
    UI <--> CO
    CO <--> SA
    CO --> NLP --> D
    D --> CO
    CO <--> DB
    D --> C
    C --> UI
  end
  subgraph E[External provider boundary]
    SP[Browser / OS speech service]
  end
  SA <-->|audio/transcript or synthesis| SP
  N[Nginx static container] -->|HTML JS CSS only| UI
  UI -->|explicit preview and user action| EX[Local JSON / print]
```

Nginx never accepts voice, agreement or payment payloads. Docker host filesystem holds source/build artifacts, not browser data. Browser-origin changes (different port or hostname) mean different IndexedDB. A local data copy is not protected against device users or malicious script; access limitations are explicitly shown. No cross-origin API, CDN or analytics. Hosted site HTTPS synthetic-only if deployed. Speech provider access is outside app network fetch and may be remote. No silent provider switching; consent covers selected adapter. Optional local ASR prototype (if later approved) has separate profile and never blocks static shell. Its network/data handling must get a separate ADR and contract review.

### 3.1 Data flow and classification

```mermaid
flowchart TD
  A[Explicit role consent and start] --> B[Ephemeral speech turn]
  B --> C[Final transcript in memory]
  S[Labelled text or sample] --> D[Normalize and extract candidate]
  C --> D
  D --> E{Deterministic validation}
  E -->|uncertain| F[Clarify or stop]
  F --> B
  E -->|valid| G[Read-back and selected teach-back]
  G --> H[Explicit patch / role decision]
  H --> I[Immutable revision and role history in memory]
  I -->|explicit save only| K[(Atomic local aggregate)]
  K --> L[Preview export and verify digest]
  I -->|discard| M[Clear memory]
  K -->|confirmed reset| M
```

Ephemeral inputs include interim/final transcript, provider confidence and candidate raw utterance; no storage of raw audio or full transcript. Persistent data includes only confirmed canonical terms, structured changes, role decisions, input source tag, notice version and device timestamps; synthetic aliases only. Non-saved drafts never leave memory. File exports are user-controlled copies, cannot be recalled. Diagnostics aggregate counts in memory; no transcript/identity logging. Retain scope tags distinguishing live/text/sample/mixed, synthetic clock and language. Details in 04.

## 4. LLD — module boundaries and repository target

One repo; paths are proposed contracts, not implementation or phase instructions.

```
/                       README.md, LICENSE, package.json, package-lock.json
  docker-compose.yml    Dockerfile, .dockerignore, .gitignore
  nginx/default.conf    .github/workflows/ci.yml
  docs/                 approved specifications, evaluation/release reports
  src/
    app/                App.tsx, sessionController.ts, routes.ts, config.ts
    ui/                 Home, Conversation, Review, Record, Settings, optional Ledger
    voice/              types.ts, browserAsr.ts, browserTts.ts, turnManager.ts, fakeAdapter.ts
    nlp/                normalize.ts, numbers.ts, dates.ts, lexicon.ts, extract.ts
    dialogue/           prompts.ts, policy.ts, comprehension.ts
    domain/             types.ts, validate.ts, reducer.ts, revision.ts, ledger.ts (P1)
    persistence/        db.ts, recordRepository.ts, migrations.ts
    export/             canonical.ts, snapshot.ts, print.ts
    i18n/               en-IN.ts, hi-IN.ts
    diagnostics/        counters.ts
  tests/                unit/, integration/, e2e/, fixtures/, live-protocol.md
  public/               synthetic-only static assets; no credentials/remote fonts
```

Dependency direction: UI→controller→ports/domain; domain imports no React, DOM, IndexedDB, clock or network; parser imports domain value types, not persistence; dialogue consumes candidate and state, cannot write DB; controller resolves effects and performs CAS; export consumes validated snapshots; adapters cannot dispatch accepts directly. `ledger.ts` is conditional; UI feature flag is compile-time validated and off by default. No routes requiring external service. Use hash navigation or in-app view state; `/` serves home, no client routing dependency required. Module owners SR (domain, persistence, build, export), PV (UI, speech, prompts, language), shared parser tests. Avoid overlapping edits by agreed contracts.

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

## 8. Optional ledger: exact contract

Default deferred; only enable after explicit lead approval, all P0 gates and submission readiness. No post-start amendments, overtime, partial day, statutory deductions, interest, multi-rate or out-of-bounds work. Event digest canonical body excludes digest. Event review roles independently acknowledge same event digest; each explicit response has role/turn binding and source, no auto-ack by reporter. A dispute remains terminal in P1; correction/reversal and resolution deferred F. A claim with neither decision = REPORTED; one ACK = PARTIAL_ACK; both ACK = ACKNOWLEDGED (terminal); either unreviewed role DISPUTE before both ACK = DISPUTED (terminal). No post-ACK dispute mutation in P1. Store review only if no existing decision from that role (one decision per event/role), wrong digest/turn rejected; if participant changes mind after acknowledgement, flag P1 limitation and do not alter record; future linked correction. No auto-closure. WORK event contains unique dates in planned range; no date may be in two stored WORK events (including disputed work; reject overlap pending future resolution). PAYMENT/ADVANCE actual event only, explicitly received/paid claimed; planned advance never ledger entry. Event date can be before job start (advance) or after deadline; must not be after reference current device/demo date (use separate labelled event clock advanced to 13 Dec for example); within allowed synthetic demo horizon. A payment amount may exceed recorded earnings; report excess, not debt. For same date/kind/amount different ID, require explicit distinctness confirmation linking prior event ID (if >1 duplicate candidates, ask/reject within P1). Idempotent event UUID same content returns existing; same UUID different content reject. No financial mutation from speech candidate alone.

`projectLedger(record)` returns `{plannedTotalPaise, recordedEarnedPaise, acknowledgedReceivedPaise, recordedNetPaise, disputedPaymentPaise, reportedUnacknowledgedPaise, disputedWorkDays, incomplete:boolean, acknowledgedEventIds, disputedEventIds}`; include only ACKNOWLEDGED work dates * agreed rate, unique payment event amounts; reported/disputed excluded; personal-only projections separate and not shipped interactive P1. If any unresolved event, mark incomplete even if net zero. If negative label recorded excess over earnings; if no earned work and no payments net zero ≠ settled. P1 numeric examples 3×70,000=210,000 planned, proposed 50,000 not received; after advance ack net −50,000; 3 days ack net 160,000; payment 100,000 ack net 60,000; disputed 60,000 leaves shared net 60,000, disputed 60,000. No verdict. F closure requires all events resolved, zero net, both separate explicit decisions on same canonical ledger digest, review incomplete/uncertain work; net zero alone insufficient. Linked supersession/reversal replaces projections only after fresh acknowledgement; separate future schema and threat review required.

```mermaid
stateDiagram-v2
  [*] --> Reported
  Reported --> PartialAck: one role ACK
  PartialAck --> Acknowledged: other role ACK
  Reported --> Disputed: role disputes
  PartialAck --> Disputed: role disputes
  Acknowledged --> [*]
  Disputed --> [*]
```

## 9. Verification, capacity and operational constraints

Static /healthz no secrets; same-origin JS only. Build output hashed, no runtime `.env`. P0 browser storage capped small; no distributed scalability claims. Profile startup and save latency with NFR-02; record cold image pull vs warm runtime; test 100 synthetic records, stale tabs and reset. Browser provider availability separate from health. No background sync, no service worker complexity for R2; offline *after loaded assets* means local text workflow, not fresh offline page or voice. F-02 requires data migration only with consent, authz, encryption, independent sharing, revocation and backup/restore; this document intentionally does not introduce new production infra. Testing traces T-01–T-19 in 04; intelligence fixture contract 03. Product engineering acceptance remains pending actual tests. Source links not all alternatives independently reopened: React, Vite, Vue, Next, IndexedDB, SQLite/Postgres, MDN SpeechRecognition/Synthesis/digest, Whisper.cpp, Sarvam, IndicF5, OpenAI structured outputs, RFC8785, Compose, Vitest, Playwright, Tailwind and Actions were consulted this pass; auxiliary links are reference pointers. No model latency/accuracy, build version or pricing measured. No implementation or phase plans authorised until general baseline approved.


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
