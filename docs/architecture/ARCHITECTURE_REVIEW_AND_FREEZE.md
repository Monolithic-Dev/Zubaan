# ZUBAAN — Architecture Review & Freeze

**Cross-document design assurance | Scaler × Wispr Flow · Round 2 | Code Blooded**

| Control | Decision |
|---|---|
| Review date | 27 November 2026 |
| Baseline reviewed | `FINAL_IDEA_SPECIFICATION.md` + all five general documents v1.0 |
| Proposed freeze | v1.1; product positioning approved, architecture amendments awaiting lead approval |
| Review scope | Requirements, data/LLD, intelligence, security, UX, deployment, competition feasibility |
| Verdict | **Conditional design readiness; not implementation or release readiness** |
| Competition deadline | Supplied account: 30 Nov 23:59 IST; public timeline previously showed 29 Nov; internal ready by 29 Nov |
| Stop condition | No application code or phase-wise specification until lead approves the freeze |

## 1. Executive decision

Retain Zubaan and its worker-first comprehension differentiator. Freeze the prototype around one genuine conversation: a worker speaks a fictional short daily-rate job; the app extracts and repairs material terms; a counterpart optionally reviews; the system catches a rate-unit misunderstanding, supports a field-specific counter-offer, requires fresh separate approvals on the revised terms and saves a portable, self-declared role-confirmed record. The worker can instead save a newly reviewed personal account or discard. This is a complete workflow without institutional integrations.

The design is viable for two developers only with disciplined scope. It is **not demonstrated to work yet**. The principal risk is actual browser speech quality and output availability, not storage throughput. A healthy container and passing mock suite cannot certify live microphone functionality. No guaranteed offline ASR, speaker identity, legal signature, safe shared-device vault, payment verification or wage recovery is offered. Payment reconciliation is retained as a precise future contract but **P1 is deferred by default**, rather than another sprint commitment. Only a lead-approved exception after a tested P0 release candidate, completed submission assets and sufficient buffer can reopen all three P1 items. The finale may include independent devices, secure storage and settlement; none belongs in frozen P0.

### 1.1 Reviewed material and authority

I inspected the actual source files in the supplied workspace rather than relying on earlier summaries. This review covers their substantive design contracts, requirements, scope, fixture tables, security and operational instructions. The supplied submission requirements screenshot is the basis for mandatory submission constraints. The exact authenticated judging rubric is still not supplied; no invented numerical official criteria. The previous product/market research is preserved, not re-audited as new primary evidence. This document is the review decision record; revised 02 §10, 03 §10, 04 §11 own technical details. For conflicts use this freeze and the normative amended sections rather than earlier illustrative dialogue or diagram. Stable requirement IDs retained. All revised files are provided together; archive originals separately rather than mixing versions.

| Document | Sections inspected / governing responsibility | Verdict before amendment |
|---|---|---|
| FINAL_IDEA_SPECIFICATION | §§5–11, 13–16, 18; product scope, positioning and approval | Clear core; approval status stale, optional ledger and future lifecycle need stronger boundary |
| 01_PRODUCT_REQUIREMENTS | §§2, 4–7; scope, US/FR/NFR and gates | Traceable, but completion denominator and personal-fork ambiguity |
| 02_TECHNICAL_ARCHITECTURE | §§2–9; ADRs, module boundaries, types, IndexedDB, interfaces, FSM, export and ledger | Good aggregate/CAS foundation; several exact state/effect contracts incomplete |
| 03_INTELLIGENCE_AND_EVALUATION | §§3–9; ASR/TTS, parsing, fixture seed, benchmark, gates | Bounded approach appropriate; fragment handling, missing voice/score and denominator need repair |
| 04_ENGINEERING_SECURITY_OPERATIONS | §§2–9; abuse model, consent, CSP, compose, CI, T IDs | Strong limitations; runtime boundary and reset tests need more precision |
| 05_PRODUCT_EXPERIENCE_DELIVERY | §§2–6; screens, UX, copy, owner plan, demo | Reuse UI shells; demo too dense if every field is open speech, need realistic timing |

## 2. Official constraints and go/no-go

