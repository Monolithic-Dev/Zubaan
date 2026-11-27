# ZUBAAN | Engineering, Security & Operations

> **Architecture review revision v1.1 — 27 Nov 2026.** Product positioning approved by the lead; architecture changes below are proposed for approval. `ARCHITECTURE_REVIEW_AND_FREEZE.md` records the cross-document decisions and release gates. The normative v1.1 contract in 02 and 03 supersedes earlier illustrative examples where they differ. No implementation or test results are claimed. P1 is deferred by default; it may be reopened only by explicit lead approval after all P0 gates and protected submission time are satisfied.

**Engineering standards · threat model · test and release policy · CI/CD · operational readiness**

| Control | Value |
|---|---|
| Baseline | Approved `FINAL_IDEA_SPECIFICATION.md`; engineering v1.1 (proposed architecture freeze), 27 Nov 2026 |
| Release scope | R2 synthetic demonstration only; P0 mandatory, P1 default deferred, all-or-none only on approved reopening, F future |
| Architecture | Static React/TypeScript/Vite build served by Nginx; IndexedDB on device; browser speech external dependency |
| Owners | SR: reliability/security/repo; PV: voice/UX/consent; both approve submission |
| Status | Policy and planned verification; no real deployment, implementation, PR or security audit performed |

## 1. Engineering and release principles

One core live voice flow beats a partially working full platform. No required secret, DB, auth provider, AI key, remote font, CDN or model download for shell. Do not add speculative infra (Kubernetes, Redis, message brokers, vector stores, microservices, mandatory telemetry). P0 scope in 01; 02 owns exact state and schemas; 03 owns voice/eval; 05 UX and deliverables. No payment transfer, government integration, digital signature, worker rating, biometric verification, statutory payroll, legal determination or automated dispute resolution. Synthetic mode is explicit, not a claim that a user cannot type real data; warn and restrict operational use. Never process actual worker records in R2 testing. Source tags remain immutable: LIVE_ASR, TEXT, SAMPLE, MANUAL; synthetic scenario and real voice can coexist (real utterances about fictional work). Mock inputs never presented as live ASR.

Security is both software integrity and worker safety. The service cannot prove voice identity, voluntariness, truth, legal validity or actual payment. The prototype is not a private vault; origin-local records may be read by device users/admins, malicious scripts or extensions. No real pilot before independent access, safeguarding, current legal/provider terms and privacy assessment. Any credible coercion, retaliation or data exposure concern blocks real user rollout regardless of scoring.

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

## 7. Version control, collaboration and release management

One repository, `main` releasable; short-lived branches `feat/<topic>`, `fix/<topic>`, `docs/<topic>`, `test/<topic>`, `chore/<topic>`. No long develop/release branch overhead for two people. Branch from latest main, keep PRs small and focused on requirement IDs; do not have both owners rewrite shared domain types without coordination. Squash merge with meaningful Conventional Commit title; retain useful review history; avoid force-push main. Use commit messages `feat(dialogue): add revision-bound review`, `fix(domain): reject stale role decision`, `test(nlp): cover mixed numeric units`, `docs(ops): document keyless startup`, `chore(deps): pin tested versions`. Conventional types `feat`, `fix`, `docs`, `test`, `refactor`, `chore`, `ci`, `build`, `perf`; optional `BREAKING CHANGE` only with explicit schema migration. Never create artificial commits/line padding to meet originality. Track authored meaningful code created during hackathon; vendor/generated/lockfile/template excluded from own-source count. `git log --oneline --decorate` and reviewed source diff support evidence; count meaningful authored source with documented method (e.g. cloc filtered `src`, tests separately), no guarantee of organiser's count.

PR template (specification): title Conventional Commit, scope IDs FR/NFR, problem/solution, data/state changes, evidence/commands/results, screenshots synthetic only, privacy/security impact, dependencies/licences, backwards compatibility, rollback, unresolved risks. Reviewer checks guard invariants, no direct UI write, no hidden service/key, no unsupported language/identity claims, source labels, test coverage, build and scope. Both review approval before merging; if branch conflicts, rebase only own branch then rerun tests. No approve-your-own high-risk change; if time emergency, peer review and log exception, no bypass safety. Review contract changes update all affected docs/fixtures. Release candidate `v0.1.0-rc.1`, final `v0.1.0` tag (proposed), changelog list P0/P1 status, known limitations, commit, tested devices, exact dependency pins, benchmark outcomes; only tag actual checked commit. If P1 incomplete turn flag off and remove misleading UI, rerun P0 regression. No implementation/branch/tag created by this document.