From supplied Round 2 requirements: public GitHub repository, root `docker-compose.yml`, main screen starts without secret keys, about 300+ original hackathon code lines, public/unlisted YouTube video ≤180 s, PDF pitch deck with actual text (problem/solution, users/reach, dependencies and failure/cost, launch/growth), optional working live link (small bonus), one submission. The brief asks for one core end-to-end prototype and permits continuing an idea or pivoting. The supplied deadline is Nov 30 23:59; verify account before submission. [Official competition page](https://hackos.scaler.com/wispr/). The exact detailed authenticated rubric remains a G0 unresolved item. Our live speech, benchmark and privacy requirements are internal engineering gates, not claims about hidden scoring. No public hosting, government integration, paid API, account system or cloud credential needed for P0. Keyless startup is mandatory; fully keyless deterministic workflow is our additional strategy. Live ASR is **credential-free for the app, not independent of external browser services**.

## 3. Findings register and remediation

Severity: Critical = false acceptance/security/submission blocker; High = material failure or deadline risk; Medium = clarity, maintainability or measurement. “Resolved in design” means a written contract, not an executed test. All rows remain unverified at runtime. Locations refer to baseline sections; changes are in v1.1.

| ID / severity | Baseline finding and evidence | Freeze resolution / verification |
|---|---|---|
| AR-01 High | Final idea header/§18 still awaited product approval, while user approved. | Mark product approved, architecture awaiting review approval. No premature implementation. |
| AR-02 Critical | 02 §6, 03 §3: ASR final callbacks and stop/abort ambiguity; first final could drop later final segments. | Collect indexed final fragments in one recognition instance, emit once on end; Finish drains, Cancel invalidates before abort; timeout and fail closed. T-05a. |
| AR-03 Critical | 02 §6 / 03 §3: token fencing on role/revision exists but no single owner for pending crypto/TTS/readback lifecycle. React effects can duplicate setup. | Controller owns generation and full token; no auto mic on mount, cleanup every listener/timer. ReviewContext and async hash effect separated from reducer. T-05a/11a. |
| AR-04 High | 03 §3 and 04 §6: 5 s silence and 15 s maximum, no end/drain contract. A browser may end without results or never end after stop. | 3 s drain timeout; no final/end means no transition; disable stuck adapter for session; clear timers, no new mic before idle. T-14. |
| AR-05 High | 02 §2 and 03 §3: Chrome desktop and Android targets; loopback Docker port cannot serve phone, insecure HTTP LAN origin may disable mic *and crypto*. | Branded desktop Chrome on host localhost is reference. Android only tested HTTPS or same-device localhost, no claim otherwise. Shell/help still load on unsupported origin; secure actions disabled, no fake hash. T-14a/16a. |
| AR-06 High | 03 §3/5: confidence 0.6 heuristic may reject usable results if implementation returns constant or absent confidence. | Unknown/unvalidated constant scores do not control acceptance; explicit semantic review always; tune dev only. T-06/04. |
| AR-07 High | 03 §3, 04 §4: possible external ASR audio disclosed, but remote TTS may send canonical terms as text. | Notice covers both; prefer local voice where available, record actual locale/voice/localService, no all-local promise. T-03/14. |
| AR-08 Critical | 02 Expected includes READBACK as input yet explicit personal readback confirmation is distinct from shared decision. 03 §5 intent policy does not distinguish it. | READBACK delivery effect, PERSONAL_CONFIRM input context; review token binds role, revision/digest, session, locale, check and distinct decision turn. T-08/11a. |
| AR-09 Critical | 03 §5.2 permitted bare amount under a per-day question; may miss precisely the rate-vs-total ambiguity shown in demo. | Require explicit unit answer or separate unit clarification. No teach-back outcome equals assent. T-08. |
| AR-10 Critical | 02 §6.3 patch cancel diagram always returns Reviewing, T-07 expects no revision change; prior valid accepts may be lost or silently restored incorrectly. | Capture returnState, invalidate pending turns, preserve immutable accepted decisions on unchanged digest, new readback for incomplete role. New material revision resets both. T-07a. |
| AR-11 High | 02 §5 requires no empty changes; suggests new revision after decline; no-op correction risk. | Decline terminal for shared session, fresh record/session if retry; no-op patch no new revision/approval. No overwritten decision. T-07a/11. |
| AR-12 Critical | 02 §5.1 personal path can fork “if necessary”; risk of persisting counterpart history or stale confirmation if new record/digest. | Always fresh record/revision after entering shared review, fresh worker confirmation and save consent, strip counterpart history. T-09a. |
| AR-13 High | 02 Consent lacks explicit session ID, while controller demands current-session consent. | Persist sessionId on consent/decisions/personal review; validate matching role/session scope at write. Withdrawal invalidates session. T-11a. |
| AR-14 High | 02 §5/6 fieldSources required but Candidate lacked per-field source; async hash conflicts with pure reducer wording. | Add explicit typed field provenance; validate body before async digest effect; token-fenced install. T-07/13. |
| AR-15 High | 02 §5.2 reset epoch handles DB conflict but stale UI could report old save after reset; null creation could resurrect IDs in poorly designed UI. | New record ID once per creation session, no editing P0 saved records; reset and save same stores, wait reset before new session, fence old callbacks. T-12a/15. |
| AR-16 Medium | 02 §7 canonical hash says reject duplicate JSON keys; ordinary JSON.parse silently merges; export timestamps differ across re-export. | Verify exact canonical serialized JSON (optional final LF), runtime schema and byte cap; comparison uses same retained snapshot not fresh export. T-13a. |
| AR-17 High | 02 §5.2 unsaved print on storage failure might be confused with saved digest export. | Print explicit UNSAVED DRAFT; no record digest/verified claim. T-12/13. |
| AR-18 High | 02 §8 says dispute terminal but “even if prior ACK” can be interpreted as post-both-ACK dispute, conflicting one decision per role; completed work dates may be future relative to event clock. | Terminal ACK/DISPUTE; dispute only before both ACK, no future work dates, no overlaps, distinct event IDs. Deferred; no partial ledger. T-17–19 only if reopened. |
| AR-19 High | 01 NFR-03, 03 metrics: high conditional post-repair accuracy can hide low completion; final spec says 30–40 vs 40. | Standard 40 live attempts, all-attempt post-repair ≥80%, valid task completion ≥80%, conditional ≥95%, first-pass ≥80%; zero silent wrong commit. Record actual counts and failures. T-04. |
| AR-20 Medium | 03 §7 examples Z04, Z28/33, Z29 contain fuzzy honorific/optional date context/oracle ambiguity. | Freeze explicit context and allowed outputs; preserve aliases, absolute date confirmation, mark controller tests separately. Add regression cases outside 60 seed count. T-06. |
| AR-21 High | 04 §6 compose health/static shell valid, but exact image/pins and health binary not verified. | Use Node LTS satisfying Vite, pinned lockfile and image digests from actual build, unprivileged Nginx, test health binary, CSP, assets and browser. T-01/16a. |
| AR-22 High | 05 §3/6 full three-minute voice script may exceed time; 16 UX states could become 16 routes. | Four reusable views and explicit states; guided short speech, time rehearsal; no UI extras. Demo must show actual mismatch, revision and both confirmations before optional parts. T-16. |
| AR-23 Critical | 04 threat model and 02 architecture correctly reject identity/secure vault, but independent confirmation could be misread as independent authenticated participants. | Consistent label “Both roles confirmed this version (self-declared; identity not verified).” Same-device roles only, no speaker identity or coercion claim. T-10/15. |
| AR-24 High | P1 initially all-or-none stretch, but working wage-ledger features can consume entire schedule and muddy claims. | P1 deferred by default; schema types reserved, arrays empty, UI hidden; explicit reopen only after P0 and assets/buffer. Scope freeze. |
| AR-25 High | Exact authenticated evaluation rubric, actual language availability and field willingness unknown. | G0/G1/G2 remain pending; no inference as official, no real pilot. Only lead may approve narrowing language/scope on evidence. |

## 4. Final architecture and dependency map

```mermaid
flowchart TB
  H[Host browser: Chrome stable on localhost] --> U[React / TS views]
  U --> C[One session controller + immutable effect tokens]
  C --> V[ASR / TTS adapters]
  V <-->|possible audio and text processing| P[Browser / OS provider: external]
  C --> N[Bounded parser + normalization]
  N --> G[Human review + pure domain guards]
  G --> C
  C --> K[Web Crypto: digest effect]
  C --> D[(IndexedDB aggregate and epoch)]
  D --> E[Canonical export / print]
  W[Nginx static container :8080] --> H
  J[Docker + npm registry on first build] --> W
  X[Labelled text or sample] --> C
```

The UI, controller, parser, domain and persistence are not separate services. There is exactly one static Nginx service; all agreement semantics run in the host browser. No network service is needed for fallback, except initial source/dependency retrieval. No application API payloads are sent to Nginx. Real speech provider managed by browser/OS is an external boundary. No LLM or model weights required, no custom training. Same-device turn-taking is not authenticated user separation. No separate recording stream or audio evidence capture in P0. All data synthetic; human voices still potentially personal. Use trusted secure context for microphone and Web Crypto. Strict TS + pure functions and controller-owned side effects.

| Dependency | Required for | Availability / credential risk | Independent fallback / owner |
|---|---|---|---|
| GitHub, public repo | submission/clean clone | Internet, publisher account only; judge anonymous clone | No submission without public clone; SR |
| Docker Engine/Desktop, Compose v2 | judge boot | installed host tool, port 8080 free | document prerequisites, test clean clone; SR |
| Public Node/Nginx images, npm registry | first build | internet, registry availability, lock compatibility | pin exact versions and digests; no runtime fetch; SR |
| Static browser assets | all modes | Chrome/JS; local HTTP loopback | no CDN/remote fonts; health+render checks; SR |
| Secure context, Web Crypto | IDs/hashes/save/export | localhost/HTTPS, browser policy | show help/read-only failure; do not fake integrity; SR |
| IndexedDB | durable local record | origin, quota, browser settings | unsaved draft with safe print/discard; no false save; SR |
| Browser speech ASR | actual voice | Chrome support, permission, network, service availability, locale | guide shorter live turn; if fails labelled text/sample, G1 still fails; PV |
| TTS voices and audio output | spoken readback | device/browser/possibly remote provider, locale | bounded voice lookup, explicit text equivalent; G1 still fails; PV |
| Hindi/English lexicon and fixtures | semantic accuracy | authored/reviewed content, speakers | narrower guided syntax, clarify rather than guess; Both |
| Optional HTTPS host | optional bonus/Android cross-device test | DNS/TLS/hosting, provider policies | omit link/device claim; not critical path; SR |
| YouTube, PDF creation | final submission | uploader account/Internet; PDF tool | prepare early, verify public playback/text; PV |
| Government, payment processors, paid APIs | none | explicitly excluded | none needed; Both |

### 4.1 Deployment freeze

Host Chrome at `http://localhost:8080`; container binds 8080 internally, published to `127.0.0.1:8080`. One command `docker compose up --build`, no .env, no login, no seed command; shell home/help/sample loaded. First build requires registry internet; loaded text/sample works with no external speech. Use no runtime font, analytics, model downloads, auth or mandatory API keys. `/healthz` confirms static server; actual home JS load and sample completion are separate. Phone on same Wi-Fi cannot use host localhost; arbitrary LAN HTTP is insecure. Optional HTTPS site only if already tested. Keep the same origin across reloads; different port/scheme = different DB. Do not add service worker/offline PWA installation complexity. Exact image tags/digests and package versions selected and locked in first approved build, not invented here.

## 5. Official technology validation and ADR amendments

Checked current project/vendor documentation on 27 Nov 2026. MDN describes browser capabilities; browser implementation-specific behaviour must be tested on actual devices. Links are primary docs/project docs rather than marketing comparisons. No installed package version, ASR benchmark, container pull or image size was measured in this review.

| Area | Verified evidence / source | Decision |
|---|---|---|
| React effects | [StrictMode](https://react.dev/reference/react/StrictMode), [useEffect](https://react.dev/reference/react/useEffect): development extra setup/cleanup | Keep React; explicit controller, no mic side effect on mount; test cleanup |
| Vite/Node | [Getting Started](https://vite.dev/guide/) documents Node 20.19+ / 22.12+ floor; [Vite 8 release](https://vite.dev/blog/announcing-vite8.html) same | Choose current supported LTS meeting selected versions; actual compatibility pin pending. No framework change |
| ASR | [SpeechRecognition](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition), [results](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognitionEvent/results), [resultIndex](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognitionEvent/resultIndex), [lang](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition/lang) | Limited availability, possible server processing; one locale per turn, collect finals by index, actual support not guaranteed |
| ASR on-device | [processLocally](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition/processLocally), [available](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition/available_static), [install](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition/install_static) | Device/language packs required and capability dependent. Not P0; no install path as fallback promise |
| Confidence | [SpeechRecognitionAlternative.confidence](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognitionAlternative/confidence) | Provider-dependent, not calibrated certainty; never assent on confidence |
| TTS | [getVoices](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis/getVoices), [voiceschanged](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis/voiceschanged_event), [localService](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisVoice/localService), [end](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisUtterance/end_event), [errors](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisErrorEvent/error) | Select available locale, bounded lookup, wait end/error, explicit text fallback, possible remote processing |
| Secure context | [Secure contexts](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Secure_Contexts), [getUserMedia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia), [randomUUID](https://developer.mozilla.org/en-US/docs/Web/API/Crypto/randomUUID), [SubtleCrypto](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto) | Host localhost/HTTPS; feature detect; do not open another stream merely for ASR permission check |
| IndexedDB | [transactions](https://developer.mozilla.org/en-US/docs/Web/API/IDBTransaction), [complete event](https://developer.mozilla.org/en-US/docs/Web/API/IDBTransaction/complete_event), [quotas/eviction](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria) | Keep aggregate and CAS; precompute crypto before tx; request chaining; commit not guaranteed durable across device loss |
| Docker | [Compose up](https://docs.docker.com/reference/cli/docker/compose/up/), [unprivileged Nginx](https://github.com/nginx/docker-nginx-unprivileged) | Single static service, 8080, verify temp/pid paths, health binary and actual render; `--wait` CI only if supported |
| npm | [npm ci](https://docs.npmjs.com/cli/commands/npm-ci/) | lockfile immutable install, no arbitrary install flags; verify same clean build |
| Playwright | [Browsers](https://playwright.dev/docs/browsers) | Automated bundled Chromium not evidence of branded Chrome remote speech. Human test on actual browser |

Retain earlier framework/database/LLM comparisons in 02 §2. No fresh benchmark of alternatives, no need to introduce Vue, Next.js SSR, SQLite WASM, PostgreSQL, FastAPI, cloud LLM, XState, Redis or Docker GPU. Whisper.cpp would require a separately evaluated local binary/model distribution, ASR latency and code-mixed accuracy; reject as last-minute mandatory dependency. Rule-based NLP plus provider ASR is honest AI/NLP contribution, not an LLM agent. A deterministic domain engine is essential for financial and approval integrity. No inference can sign or save a record automatically.

| Freeze ADR | Status | Decision and consequence | Reopen criterion |
|---|---|---|---|
| FRZ-01 (ADR-01/09) | retain | Static local-first, no server/auth/remote DB; synthetic only | future secure multi-device product review |
| FRZ-02 (ADR-02) | amend | Branded Chrome desktop reference; browser ASR/TTS, explicit capability gate; no local model dependency | G1 fails, lead approves new tested adapter or reduced language claim |
| FRZ-03 (ADR-03/04) | amend | One session controller, pure reducer, async hash effect, strict review binding | measured issue; no bypass |
| FRZ-04 (ADR-04/07) | amend | Personal fork after shared path, new digest/review; no identity claim | secure independent user architecture |
| FRZ-05 (ADR-05/08) | amend | canonical export, expected digest comparison, atomic CAS/epoch, read-only saved records | authenticated export/import needs |
| FRZ-06 (ADR-06/09) | amend | Ledger deferred default, no interactive P1; preserve contract | lead-approved P0 RC + submission assets + buffer |
| FRZ-07 (ADR-10) | amend | separate seeded regression, mock E2E and actual speech, denominator and completion gates | benchmark redesign reviewed |
| FRZ-08 (ADR-07) | retain/clarify | Synthetic-only, no stored raw audio, provider notice ASR and TTS, no pilot | privacy/legal/safeguarding validation |
| FRZ-09 | new | Four reusable UI shells, no design-heavy route proliferation | P0 demonstrably complete |
| FRZ-10 | new | Deadline prioritizes artifact submission; omit live link unless tested | optional stable HTTPS after mandatory assets |

## 6. State and data assurance

### 6.1 Frozen review sequence

```mermaid
sequenceDiagram
  actor W as Worker role
  participant C as Controller
  participant A as ASR/TTS
  participant D as Pure domain + digest effect
  actor H as Hirer role
  participant DB as IndexedDB
  W->>C: consent and real voice proposal
  C->>A: fresh input token
  A-->>C: one drained final result
  C->>D: candidate, complete valid terms
  D-->>C: revision 1 + digest
  C->>W: spoken readback, explicit personal confirmation
  W->>C: optional shared opt-in
  C->>W: material check
  W->>C: misunderstanding (rate vs total)
  C->>W: repair and repeat check
  W->>C: match, then separate accept v1
  H->>C: opt-in, current readback and check
  H->>C: deadline counter-offer
  C->>D: preview then explicit patch approval
  D-->>C: revision 2; clear both current approvals
  C->>W: fresh readback, check, separate accept v2
  C->>H: fresh readback, check, separate accept v2
  W->>C: explicit save
  C->>DB: CAS + epoch + prepared aggregate
  DB-->>C: oncomplete
  C-->>W: role-confirmed record (not verified identity)
```

Actual demo order should show one v1 acceptance before revision 2 so invalidation is visible. Role attribution is self-declared; both real people can participate but the software cannot establish who spoke. Spoken confirmation is a new intentional input turn, not background “haan”, not a comprehension answer, not confirmation of patch preview. Conditional yes is a counter-offer or clarification, never ACCEPT. Role/session consent must remain current. No implicit save. New term value must be canonical before revision; only material changes create revision. Pending async effects cannot advance if token no longer current. Corrected state machine in 02 §6.3 and §10.

### 6.2 Financial invariant audit

P0 includes planned total only; no earned/paid balance claim. Supported one short contiguous whole-day daily rate job, INR integer paise. For bounds 30 × 1,000,000 = 30,000,000 paise, below JS safe integer. Future P1 cap 100 events × 30,000,000 = 3,000,000,000 paise; also safely representable but validate every operation and cap, no float conversion by `parseFloat` then rounding. Exact decimal-string-to-paise conversion. Reject negative/invalid/unsupported terms, no statutory wage judgement. Planned advance is a promise, not receipt. Ledger P1 if reopened: work and payment events separately role-acknowledged on event digest. Both ACK terminal, dispute before both ACK terminal; no silent reversal. Only acknowledged amounts count, disputed and reported are displayed separately. Dates explicit ISO calendar days with fixed reference date and distinct synthetic event clock. No closure on zero balance. Example: planned 210000 paise, actual acknowledged advance 50000, earned 210000 after three workdays ACK, payment 100000, balance 60000; disputed 60000 does not subtract. Before work ACK net −50000 is advance/excess over recorded earnings, not debt. Formula and types in 02 §8; test plan T-17–19 remains deferred. This arithmetic is checked by inspection only, not implementation tests.

### 6.3 Persistence and integrity

Keep one aggregate, not normalized physical tables; logical ER remains meaningful. Stores `meta`, `records`, `settings`; unique ID, storageVersion CAS, epoch rotates on reset. Explicit committed write only; `oncomplete` then show saved. Crypto outside live IDB transaction, no network await inside tx. Record cap 100, revisions cap 20, per-aggregate cap 256 KiB, exact export ≤512 KiB. Indexes on updatedAt/path; do not scan all payloads on home before render; fetch list after shell and validate bounded records lazily. Avoid repeated hashing on every interim transcript; hash only prepared material revision, save and export verification. Browser storage can be evicted, no backup guarantee; local hash can detect differences relative to trusted retained copy, not prove who/when/what happened. New export timestamp changes digest; compare retained exact file. Personal fork after shared path strips counterpart decisions/consents/history; new worker review for new ID/digest. No auto upload/import. No raw audio. Reset transaction clears local app stores, not external files/provider records; pending callbacks fenced.

## 7. Consolidated requirements traceability matrix

All references are stable original IDs; appended test variants are new review requirements, not executed tests. PV=product/voice; SR=systems/reliability. Modules are design names from 02 §4, not existing code. Status for all P0 rows: **planned, unverified**. P1 rows deferred by default; F future. Acceptance evidence is expected artifact, not a link to a nonexistent result.

| FR | Scope / story | Design owner / module | Verification and objective oracle | Evidence / status |
|---|---|---|---|---|
| FR-01 | P0-01 US-01 | SR app/deploy | T-01/02/16a: clean clone no env, render, health, offline-after-load sample | clean clone log, screenshot / planned |
| FR-02 | P0-02/09 US-02 | PV voice/controller | T-03: no consent no start, cancel/hide no stale state | consent test and live observation / planned |
| FR-03 | P0-02/03 US-03 | PV adapters | T-04/05/05a: real voice suite, drained final once, current TTS | live report + callback tests / planned |
| FR-04 | P0-04 US-03/04 | SR nlp/validate | T-06: canonical digits/date/unit, missing unknown, reject unsafe | fixture report / planned |
| FR-05 | P0-07 US-04/08 | SR revision/reducer | T-07/07a: exact field diff, no-op/cancel unchanged | state tests / planned |
| FR-06 | P0-06 US-05 | PV dialogue | T-08: wrong unit mismatch, explicit unit, check ≠ assent | scripted + live example / planned |
| FR-07 | P0-05 US-06 | Both controller/store | T-09/09a: refusal, fresh personal fork, discard no save | E2E / planned |
| FR-08 | P0-05/07 US-07 | PV dialogue | T-10: separate voluntary handover, no role spoof as security claim | E2E and live roleplay / planned |
| FR-09 | P0-07 US-08/09/10 | SR reducer | T-11/11a: stale/wrong role/session/version/conditional rejected | invariant suite / planned |
| FR-10 | P0-08 US-11 | SR persistence | T-12/12a: commit only, reload, conflict/reset ordering, no resurrection | browser IDB tests / planned |
| FR-11 | P0-08 US-11 | SR export | T-13/13a: canonical vectors, exact snapshot, expected digest mismatch | export vectors / planned |
| FR-12 | P0-09 US-12/13 | PV voice | T-14/14a: denied, network, silence, TTS absence, insecure origin, bounded retries | failure tests / planned |
| FR-13 | P0-09 US-14 | Both privacy | T-15/12a: no audio/logging, reset, hostile text, notice | privacy checklist / planned |
| FR-14 | P0-10 | Both CI/delivery | T-16/16a: CI, public repo, real demo, PDF and deadline | release checklist / planned |
| FR-15 | P1-01 US-15 | SR ledger | T-17: distinct acknowledged whole-day dates | deferred |
| FR-16 | P1-02 US-15 | SR ledger | T-18: actual vs proposed, partial/excess/duplicate | deferred |
| FR-17 | P1-03 US-16 | SR ledger | T-19: terminal dispute excluded | deferred |
| FR-18 | F-01 US-17 | Future | T-20: exact ledger closure both roles | future |
| FR-19 | F-02 | Future | T-21: independent auth and safe access | future |

| NFR | Gate / measurable target | Evidence |
|---|---|---|
| 01 reproducibility | G6 clean second machine public clone, compose, no secrets | T-01, release log |
| 02 performance | warm main usable ≤3 s target; p95 local operation ≤250 ms target; record device, separate build/pull | T-12/16a timings, no production SLA |
| 03 voice | 40 real attempts, ≥80% first-pass, ≥95% completed post-repair, ≥80% all-attempt post-repair and valid task completion, zero silent wrong | T-04 manual report; not mock |
| 04 state integrity | 100% tested forbidden transitions rejected; safe integer | T-05/07/08/11/12/13 |
| 05 availability | text/sample after assets loaded independent of provider, clear degradation | T-02/14 |
| 06 privacy/security | synthetic only, no app raw audio, no high/critical exploitable unresolved findings | T-03/15, dependency review |
| 07 accessibility | keyboard, focus, labels, large touch targets, contrast goals, widths 320–1280 | T-16 manual checklist |
| 08 maintainability | lint/type/format, ≥80% branch coverage target plus explicit critical guards | T-16 CI |
| 09 data durability | committed reload, conflict/reset, no automatic save, no backup guarantee | T-12/12a |
| 10 observability | sanitized counts only, no audio/transcript in logs | T-15/16 |
| 11 safety | no identity/signature/secure vault/wage recovery claim | T-09/10/15/16 |
| 12 demo | ≤180 s real voice, actual screenshots and readable PDF | T-16, video/PDF links when produced |
| 13 future scale | no claimed production scale; pre-pilot authz/backup/load review | deferred |

### Added regression cases (extend existing T IDs)

| Test | Setup and oracle |
|---|---|
| T-05a | interim changes then multiple final fragments and end → one joined final; duplicate end ignored; cancel before end → no dispatch; drain timeout → failure; no overlapping TTS/ASR |
| T-07a | identical normalized patch → no new revision; cancel when one or both roles accepted preserves old valid decisions; material change resets both |
| T-09a | enter shared review, decline after counter-offer → fresh personal ID/digest, worker explicitly confirms, no shared decision/consent/history copied |
| T-11a | same decision turn reused, session mismatch, withdrawn consent, interrupted readback, CHECK answer 'yes', role switch or old crypto response → rejected, no approval |
| T-12a | save/reset ordering both ways, stale response hidden, old epoch cannot resurrect, no fake success on quota/abort |
| T-13a | exact canonical snapshot, fresh timestamp different, unknown keys, duplicate key input, noncanonical whitespace/UTF-8 cap → refuse; retained expected digest mismatch explicit |
| T-14a | insecure LAN context lacks crypto/mic → shell accessible, no fake record; voice absent → TEXT delivery only; no-speech/network retry bounded |
| T-16a | actual built app branded Chrome with selected CSP/permissions, home assets not 404, real mic/TTS and clear offline fallback, clean clone without env |

## 8. Critical path and prioritised delivery (not phase specifications)

Planning estimate only: assume two developers can each contribute about 8 focused hours/day on 27–29 Nov, ~48 person-hours total before internal readiness, less if approval late. Not verified calendars. Target P0 effort ~38–44 person-hours with 4–10 buffer; avoid treating calendar hours as work hours. Estimate ranges intentionally overlap; two tracks can proceed in parallel only after contract alignment. No P1 allocation. If fewer hours, prioritize clean startup + actual voice + repair + version guards + persistence/export; cut aesthetic extras, optional hosting, additional language variants, and exploratory experiments before changing core. Do not silently waive P0; approval needed for any scope reduction. No instructions to create files/commits or start code here.

```mermaid
flowchart LR
  A[Approval + G0] --> B[Voice feasibility gate]
  A --> C[Keyless shell feasibility]
  B --> D[Voice turn and guided parser]
  C --> E[Domain state and IDB/export]
  D --> F[Integrated live review + counter-offer]
  E --> F
  F --> G[Integrity / privacy / live benchmark]
  G --> H[Clean clone and submission assets]
  H --> I[Release decision and single submission]
```

| Workstream / dependency | Estimate person-hours | Owner | Exit criterion |
|---|---:|---|---|
| Approval, G0 and contract alignment | 1–2 | Both | baseline frozen, rubric/date noted |
| Actual speech + TTS feasibility before deep UI | 2–3 | PV | actual short hi/en turns, permission, two voices/locale verified or failure recorded |
| Static shell / Docker boot | 3–4 | SR | no secrets, render/health on host |
| Bounded parser/date/number and prompt review | 5–6 | Both | gold fixtures, explicit unsupported path |
| Domain review, version/role and persistence/export | 8–10 | SR | deterministic guard tests, saved reload, retained digest |
| Voice controller + reusable UX | 7–9 | PV | half-duplex, guided turns, safe fallback, real readback |
| Integration, benchmark and safety regressions | 6–8 | Both | G1/4/5 evidence, zero silent bad commits |
| Clean clone, video/PDF, release checks | 6–8 | Both | G6 verified, public links, submit-ready |

Sum 38–50 person-hours, upper end exceeds ~48 assumption; consequently this is **tight**, not a guaranteed estimate. Reserve final 6–8 working hours for artifact verification. Ideally freeze by midday Nov 29; if actual elapsed time/remaining hours are worse, reopen schedule with lead; do not start P1. Nov 30 buffer and submit before actual account cutoff, preferably well earlier. Public date discrepancy means do not defer mandatory assets to Nov 30. Benchmark live suite can be scheduled as a focused session, not multi-day data collection. G2/G3 exploratory are not release blockers for synthetic demo; do not claim measured real-world value if skipped.

| Priority | Must demonstrate / omit | Rationale |
|---|---|---|
| P0 release blocking | keyless shell, live actual speech/readback, bounded Hindi/English/Hinglish, material clarification/repair, exact field counter-offer, separate role/version decisions, personal/discard alternative, local save/reload/digest/export, consent/fallback/reset, tests/submission | complete core and trust mechanism |
| P0 simplifications | one job, daily rate, whole days; fixed demo calendar, guided one-slot turns; reusable screens; bounded lexicon; no unrestricted LLM or date inference | reduce accuracy and UI risk |
| P1 default deferred | entire interactive wage ledger, work events, actual payment/partial/dispute | valuable but not core qualification; no misleading mock |
| Optional not critical | HTTPS link, extra animations, model adapter, extra dialects, raw audio retention, research ablation extras | skip if not validated/protected time; raw audio not app scope |
| Finale | cross-device auth/safe sharing, secure retention, complete ledger and settlement, amendment schedules, local ASR validation, partner discovery | separate safety design and evaluation |
| Excluded | government integration, UPI, identity proof, e-sign, biometric matching, adjudication, automated legal advice | no claims or dependencies |

## 9. Evaluation readiness and performance

The 60-case synthetic seed is a specification, not generated dataset or executed test. Retain 30 dev / 30 fixed exposed holdout; 50 P0 / 10 P1. Freeze allowed clarification outputs and exact prior context before scoring. Additional review tests separately counted. Do not report parser performance as ASR quality. Run 40 actual utterances with ≥2 consenting speakers, 12 Hindi / 12 English / 16 mixed; each attempt counted once, failed recognition counts missing gold fields; locale explicitly selected, actual browser/network/voice documented. At least one complete actual two-role shared conversation with spoken proposal, rate-unit mismatch, repair, material counter-offer and both decisions; consent/save clicks procedural. Record actual completion and latency. No recording required; no real worker data. Live gate fails if only text/sample or missing TTS. If first-pass below 80% or completed post-repair <95% or all-attempt <80% or valid task completion <80%, revise guided workflow and retest; if impossible, obtain explicit scope decision. Zero silent wrong critical commit is nonnegotiable. Small sample not generalizable. Baselines ordinary verbal discussion and readback-only vs targeted comprehension repair, optional controlled exploratory ablations after mandatory safety; no user study claims without results. No model latency estimate masquerading as measurement.

Potential bottlenecks: external recognition lag/permission prompt, TTS voice load or speaking duration, long utterance truncation, too many clarifying turns, building/pulling images, scanning large aggregates, repeated digest operations, and demo filming. Use short guided questions, visible active state, bounded timers, no CPU model startup, defer DB list until shell rendered, parse only final, hash at commit/export, keep DOM minimal. Measure warm startup, parse latency target ≤200 ms, storage operation target p95≤250 ms, actual speech-end→final and TTS onset median/p95, and end-to-end dialogue duration. No claim that timers imply provider SLA. For the 180 s video show successful live interaction honestly; full unedited demo can be longer than 3 minutes, video may use honest cuts that do not misrepresent failed turns. Keep README guide and reproducible steps for judges.

## 10. Risk register and ownership

Qualitative likelihood/impact estimates only: H/M/L. Priority = blocker if high impact on required release; remaining uncertainties explicitly accepted only by lead, never for false claims or consent bypass.

| Risk | L/I | Control / trigger | Owner / residual |
|---|---|---|---|
| Remote ASR unavailable or poor Hinglish | H/H | G1 first, short guided turns, retest; never fake | PV, external provider remains |
| Hindi TTS voice missing | M/H | preflight exact voices, test actual audio; text fallback honest, G1 not met | PV |
| Microphone permission or insecure origin | H/H | host localhost, explicit gesture, deny recovery; optional HTTPS | PV/SR |
| ASR fragments, stale callbacks or overlapping speech | M/H | token controller, drain/abort, test T-05a | PV |
| Misheard amount/unit/date, conditional acceptance | H/H | strict parser + explicit readback/check/decision; no guess | Both |
| False mutual role label | M/H | revision/digest/role/session/turn binding, no identity claim | SR |
| Shared-device exposure/coercion | H/H | synthetic-only, optional personal/discard, no real pilot | Both; structural problem remains |
| Storage reset/conflict/eviction | M/H | CAS/epoch, no autosave, safe draft, no backup claim | SR |
| False integrity claim / local rewrite | M/H | retained digest comparison, canonical validation, honest labels | SR |
| Payment feature schedule or accounting risk | H/H | default deferred, no P1 route | Both |
| Dependency or container install fails | M/H | pinned build, exact health binary, clean clone and browser smoke | SR |
| CSP/permissions breaks voice | M/H | test actual built app, narrow config, no global relaxation | Both |
| Missing tests or misleading benchmark | M/H | fixed manifests, report failures and source, no sample as voice | Both |
| Demo too long | H/M | rehearse, short genuine turns, cut optional segments | PV |
| Date/rubric discrepancy | M/H | account verification, Nov 29 internal readiness | lead |
| Actual user adoption uncertain | H/H (pilot) | optional safe exploratory discovery, no pilot claims | lead; unresolved |
| Patent/legal uncertainty | M/H (future) | no first invention/signature/enforceability claim; counsel before launch | lead; unresolved |

## 11. Implementation readiness checklist

| Gate | Required evidence | Status at review |
|---|---|---|
| G0 scope and official requirements | user approves v1.1, check authenticated rubric/cutoff | pending; product approved, freeze not yet approved |
| Architecture/data contract | six revised docs plus this report, decisions reviewed | design prepared, approval pending |
| G1 speech feasibility | reference browser real ASR/TTS, 40 live utterances and actual full conversation | **not run** |
| Technology pins | supported Node, package lock, image digests, tested compose | not selected/tested |
| Parser oracle | reviewed bilingual lexicon/fixtures and tests | specification only |
| G2/G3 | safe exploratory interviews/comparative roleplay if possible | not run; do not claim |
| G4 integrity/privacy | all mandatory invariant and consent/reset/export tests | not run |
| G5 core vertical slice | real mic→repair→counter-offer→two role decisions→save/reload/export | not built |
| G6 submission | anonymous clone, Docker, original source, ≤180 s video, extractable PDF, exact deadline | not prepared |
| P1 reopen | all P0 gates, assets and buffer + explicit lead approval | **deferred** |
| Finale | separate approval and safety/auth design | future |

### Required sign-off questions

1. Accept P0 freeze with P1 ledger deferred by default (full product vision unchanged)?
2. Accept branded Chrome desktop reference, internet/provider-dependent speech and explicit text/sample path, without offline/all-language promises?
3. Accept stricter role/session/version contracts, personal fork, completion metrics and synthetic-only privacy boundary?
4. Accept internal readiness by Nov 29 and no optional hosting/features until mandatory submission assets protected?

Approving this report authorizes subsequent preparation of phase-wise implementation specifications only as separately requested. It is not evidence of built or tested software. Do not write application code yet.

## 12. Package change log and audit limits

All six source documents supplied in revised form with v1.1 normative changes and retained original research. Source file names retained. Major direct corrections: approval status, ASR final collection, PERSONAL_CONFIRM context, session IDs, no-op/cancel transitions, personal fork, payment terminal states, benchmark completion, provider notice and P1 default. Additional local contract sections provide precise cross-document precedence. Original files untouched; revised ZIP is new. Diagrams are Mermaid source, not visually rendered in this audit. No code, packages, model benchmarks, browser mic tests, container builds, security scans, field interviews or authenticated dashboard access performed. Static inspection cannot prove code correctness, system feasibility or provider availability. The exact package version pins remain implementation tasks. Review is a design freeze proposal, not an external security certification or official judging evaluation. The revised architecture is conditionally ready for planning once user approves; live feasibility is the earliest evidence gate.