Rollback: previous known-good Git tag/revert PR, build and serve matching static image; no destructive DB migration R2. If future schema higher unsupported, older build shows schema error/export or explicit reset choice; never auto-delete or corrupt saved data. Snapshot export before migration (synthetic only). Browser origin stable across release; verify reload with existing data; if schema incompatible, do not promise automatic downgrade. Optional live link rollback to previous verified dist, remove if unreliable. If incident after submission, verify organiser rules before changing public artifact; preserve submitted tag and transparent change log. Do not silently replace demo video/deck claims. Single submission; lead final review only. RTO/RPO not enterprise SLA: target static rollback ≤15 min after known-good build cached, measure dry run; user data local no backup guarantee, RPO unknown/device dependent. No production monitoring or 24×7 on-call commitment.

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

## 10. Release acceptance, handoff and source references

Release candidate checklist: P0-01–10 and T-01–16 pass with evidence; no silent wrong critical commitment, no unresolved relevant high/critical security finding, no false source/identity/legal claims; actual voice benchmark and known limitations published; all P1 off or entire T-17–19 pass; docs and README match commit; meaningful original code, public anonymous clone, clean keyless startup on second machine, source/licence checks; PDF text and ≤180 s public/unlisted video tested signed out; optional HTTPS link safe/working or omitted. Verify account deadline and authenticated rubric if available. Lead and teammate approve exact commit/tag, video URL, PDF, optional live URL; submit once by confirmed deadline, buffer Nov 30. No submission in this documentation stage. Handoff artifacts planned: test matrix, live benchmark report, known limitations, release checklist, tag/build hashes, repo instructions, source citations, rollback notes. Phase specs only after general baseline approved.

Technical references checked in current comparison: [OWASP HTML5 Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html), [Docker Compose startup/health](https://docs.docker.com/compose/how-tos/startup-order/), [GitHub Actions](https://docs.github.com/en/actions), [Playwright](https://playwright.dev/docs/intro), [Vitest](https://vitest.dev/guide/), [MDN IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API), [Web Crypto digest](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest), [SpeechRecognition](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition), [getUserMedia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia). Additional reference pointers: [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/), [OWASP Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html), [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/), [Docker multi-stage](https://docs.docker.com/build/building/multi-stage/), [GitHub Actions secure use](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions). Not all auxiliary links reopened; no claim of formal certification. Package pins, scans, tests, actual clean clone, voice results and operational drills are still pending.


## 11. Architecture freeze release addendum (v1.1)

- Default port `127.0.0.1:8080:8080` and canonical URL `http://localhost:8080`. Document host browser (not inside Docker), user mic and speakers, internet for browser ASR, first build registries and local TTS availability. A healthy container cannot prove mic, TTS, crypto, storage or language support. On insecure origin home/help still loads; secure-only actions fail visibly. Optional HTTPS deployment is not a release dependency. No live link if unreliable.
- Use Node supported LTS meeting Vite requirements, select exact compatible dependencies and image digest during first approved build, commit lockfile, `npm ci`. Prefer unprivileged Nginx image, correct /tmp pid/temp paths, port 8080, verify actual executable for health check (curl or wget), static config and GET/HEAD only; no broad catch-all returning index for missing `/assets` or `/api`. Test CSP and permissions under actual built app; avoid weakening for ASR; browser-managed remote speech outside app fetch path disclosed. No runtime model install. Do not use `--wait` unless Compose version supports; human command remains `docker compose up --build`.
- No audio/identifiable transcripts in telemetry, CI, or public files; no actual worker data. Consent is per role/session and current turn checked. TTS text may be processed remotely; notice includes that fact, not just ASR. Reset cancels current effects, rotates epoch transactionally, waits before new session and clears in-memory views; other tabs with stale epoch cannot write. No secure deletion guarantee or deletion of exported/provider copies. No claim of encryption/private vault. Personal fork strips shared history and obtains fresh explicit confirmation.
- CI Playwright fake adapter only; actual branded Chrome human speech test separate. Run test additions T-05a fragment/drain, T-07a no-op/cancel preview preserves valid decisions, T-09a fresh personal fork, T-11a review context and same-session consent, T-12a save-reset ordering, T-13a canonical export verification, T-14a insecure origin and TTS unavailable, T-16a actual Chrome build smoke with CSP. T-17–19 only if lead reopens P1. Freeze feature development by Nov 29 noon or earlier if required; reserve final 6–8 working hours for clean clone, regression, video, PDF and submission. P1 is deferred unless a P0 release candidate AND submission assets are ready and lead explicitly approves reopening. No optional infrastructure added during hardening.
