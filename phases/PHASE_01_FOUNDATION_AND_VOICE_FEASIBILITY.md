# ZUBAAN — Phase 01
## Repository foundation, keyless startup and real voice feasibility

**Implementation specification · v1.1 freeze aligned · Code Blooded · Scaler × Wispr Flow Round 2**  
**Prepared:** 27 November 2026 | **Status:** Ready for implementation by Claude Code; not executed  
**Branch:** `feat/phase-01-foundation-voice-feasibility` | **Primary owners:** SR (systems/reliability), PV (product/voice)  
**Scope:** P0 foundation only; P1 deferred; F future.  
**Internal readiness:** 29 Nov 2026; supplied account deadline 30 Nov 2026 23:59 IST; public date discrepancy still to verify.

---

## 0. Read this first — authority and stop conditions

The lead approved the final product and all general documentation, including architecture freeze v1.1. This phase implements the first approved slice of that architecture; it does not reopen the product decision. Copy the seven approved documents from `ZUBAAN_ARCHITECTURE_FREEZE_REVISED_DOCS.zip` into `docs/architecture/`, preserving their contents. Use the revised files, not v1.0 or earlier idea packs. Some source headers still say approval pending because they were generated before the user approved them; this implementation specification records the subsequent approval. Do not rewrite historical audit results or claim that approval equals actual verification.

Authority: the freeze report and normative amendments in architecture §10, intelligence §10, operations §11 and UX §10 override earlier illustrative material. This phase fills first-phase implementation details only. Where a genuine contradiction remains, record it as a blocker in `docs/implementation/PHASE_01_HANDOFF.md`; do not silently change a domain, security or scope contract.

### 0.1 Document map

| Source | Relevant contracts |
|---|---|
| `FINAL_IDEA_SPECIFICATION.md` | §§5–11, 13, 15–19: worker-first product, voice lifecycle, safe limits, submission |
| `01_PRODUCT_REQUIREMENTS.md` | §§2, 5–6, 9: P0 IDs, FR-01–14, NFR-01–13 and gates |
| `02_TECHNICAL_ARCHITECTURE.md` | §§4–6, 10: repo, typed ports, context tokens, HTTP surface, local DB contract |
| `03_INTELLIGENCE_AND_EVALUATION.md` | §§3, 4, 7–10: ASR/TTS, bounded locales, provenance, timing, eventual evaluation |
| `04_ENGINEERING_SECURITY_OPERATIONS.md` | §§4–8, 11: Docker, CI, Git, security, tests |
| `05_PRODUCT_EXPERIENCE_DELIVERY.md` | §§2–4, 6, 10: S01/S02/S16, design tokens, canonical demo |
| `ARCHITECTURE_REVIEW_AND_FREEZE.md` | §§2–11: final scope, ADRs, dependency graph, risks, G0–G6 |

This document is intentionally self-contained for Phase 01. The source docs should accompany it for traceability; if unavailable, implement only the explicit contracts in this file and mark source-copy verification pending. No invention of later contracts. The approved seven source docs remain the baseline for later phases.

### 0.2 Official constraints vs internal strategy

From the supplied Round 2 requirements: public GitHub repository, root `docker-compose.yml`, starts and displays main screen without secret API keys, about 300 or more original hackathon code lines, YouTube public/unlisted video ≤180 s, PDF deck with selectable text on problem/solution, users/reach, dependency/cost/failure and launch/growth, optional working live URL bonus, one submission. Do not submit anything in this phase. Actual browser microphone + spoken read-back is our P0 product gate, not a claim about unpublished scoring weights. Exact authenticated judging rubric is not supplied. Lead must check actual account cutoff and rubric. Public website [hackos.scaler.com/wispr](https://hackos.scaler.com/wispr/) is supplementary; do not treat its older date as proof of the account cutoff. Do not assert a Wispr API integration requirement.

### 0.3 Product promise and exclusions

Zubaan helps a worker and optional hirer understand and correct short daily-rate work arrangements, confirm the same revision in separate role turns, and save a portable account. The final P0 demo: real speech → structured proposal → rate-unit misunderstanding repair → field-specific counter-offer → two fresh exact-version role decisions → explicit save/reload/export. The personal path is independent of hirer participation. These are self-declared role actions on one device, not identity proof or signatures. No real worker data; fictional roleplay only. No government systems, payments, wallet, recruitment, auth server, biometrics, legal determination, secure vault or raw audio retention. The interactive ledger (work events, actual advances, partial payments and disputes) stays disabled unless explicitly reopened *after* all P0 gates, protected submission assets and remaining buffer. No dormant fake ledger UI. No mandatory Whisper model, LLM, API account, backend, Redis, PostgreSQL, Kubernetes or remote assets.

---

## 1. Objective, boundaries and phase sequence

### 1.1 Objective

Reduce the highest implementation risk first: demonstrate that the actual host browser can receive a real microphone utterance and speak an appropriate Hindi/English prompt on the **same built Docker-served origin**. Establish one public-clone-compatible repository, pinned dependencies, strict TypeScript and reusable speech contracts. Provide an honest deterministic probe path for browsers with no mic/provider. Enable the next phase to focus on agreements, not infrastructure debugging.

**Phase outcome:** a bootable, meaningful Zubaan home/help/capability screen with a fictional sample proposal card; a user-initiated speech preflight that captures a final transcript and performs spoken playback of a fixed reviewed synthetic prompt; clear state and source labels; a bounded text/sample probe; a real capability report and regression tests. This is a vertical *foundation*, not a complete agreement product. No UI may suggest that an agreement was parsed, accepted, saved or exported in this phase.

### 1.2 Scope ownership and later sequence (navigation only)

| Phase | Planned boundary | Dependency / gate |
|---|---|---|
| **01 Foundation + voice feasibility** | Repo, Docker shell, typed shared/voice primitives, reusable actual ASR/TTS probe, deterministic fallback, CI baseline | Approval + G1 early spike |
| 02 Core domain vertical slice | Terms, validation, revision/reducer, role decisions, atomic IndexedDB, synthetic deterministic end-to-end | P01 contracts and startup; independent of live ASR |
| 03 Multilingual voice intelligence | Numerical/date normalization, contextual extraction, teach-back, amendments, live dialogue integration; actual core voice path | P01 ports + P02 domain |
| 04 Trust, security and persistence assurance | Consent/session/fork/reset guards, canonical export, integrity and security regressions | P02/P03; invariants designed from start |
| 05 Evaluation and benchmarks | Freeze 60-case manifest (50 P0 / 10 deferred), full 40-live protocol and error analysis | stable P03/P04 |
| 06 UX and accessibility polish | Reuse screens, localized copy, rehearsal, failure UX | stable core; no new scope |
| 07 Integration and release readiness | full regression, clean clone, Docker, security review, video/PDF, tag and handoff | all required gates; no P1 by default |

Only Phase 01 is specified here. Later phase boundaries are planning decisions, not instructions to start those phases. Phase 02 and 03 may be parallelized by owners only after shared contracts stabilize; merge a working vertical slice before polish. No implementation of any later phase under this branch.

### 1.3 Budget and cutoff

Target Phase 01: **5–7 person-hours**, mostly parallel. SR: 3–4 h (repo/toolchain/static deployment/test baseline); PV: 2–3 h (actual voice feasibility, minimal preflight UX, evidence), coordinate on type files before editing. Early voice spike on the intended desktop can begin with Vite dev origin while SR prepares Docker; repeat on Docker origin before exit. At most ~60–90 min of provider troubleshooting before escalating. Protect remaining 6–8 working hours at end for clean clone, video, PDF, submission. Freeze feature work by Nov 29 noon or earlier. This is an estimate, not a guarantee; document elapsed time, real blockers and replan with lead. Do not change product scope on your own to hide voice failure.

### 1.4 Requirement traceability for this phase

| Requirement | Phase 01 contribution | Final status after Phase 01 |
|---|---|---|
| FR-01 / P0-01, NFR-01/05 | Home/help, keyless Compose, static fictional example, local sample/text probe | startup demonstrable; final release clean clone still later |
| FR-02 / P0-02/09, NFR-06/11 | explicit preflight MIC consent, no auto-open, stop/cancel/hide | subset only; final role/session consent later |
| FR-03 / P0-02/03, NFR-03 | actual ASR/TTS capabilities and reusable ports, one final turn; preliminary hi/en/mixed probe | no accuracy/understanding claim; T-04 full gate later |
| FR-12 / P0-09 | bounded failure recovery, no false LIVE_ASR, no fake voice | subset; full dialogue retries later |
| FR-13 | no audio retention, no telemetry, synthetic input only | storage/reset/record policies later |
| FR-14 / P0-10, NFR-08/10 | initial CI, test evidence, honest diagnostics | complete release still later |
| NFR-02/07 | warm home timing and accessible shell/probe | full product performance/accessibility later |
| FR-04–11, FR-15–19, NFR-04/09/12/13 | shared prerequisites only | NOT IMPLEMENTED / deferred / future as appropriate |

Do not mark complete requirements based on a partial probe. Map tests to `T-01`, `T-03`, `T-05`, `T-05a`, `T-14`, `T-14a`, `T-15`, `T-16`, `T-16a` with phase-specific `P01-*` cases. Final all-attempt evaluation, actual role decisions and persistence cannot be proved here. No acceptance target reduced.

---

## 2. Prerequisites and environment discovery

### 2.1 Check before changing files

1. Confirm repository path and inspect all existing files (`git status --short`, `git rev-parse --show-toplevel`, `git log -5 --oneline`, `git remote -v`, `git branch -a`). Never delete or overwrite unrelated code, discard uncommitted changes or reinitialize an existing repo. If repo does not exist, initialize `git init -b main` and baseline docs commit; do not fabricate a remote URL. If remote exists but checkout is not clean, stop before changes and report conflicts; do not stash user work without permission. A public remote can be created by lead, not assumed. Do not make private files public without review. Use repo root rather than nested scaffolding.
2. Confirm approved docs present and inspect their normative amendments. Store baseline hashes in `docs/implementation/BASELINE.md` via `sha256sum` or a Node/PowerShell equivalent. Record actual filenames and source. Do not invent missing source hashes. Confirm lead approval as recorded in this file. Check no personal info, account screenshots, raw interview data or sensitive project files will be committed. Public docs may require redaction before publication; never publish account identifiers. Do not include previous research ZIPs/screenshots in build context.
3. Check host tools: `git --version`, `node --version`, `npm --version`, `docker version`, `docker compose version`, `docker info`; confirm Docker daemon reachable. Check Node toolchain selection, available memory/disk and port 8080. On Windows, run Docker Desktop Linux containers/WSL integration; actual Chrome is host-side, not inside WSL/container. If host cannot install packages, use Node builder for build and another approved environment for tests; do not pretend commands passed. No global admin changes or uncontrolled `sudo` installs.
4. Verify reference hardware: branded Chrome stable on desktop, current OS mic permission, physical microphone, speaker/headphones, network access, browser voice list. Confirm at least two consenting team members for later 40-utterance tests; only fictional phrases, no recordings. Verify actual language availability through runtime, not a language list in marketing docs. Browser constructor presence is not service availability. If headless/CLI only, mark manual gate `NOT_RUN`; handoff to human team, not a fake pass.
5. Verify G0 account details with lead: exact cutoff/rubric, repo name/visibility, single submission, role assignments. Missing account rubric is a documented residual risk; do not halt bootstrapping solely for inaccessible dashboard. No account credentials requested. Deadline conflict: finish by Nov 29 as precaution.

### 2.2 Toolchain and dependency resolution (normative)

Do not guess current version numbers or use floating `latest` at build time. The approved freeze explicitly defers pins until first build. Resolve once, test, commit exact versions and lockfile. Use public registry only. Current official docs (27 Nov 2026 verification): [Vite getting started](https://vite.dev/guide/) requires Node 20.19+ or 22.12+; [Vite 8 release](https://vite.dev/blog/announcing-vite8.html); [Node release schedule](https://nodejs.org/en/about/previous-releases); [Node 24.22.3 LTS release](https://nodejs.org/en/blog/release/v24.22.3) dated 11 Nov 2026. Node 24 LTS is the chosen major; 24.22.3 is a documented candidate, not a container tag or verified locally installed version. Pick most recent compatible supported 24.x LTS security patch at build time; verify image exists and peer compatibility, capture exact node and npm versions. If pinned 24.x patch unavailable, choose another supported 24.x patch only after security review and record. No odd/current Node or EOL release.

| Component | Constraint / selection | Why |
|---|---|---|
| Node | 24.x supported LTS, exact patch | Vite compatibility, reproducible builder |
| npm | bundled compatible exact version recorded, packageManager field | lockfile integrity |
| React / react-dom | same exact compatible stable 19.x version | reusable UI, no server rendering |
| Vite | stable 8.x with matching `@vitejs/plugin-react` peer | static dist |
| TypeScript | latest stable release compatible with selected plugin and TS ESLint peers; no prerelease | strict type checking |
| Tailwind | v4 stable `tailwindcss` and `@tailwindcss/vite` compatible exact pair | local CSS, no UI framework |
| Vitest / coverage-v8 | matching stable version compatible with Vite; coverage module same exact version | deterministic unit/integration |
| Playwright | stable exact `@playwright/test` | bundled Chromium for deterministic tests only |
| ESLint | stable peer-compatible version; flat config, `@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`, `globals` | lint TS/TSX |
| Prettier | stable exact version | formatting |
| Types | `@types/react`, `@types/react-dom`, `@types/node` compatible with pinned runtime majors | compile checks |
| Nginx | official maintained `nginxinc/nginx-unprivileged` stable Alpine (or official upstream registry equivalent), exact tag + manifest digest | non-root static server at 8080 |

No production dependencies besides React/react-dom; Tailwind compiler is dev dependency; no axios, Express, FastAPI, DB wrapper, Zod unless separately justified later, speech SDK, UI component kit, icon package or date library needed now. Runtime validation is explicit TS checks. No custom model or model download. No browser speech type SDK: define minimal structural interfaces in `src/voice/webSpeechTypes.ts`. Avoid global `any` or bypassing type checking.

Resolution commands (example process; values from actual registry):

```bash
npm config get registry
npm view react@19 version --json
npm view react-dom@19 version --json
npm view vite@8 version engines --json
npm view @vitejs/plugin-react version peerDependencies engines --json
npm view typescript version --json
npm view typescript-eslint version peerDependencies engines --json
npm view @tailwindcss/vite@4 version peerDependencies --json
npm view tailwindcss@4 version --json
npm view vitest version peerDependencies engines --json
npm view @vitest/coverage-v8 version peerDependencies --json
npm view @playwright/test version engines --json
```

For each package use latest **stable** release in constraint with all peers satisfied, verify exact patch from registry and no high/critical exploitable known issue, record chosen versions in `docs/implementation/DEPENDENCY_PINS.md`. For remaining lint/types/prettier packages query `npm view <pkg> version peerDependencies engines --json`. Install exact resolved versions using `npm install --save-exact react@<resolved> react-dom@<same>` and `npm install -D --save-exact <pkg>@<resolved> ...`; the angle-bracket values are documentation placeholders, never commit literal placeholders. Do not use `--force`, `--legacy-peer-deps`, `npm audit fix --force`, unreviewed `npx @latest` scaffolding, private registry or skipped lockfile. If latest chosen peers conflict, choose most recent stable compatible pair, document reason; if compatibility cannot be resolved, stop and report. `npm ls --all`, `npm ci`, lint/type/build must pass. `npm audit --omit=dev` + `npm audit` results reviewed; distinguish actual exploitable runtime issues from tooling findings. Do not declare scan clean if audit network fails.

Resolve multi-architecture **manifest/index** digests for Docker base images with `docker buildx imagetools inspect <exact-tag>`; verify linux/amd64 and linux/arm64 where advertised. If buildx unavailable, inspect official registry or `docker manifest inspect`; record what was verified. Pin `tag@sha256:<actual>` in Dockerfile, not fabricated digest or single-platform ID if claiming multi-arch. Test both only if hardware available; claim one tested architecture otherwise. Record Docker Compose version, image names/digests, package versions, npm registry, lockfile hash and licence notes. Dependabot/security updates only via reviewed PR after regression; no autonomous upgrading at release. Sources: [npm ci](https://docs.npmjs.com/cli/commands/npm-ci/), [npm install](https://docs.npmjs.com/cli/commands/npm-install/), [Tailwind Vite](https://tailwindcss.com/docs/installation/using-vite), [Vitest coverage](https://vitest.dev/guide/coverage.html), [Playwright browser docs](https://playwright.dev/docs/browsers), [unprivileged Nginx](https://github.com/nginx/docker-nginx-unprivileged), [Docker image pinning](https://docs.docker.com/learn/content/enforce-your-container-standards/).

---

## 3. Architecture and repository structure

### 3.1 Phase 01 data flow

```mermaid
flowchart LR
    U[Host Chrome user] --> H[Home / Help / Voice preflight]
    H --> C[Preflight turn owner]
    C --> A[Browser ASR port]
    A --> P[Browser speech provider possibly remote]
    P --> A
    A --> C
    C --> V[Ephemeral transcript and source status]
    H --> S[Fixed synthetic sample / typed text]
    S --> C
    C --> T[Browser TTS port]
    T --> O[OS/browser speech voice]
    O --> T
    T --> C
    H --> Q[Capability summary]
    N[Single Nginx web container] --> H
    C -. no durable record writes .-> D[IndexedDB reserved for Phase 02]
```

Everything except browser-managed speech executes in the host browser. Nginx only serves static assets; it has no access to the microphone, transcripts or IndexedDB. No network requests from application code to AI providers. `SpeechRecognition` can itself use a remote service outside the app fetch path. Do not proxy provider traffic or suppress browser controls. P01 preflight owner is **not** the authoritative agreement session controller. Its single-turn fencing pattern and adapters are reused later; no second domain reducer, no fake records. It is acceptable to keep preflight as Help → Voice check later, but it must never bypass production consent or mutate domain state.

### 3.2 Required files and ownership

```text
zubaan/
  README.md                          # SR: honest startup, voice prerequisites, current stage
  LICENSE                            # Lead: choose MIT for own code if approved; third-party notices
  .gitignore
  .dockerignore
  .npmrc                             # save-exact=true only, no registry token
  .nvmrc                             # exact chosen Node patch
  package.json
  package-lock.json
  index.html
  tsconfig.json
  tsconfig.app.json
  tsconfig.node.json
  vite.config.ts
  eslint.config.js
  .prettierrc.json
  .prettierignore
  vitest.config.ts
  playwright.config.ts
  Dockerfile
  docker-compose.yml
  nginx/default.conf
  .github/
    workflows/ci.yml
    pull_request_template.md
  docs/
    architecture/                    # seven approved files, reviewed for public safety
    implementation/
      PHASE_01_FOUNDATION_AND_VOICE_FEASIBILITY.md
      BASELINE.md
      DEPENDENCY_PINS.md
      PHASE_01_HANDOFF.md
    evaluation/
      phase-01-preflight.md          # actual evidence, no raw transcripts or private identifiers
    release/phase-01-smoke.md
  src/
    main.tsx
    vite-env.d.ts
    styles.css
    app/
      App.tsx
      config.ts
      routes.ts                     # simple in-app HOME/HELP/PREFLIGHT
    domain/
      types.ts                      # shared stable type primitives and Terms only
    voice/
      types.ts                      # normative ports + TurnContext + InputEvent
      webSpeechTypes.ts             # minimal structural browser types
      browserAsr.ts                 # reusable single-turn recognition port
      browserTts.ts                 # reusable speech synthesis port
      turnManager.ts                # preflight owner; token/timer cleanup
      fakeAdapter.ts                # deterministic source SAMPLE or test-only TEXT
    i18n/
      en-IN.ts
      hi-IN.ts
    ui/
      AppShell.tsx
      Home.tsx
      Help.tsx
      VoicePreflight.tsx
      ErrorNotice.tsx
    diagnostics/counters.ts
  tests/
    unit/config.test.ts
    unit/browserAsr.test.ts
    unit/browserTts.test.ts
    unit/turnManager.test.ts
    unit/fakeAdapter.test.ts
    e2e/foundation.spec.ts
    e2e/voice-fallback.spec.ts
    fixtures/phase01-preflight.json
    live-protocol.md
```

No empty placeholder directories pretending modules exist. `src/nlp/`, `src/dialogue/`, `src/persistence/`, `src/export/`, `src/app/sessionController.ts` and the domain reducer/revision engine are Phase 02/03/04. `ledger.ts` not created. No fake test scripts to pass CI. If a module named in this tree can be simpler (e.g., component co-location), do not change shared public types or path without handoff note. Use named exports and absolute import alias only if configured consistently in TS/Vite/test configs; relative imports adequate. Strict dependency direction: UI → turn manager → ports; ports depend on types, never UI or persistence. Fake adapter injected in tests; no query string allowing sample to masquerade as live. No service-worker, caching library, routing library, auth SDK or network SDK.

### 3.3 HTTP interface and Docker-only deployment

| Request | Response | Notes |
|---|---|---|
| GET / | 200 text/html, `Cache-Control: no-cache` or no-store | home accessible without secrets or permission |
| HEAD / | 200 no body | static probe |
| GET /healthz | 200 text/plain exactly `ok\n` | static health only |
| HEAD /healthz | 200 no body | no voice inference |
| GET /assets/<existing fingerprinted asset> | 200, matching JS/CSS MIME, immutable cache | no index fallback |
| GET /assets/missing.js | 404 | no cache immutable on error |
| GET /api/anything | 404 | no actual API |
| POST / or /healthz | 405 or 403 | blocked; no mutation |
| arbitrary unknown path | 404 | no SPA catch-all required; in-app views |

Example: `curl -fsS http://localhost:8080/healthz` prints `ok` and exits 0; curl to `/api/records` gets HTTP 404. No request body or auth tokens. Browser local service APIs defined below; no OpenAPI, JWT, API base URL, secrets, DB passwords or CORS. No reverse proxy to speech engines. No host network, privileged container or Docker socket mount.

### 3.4 Data schema and migration boundary

Phase 01 stores **no user records, raw audio, transcript, consent history or session in durable storage**. The static fictional example is an explicitly labelled sample card, not a record confirmed by real people. In-memory probe resets on reload. User-requested persistent synthetic records are a required Phase 02 deliverable, not a fake seed here. Reserve approved IndexedDB `zubaan-demo` version 1: `meta` keyPath `key` (`control` with epoch and schemaVersion), `records` keyPath `recordId` with nonunique `updatedAt`/`path` indexes, `settings` keyPath `key` (`preferences` with locale). Aggregate schema and migrations in frozen 02 §5.1. Do **not** open/upgrade this DB in Phase 01: a partial version-1 schema would prevent next phase's upgrade handler from running. Capability check is feature presence (`typeof indexedDB !== 'undefined'` with safe try/catch), not storage write proof. No localStorage workaround. No SQL migrations or DB service. Future schema version changes must be explicit; no destructive auto-delete. Phase 02 initializes exact v1 in one upgrade, not a v1→v1 patch. For later seed, construct through domain validation and explicit save or label separate fixture; do not silently seed false approvals. No data migration rollback needed in Phase 01.

---

## 4. Exact configuration and tool commands

### 4.1 `src/app/config.ts`

Use named readonly constants with literal values; no runtime environment variable needed. `BUILD_VERSION` may be a sanitized nonsecret string injected at build from Git; default `dev` for local build or `phase-01` for no Git build context. No secrets prefix. Config validated by tests. Source of date is fixed demo context, not actual calendar inference.

| Constant | Value |
|---|---|
| SYNTHETIC_ONLY | `true` hardcoded |
| ENABLE_LEDGER | `false` hardcoded |
| DEFAULT_LOCALE | `hi-IN` |
| SUPPORTED_LOCALES | readonly `['hi-IN','en-IN']` |
| SCHEMA_VERSION | `1` |
| DEMO_REFERENCE_DATE | `2026-11-27` |
| ASR_START_TIMEOUT_MS | `5000` |
| LISTEN_TIMEOUT_MS | `15000` |
| SILENCE_TIMEOUT_MS | `5000` |
| ASR_DRAIN_TIMEOUT_MS | `3000` |
| TTS_TIMEOUT_MS | `30000` |
| TTS_VOICE_LOAD_TIMEOUT_MS | `2000` |
| MAX_FAILED_ATTEMPTS | `2` |
| PROVIDER_LOW_CONFIDENCE | `0.6` (heuristic only; do not auto-accept or reject based on unvalidated score) |
| MAX_TURN_CHARS | `500` Unicode code points |
| MAX_RECORDS | `100` (reserved future cap) |
| BUILD_VERSION | nonsecret compile-time value or fallback |

`VITE_BUILD_VERSION` is the only optional public compile-time env input if used, bounded `[A-Za-z0-9._-]{1,64}`; invalid fallback `dev`. Do not read unspecified `VITE_*`, create `.env.example` demanding keys, or expose server variables. Docker build ARG `BUILD_VERSION=phase-01` can populate compile-time `VITE_BUILD_VERSION` without Git in context. No run-time environment values needed. If build version passed from Git, use `git rev-parse --short HEAD` at build invocation; judge default still works. App must not expose paths, personal identifiers or secrets in config.

### 4.2 Build and script contracts

`package.json`: `name: zubaan`, `private:true`, `version:0.1.0`, `type:module`, exact `engines.node` selected compatible patch or range restricted to 24, `packageManager:npm@<actual>`. Direct dependencies exact and lock committed. TS strict, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noImplicitReturns`, `noFallthroughCasesInSwitch`, `useUnknownInCatchVariables`, ES2022, DOM/DOM.Iterable, JSX react-jsx, bundler module resolution, `noEmit` on app. Separate node config for build/test config; `tsc` covers both; no `skipLibCheck` abuse to mask own type errors (dependency declaration issue may use documented skip). Vite uses React and Tailwind plugins, `base:'/'`; dev host `127.0.0.1`, strict port 5173; preview local 4173. Use `@import 'tailwindcss'` in styles. No CDN or remote web fonts. Vitest `environment:'node'` for pure adapter tests via injected browser dependencies; E2E browser tests separate. Use explicit test glob to avoid running Playwright suites as Vitest. Add coverage V8 reports for actual modules in this phase; later ≥80% branch target is for domain/parser, not inflated here.

| Script | Command / contract |
|---|---|
| dev | `vite --host 127.0.0.1 --port 5173 --strictPort` |
| build | `tsc -b && vite build` (project references correctly configured, or explicit separate `tsc -p` checks then build) |
| preview | `vite preview --host 127.0.0.1 --port 4173 --strictPort` |
| lint | `eslint . --max-warnings 0` excluding dist/reports/vendor |
| format | `prettier --write` on code/config/test paths, not frozen source docs |
| format:check | `prettier --check` on same paths |
| typecheck | `tsc -b --pretty false` or equivalent complete app/config check |
| test | `vitest run` |
| test:coverage | `vitest run --coverage` |
| test:e2e | `playwright test` |
| eval:synthetic | **not created in this phase**; real evaluator Phase 05, no dummy success script |

No test command may pass with zero tests, ignored failures or `|| true` except nonblocking diagnostics clearly separated. Pin browser binaries via Playwright install corresponding to package lock. CI uses bundled Chromium deterministic only; no pretending browser fake mic is live. Manual Chrome actual test separate. `npm run build` creates static `dist/` with local hashed assets; no API calls on startup. `.prettierignore` excludes lockfile (npm owns), dist, reports, frozen docs. ESLint flat config TS/React hooks, browser/node/test globals scoped appropriately. `npm ci` after lock must not mutate package files. `index.html` title `Zubaan — Speak. Understand. Agree. Track.`, `<html lang="en">` updated to `hi` when UI locale changes, charset UTF-8, responsive viewport. Mount `createRoot` with StrictMode; no mic on component mount.

### 4.3 Docker contract

Implement following shape (values resolved in §2; example is a specification, not a ready Dockerfile with fake digest):

```dockerfile
# syntax=docker/dockerfile:1
FROM node:<verified-24-patch>-bookworm-slim@sha256:<verified-index> AS builder
WORKDIR /app
COPY package.json package-lock.json .npmrc ./
RUN npm ci
COPY index.html tsconfig*.json vite.config.ts ./
COPY src ./src
# COPY public ./public only when that directory exists and is used
ARG BUILD_VERSION=phase-01
ENV VITE_BUILD_VERSION=$BUILD_VERSION
RUN npm run build
FROM nginxinc/nginx-unprivileged:<verified-stable-tag>@sha256:<verified-index> AS runtime
COPY nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 8080
```

If TS project references include configs beyond listed files copy required config explicitly. No `COPY . .` of private docs, secrets, exports or repository history. Verify nonroot UID inherited via `docker compose exec -T web id`; no root switch. Nginx paths and available health binary verified against chosen image. If `wget` unavailable choose `curl` if present; if neither, pick compatible maintained image with a health executable or add only minimal public package at build with licence and pin review (no runtime package install). Use actual available executable, not assumed. Nginx default path `/usr/share/nginx/html`; `listen 8080`; upstream unprivileged main config already has writable temp/PID paths. No user-defined reverse proxy. Minimal compose contract:

```yaml
services:
  web:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "127.0.0.1:8080:8080"
    healthcheck:
      test: ["CMD-SHELL", "wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1"]
      interval: 10s
      timeout: 3s
      retries: 3
      start_period: 10s
```

No obsolete top-level version, profiles, `env_file`, runtime volumes, external network, `depends_on`, model services. May use `security_opt: [no-new-privileges:true]` and `cap_drop: [ALL]` if actual startup verified; read-only filesystem with tmpfs `/tmp` only if tested; do not risk untested flags before deadline. Loopback only. Canonical judge URL `http://localhost:8080`, not phone-to-laptop localhost. Chrome Android secondary only trusted HTTPS / same-device localhost, not LAN HTTP. Optional deployment later.

Nginx config design (review actual headers on **all** response paths; Nginx `add_header` inheritance can change when child location defines any header; use one shared `include` file repeated per location if needed, add to tree/build; do not put secrets in headers):

- `server { listen 8080; server_name _; root /usr/share/nginx/html; index index.html; }`.
- Server-level method guard for GET/HEAD (`if ($request_method !~ ^(GET|HEAD)$) { return 405; }` only simple return; verify actual Nginx config). `/healthz` exact location, `default_type text/plain`, `return 200 "ok\n"`; `/` and `/index.html` exact with `try_files /index.html =404`, no-cache; `/assets/` static try_files `$uri =404`, immutable caching only successful assets; `/api/` returns 404; `/` fallback location `try_files $uri =404` or explicit known public assets only. No directory listings (`autoindex off`), no server tokens, no HTML fallback for API or missing assets.
- Response security baseline: `Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'`; `Permissions-Policy: microphone=(self), camera=(), geolocation=()`; `X-Content-Type-Options: nosniff`; `Referrer-Policy: no-referrer`; `X-Frame-Options: DENY`. Avoid inline styles/scripts and remote assets so CSP remains strict. Verify actual browser speech provider with policy, not by assuming browser internal requests are blocked/allowed. If a policy breaks voice, diagnose actual cause and propose minimal evidence-backed correction; do not wildcard all origins or add `unsafe-eval`, do not disable browser security. If needed, record approved narrow change and re-test. No HSTS on local HTTP.
- No application telemetry or request bodies; access log minimal or off in local synthetic demo. Nginx stdout/stderr errors sanitized. If retaining access logs, paths static only; no transcripts in URLs, no query strings with inputs. Cache index/health no-store where practical. Nginx headers and GET/HEAD tests run on built container, not just Vite.

`.gitignore`: node_modules, dist, coverage, Playwright reports/results/traces, `.env`, `.env.*` (no real env example necessary), `.DS_Store`, editor state, local audio exports (`*.wav`, `*.webm`, `*.mp3`, `*.m4a`), raw logs/diagnostics, temp build info, private docs; avoid ignoring required tracked sanitized reports and lockfile. `.dockerignore`: same plus `.git`, docs, tests if not part of build, recordings, exports, secrets, no `.npmrc` exclusion when known safe config only. Explicit copy whitelist. README documents prerequisites, first pull/build internet, browser/locale voices, exact URL, teardown, source modes, current limitations, no keys, test commands. Do not mark optional local link deployed.

---

## 5. Exact shared contracts and reusable voice ports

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

### 5.3 `webSpeechTypes.ts` — browser API boundary

Define narrow structural interfaces so TypeScript can handle prefixed recognition without assuming DOM typings. Browser factory resolved from `window.SpeechRecognition ?? window.webkitSpeechRecognition` after safely narrowing constructor. Inject factory in unit tests, do not write fake provider on global window in production. Minimal shape: recognition object with `lang:string`, `continuous:boolean`, `interimResults:boolean`, `maxAlternatives:number`; `start()`, `stop()`, `abort()`; nullable `onstart`, `onresult`, `onerror`, `onend`, optional `onspeechstart`, `onaudiostart`, `onaudioend`, `onspeechend`; event result list indexed and length, results `isFinal`, alternatives `transcript`, optional `confidence`; error event `error:string`. Use structural `unknown` narrowing at external boundary, not `as any`. Do not call `getUserMedia()` for an additional audio stream, `MediaRecorder`, WebAudio VAD or recording. Standard `SpeechSynthesis`, `SpeechSynthesisUtterance`, `SpeechSynthesisVoice` DOM typings can be used for TTS. Dependencies injected for tests: recognition factory, secure-context getter, synthesis engine, utterance factory, monotonic timer functions. Real factory creation is side-effect free until explicit `start`.

### 5.4 Browser ASR algorithm — `BrowserAsrAdapter`

Implement as a class or factory returning `AsrAdapter`; choose named exported `class BrowserAsrAdapter` with constructor accepting injectable `RecognitionEnvironment`. The interface may have extra internal read-only diagnostics but do not change port contract. `capabilities()` returns current support + secure context + `provider:'browser-web-speech'` + `localProcessing:'UNKNOWN'`. Never claim offline or local because constructor exists. If insecure or missing constructor, `supported:false` for start; report exact reason separately. `start()` checks context source must LIVE_ASR, no previous active instance, secure context, support; controller has already checked role consent. Return typed error on invalid source/active state. On success a fresh recognition instance, no shared event handlers; set `lang=context.locale`, `continuous=false`, `interimResults=true`, `maxAlternatives=1`, install handlers, call `start()` inside try/catch. A synchronous success means requested, not actually listening. `onstart` emits STARTED. Optional `onaudiostart` only drives actual audio-event indicator if exposed; otherwise show “recognition active”, not fake waveform. Use result callbacks as source of display, not audio intensity. `onspeechstart` or any nonempty interim/final result signals detected activity for silence timer via interim/diagnostic callback; can emit empty INTERIM for speechstart solely as activity if manager distinguishes actual activity from empty string, or use injected callback `onActivity(context)` not a semantic event. Choose `onActivity` callback in constructor to keep event contract unchanged. Activity does not mean acoustic noise level or identity. `onaudioend` does not count as completion. `onend` is completion boundary.

**Final fragment accumulation (AR-02 / T-05a):** maintain `Map<number,{text:string, confidence:number|null}>` for stable finals per instance. Iterate event results from `resultIndex` through `results.length-1`. For each `isFinal`, trim and store first nonempty final at that index; same index repeated unchanged ignored; if provider contradicts an already final index, fail turn with INVALID_INPUT and no final (fail closed rather than silently replace accepted final). Interim may revise repeatedly; reconstruct display-only current interim from non-final result list; emit INTERIM text but never count as semantic final. Ignore events from stale instance ID or aborted flag. Final output is sorted by numeric index, join with single spaces, trim; if empty, error NO_SPEECH. Bound length by Unicode code points (`Array.from(text).length`) to 500; if over, error LIMIT_EXCEEDED, no truncation leading to false approval. A single valid confidence in [0,1] can be exposed as raw provider diagnostic; absent/NaN/out-of-range → null. For multiple finals use minimum valid confidence only when *all* fragments have valid finite values, otherwise null; no claimed calibration. Never apply a threshold in Phase 01. Later NLP may treat constant/uncalibrated scores as unknown. Clear raw strings after turn ends/display clear or cancellation. Never log transcript, send to analytics or persist. On current `onend` without prior terminal failure, emit at most one FINAL followed by ENDED; if no final emit ERROR(NO_SPEECH) then ENDED. No semantic event until current valid end, including when stop requested. `onend` repeated is ignored. On error, mark failed and clear finals, emit ERROR once, continue observing end to release physical resource; manager owns timeout. `abort()` immediately mark canceled and discard finals before native abort; callbacks cannot emit final. `stop()` requests native stop without discarding finals; manager waits max 3 s. Native stop/abort may throw or omit events; handle without crashing and report pending resource cleanup rather than assuming idle. Dispose handlers once terminal end or timeout/quarantine; adapter `abort` on stale events cannot restart. Preserve native `onend` cleanup signal for canceled instance only, never emit semantic FINAL; manager can use ENDED as resource-release acknowledgment even after token invalidated, but no state/data acceptance from stale context. Specific cleanup token/instance comparison described in §6.

Error mapping table (keep messages localized and generic):

| Native event / condition | ErrCode | Retry policy |
|---|---|---|
| Constructor absent, insecure origin, `language-not-supported` | UNSUPPORTED | no automatic retry; choose supported setup/text/sample |
| `not-allowed`, `service-not-allowed`, `NotAllowedError`, `SecurityError` | PERMISSION_DENIED | manual user permission/settings then explicit retry; no spam |
| `audio-capture`, `NotFoundError`, `NotReadableError` | UNSUPPORTED | check mic/device, no repeated automatic call |
| `network` | NETWORK | one deliberate retry then text/sample |
| `no-speech`, `nomatch`, empty final/end | NO_SPEECH | one deliberate shorter utterance retry |
| `aborted` | ABORTED | cancellation expected if user canceled, otherwise error |
| overlapping start/`InvalidStateError` | INVALID_STATE | do not restart; resolve resource gate |
| invalid contradictory final, non-string | INVALID_INPUT | fail closed, retry explicit |
| oversized turn | LIMIT_EXCEEDED | ask short phrase, no partial parse |
| start/listen/drain timeout | TIMEOUT | manager owns timing; disable session if end never arrives |
| unknown provider error | UNSUPPORTED | generic recovery; sanitized error code only |

No `console.log(event)`; browser exceptions caught and mapped, no raw error details in public report. Consent UI says browser may send audio to provider. References: [SpeechRecognition](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition), [resultIndex](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognitionEvent/resultIndex), [stop](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition/stop), [abort](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition/abort), [secure contexts](https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts), [getUserMedia context restrictions](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia).

### 5.5 Browser TTS algorithm — `BrowserTtsAdapter`

Use one synthesis owner for the preflight. `voices()` reads sanitized list from `speechSynthesis.getVoices()`, maps to `VoiceInfo`. Provide `selectVoice(voices,locale):VoiceInfo|null` pure helper. Normalize locale case and separators for comparison only; exact locale match first, then same language prefix (`hi` or `en`); within each group prefer `localService:true`, then default flag, then stable lexical voiceURI (ties name/lang). Do not select English for Hindi; do not imply en-US is Indian accent. If fallback same-language nonexact locale, display actual selected voice locale. Empty list: await `voiceschanged` or 2 s watchdog, check again, unsubscribe in all exit paths; do not call speak on blank voice. Voice loading may require user gesture; preflight allows explicit retry. If missing after wait, `TTS_UNAVAILABLE`. `speak` validates locale, nonempty 1–500 Unicode code points reviewed text, no HTML or SSML; constructs `SpeechSynthesisUtterance` with chosen actual voice/lang, rate 0.9, pitch 1, volume 1. Do not speak raw user transcript in this phase; fixed synthetic prompt only, avoiding echo/external exposure. `speak` returns promise success only when current native `onend` occurs and token valid at adapter-level operation ID; manager also checks all effect fields. `onerror` returns TTS_UNAVAILABLE, no false playback. Cancel invalidates local operation before native `cancel()`, settles pending promise once as ABORTED, removes handlers and timers. Watchdog 30 s includes actual speech after voice selection (voice lookup ≤2 s separately). If timeout cancel and report TIMEOUT; check `speaking` and `pending` idle before starting ASR. Bounded idle wait after cancellation ≤3 s; if still speaking/pending or idle unknown, quarantine further voice for session until user explicitly restarts and idle confirmed. Avoid false overlap. No automatic `resume()` on hidden tab. `speechSynthesis` unavailable → text only with explicit label. Consent notice covers possible remote TTS processing even when app has no backend; actual `localService` is diagnostic, not privacy guarantee. No TTS API key. [SpeechSynthesis](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis), [voiceschanged](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis/voiceschanged_event), [SpeechSynthesisVoice](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisVoice).

### 5.6 Deterministic adapter and source discipline — `fakeAdapter.ts`

`FakeAsrAdapter` implements the same port for tests and explicit SAMPLE preflight. Constructor takes a finite ordered event script/fake scheduler (or fixed fixture chosen by ID for production sample path); no browser constructor invocation, never opens mic. `start` only accepts context `SAMPLE` or test-only `TEXT`, rejects LIVE_ASR. Emits STARTED/INTERIM/FINAL/ENDED under controlled scheduler; UI never labels fake STARTED as listening, display “sample input running”. Cancel clears pending timers; intentional stale test callbacks can be delivered via test stub, not production. `FakeTtsAdapter` test-only result simulates delivery event but label in harness “MOCK_TTS” in report, no audible claim. Production sample mode may optionally play the fixed prompt via **real** TTS if user separately opts in; still source SAMPLE, not live speech. Production text/sample input may bypass fake ASR through same controller `submitText`/`runSample` final handling, no need to artificially animate capture. All sample buttons use fixture IDs, immutable string; no simulated confidence or audio waveform. Text and sample should work without any browser speech provider after assets load. No forced audio or keys. No LLM, NLP model or semantic extraction in this phase; provider abstractions for ASR/TTS only. Later NLP consumes `InputEvent` once validated; no direct adapter→state approval.

---

## 6. Preflight turn manager — lifecycle and safety

### 6.1 State model and dependencies

Implement one `createPreflightTurnManager(deps): PreflightTurnManager` in `voice/turnManager.ts`, with pure snapshot access/subscription and effect owner. This is a local probe state manager, not the frozen full `sessionController`. Use no Redux/XState. Later controller reuses adapter ports and lifecycle/fencing pattern. If moving logic, do not weaken tests or introduce duplicate mic owners. Create once per mounted preflight screen/session, dispose on leave. React effect subscribes/cleans only; never start ASR/TTS on mount or StrictMode replay. Stable manager creation via ref/useState lazy initializer must not attach device listeners until deliberate actions; effect cleanup disposes only that subscription/instance lifecycle; ensure StrictMode re-setup creates viable manager without double effects (e.g. UI owner creates manager on explicit entry gesture; subscription cleanup removes subscription; screen exit/dispose event from owner; visibility listener setup/cleanup idempotent). Test development remount. No automatic resume on focus/visibility.

```ts
type PreflightStatus = 'IDLE'|'STARTING'|'LISTENING'|'DRAINING'|'PROCESSING'|
  'SPEAKING'|'ERROR'|'CANCELLED';
type PreflightSnapshot = Readonly<{
  status:PreflightStatus; locale:Locale; micConsent:boolean; ttsConsent:boolean;
  source:Source|null; interim:string; final:string|null; confidence:number|null;
  error:ErrCode|null; attempts:number; asrQuarantined:boolean; ttsQuarantined:boolean;
  canStartMic:boolean; canPlayPrompt:boolean; canSubmitFallback:boolean;
  voicePlayed:boolean; chosenVoice:VoiceInfo|null;
}>;
interface PreflightTurnManager {
  snapshot():PreflightSnapshot;
  subscribe(listener:()=>void):()=>void;
  selectLocale(locale:Locale):Result<void>;
  grantMicConsent():Result<void>;
  grantTtsConsent():Result<void>;
  withdrawConsent():void;
  beginMic():Result<void>;
  finishMic():void;
  cancel():void;
  submitText(text:string):Result<void>;
  runSample(fixtureId:string):Result<void>;
  playPrompt():Promise<Result<void>>;
  clear():void;
  restart():Result<void>;
  dispose():void;
}
```

Dependency injection: `asr:AsrAdapter`, `tts:TtsAdapter`, `newId:()=>UUID`, `isSecure:()=>boolean`, `cryptoAvailable:()=>boolean`, `now:()=>number` (monotonic), timer set/clear functions, `speechIdle:()=>boolean` based on actual adapter status and synthesis `speaking/pending` (unknown false), `selectedVoice:()=>VoiceInfo|null`, fixture map and fixed reviewed prompts. Avoid exposing setter to UI. `canStartMic` derived from consent, crypto/secure capability, provider support, not quarantined, no active resources, attempts<2. `canPlayPrompt` derived from TTS consent/idle, not quarantined and no ASR pending. `canSubmitFallback` only if valid local context, no active resource/turn; on blocked resource explicitly allow text/sample after cancellation/quarantine once no new speech will start, with visible degraded label; no need to start another device. `selectLocale` invalidates active turn, clears prior transcript, resets attempts/consents for the new context (fresh deliberate consent); no role change within this probe. `grantMicConsent` and `grantTtsConsent` only called from separate clearly labelled deliberate buttons after notice; no persisted consent; both default false. `withdrawConsent` invalidates/cancels and clears all transcript and flags. `clear` cancels, clears display, not a DB reset. `restart` creates a fresh session with consent false, resets failure count only when resource idle confirmed; if stuck show browser refresh/close guidance, do not assume mic idle. `dispose` increments generation, cancels both resources, clears timers, listeners and raw strings. Use explicit `sessionId`, generation monotonically increments within session, fresh turn UUID each action. Externally injected events always validated against controller state; no role/digest/user data mutation.

### 6.2 Transitions

```mermaid
stateDiagram-v2
    [*] --> IDLE
    IDLE --> STARTING: explicit mic + consent
    STARTING --> LISTENING: native start
    STARTING --> DRAINING: startup timeout/cancel cleanup
    LISTENING --> DRAINING: Finish or max listen
    LISTENING --> PROCESSING: valid native end + final
    DRAINING --> PROCESSING: valid native end + final
    PROCESSING --> IDLE: one final accepted for probe
    IDLE --> PROCESSING: explicit text/sample
    IDLE --> SPEAKING: separate play prompt + consent
    SPEAKING --> IDLE: current successful end
    STARTING --> ERROR: start rejected
    LISTENING --> ERROR: provider error
    DRAINING --> ERROR: no final or drain timeout
    SPEAKING --> ERROR: unavailable/timeout
    ERROR --> IDLE: explicit retry / fallback
    STARTING --> CANCELLED: cancel/hide
    LISTENING --> CANCELLED: cancel/hide
    DRAINING --> CANCELLED: cancel/hide
    SPEAKING --> CANCELLED: cancel/hide
    CANCELLED --> IDLE: release observed or text-only quarantine
```

Stable state includes UI status and separate resource gate. Diagram is simplified; error/cancel do not imply resource release. Mandatory transition table:

| Action / event | Preconditions | State / effect |
|---|---|---|
| beginMic | IDLE/ERROR with no active resource; consent; capability; attempts <2 | fresh context LIVE_ASR, clear display, STARTING, install 5 s watchdog, request ASR |
| STARTED | current context, STARTING | clear start timer, LISTENING, 15 s max and 5 s no-activity timer |
| activity/interim | same context, LISTENING or DRAINING | display only, clear silence timer if meaningful; max timer remains |
| finishMic | LISTENING or STARTING where stop valid | DRAINING, clear listen/start timer, call stop once, drain watchdog 3 s |
| no activity 5 s | current LISTENING and no speech/interim | fail NO_SPEECH, invalidate turn, abort, drain release tracking |
| maximum listen 15 s | current LISTENING | call stop once, DRAINING; valid end within 3 s can produce final |
| FINAL | current token, emitted after native end by adapter; `isFinal=true`; no prior failure | buffer once in manager; validate 1–500 chars and source; await paired ENDED; no data action yet |
| ENDED | current active instance/context, no failure/cancel | release resource, consume buffered valid final once, PROCESSING then IDLE, reset attempts; if no final fail NO_SPEECH |
| ERROR | active instance, first failure | invalidate semantic token, display mapped error, increment attempts once, abort if needed, await native ENDED/3 s release watchdog; ERROR no new mic until idle |
| watchdog start/drain | current timer | fail TIMEOUT once, invalidate before abort; if no native end during cleanup, quarantine ASR for session; no partial output |
| playPrompt | IDLE/ERROR, current opt-in, no ASR resource, synthesis idle | fresh READBACK effect token, SPEAKING; current promise result only, mark `voicePlayed` true only on success; error fallback text |
| cancel / visibility hidden / locale change / leave | any state | invalidate generation first, clear semantic output/current timers, abort/cancel, retain release tracking, CANCELLED then ready only when safe or text-only quarantined |
| submitText / runSample | no pending semantic effect; context valid | fresh source TEXT/SAMPLE, one validated final, no ASR or TTS unless separate play; PROCESSING→IDLE |
| restart | explicit, resource idle confirmed | new session/turn sequence, no inherited consent; otherwise guide reload |

Timers: one start, listen, silence, drain, TTS watchdog (adapter owns TTS timeout), cleanup wait. Timer callbacks capture context/operation ID, compare before mutation. When start fails synchronously no live resource if never requested; otherwise wait release. Avoid two nested drain timers increasing beyond documented max: finish max 3 s; if expires abort and quarantine immediately, keep release cleanup event only; no new mic in that session even if delayed end observed. Start timeout: abort and wait at most 3 s for resource release, quarantine if no end. Same for user cancel, provider error, hidden. A late ENDED may clear resource bookkeeping only if it matches exact original instance release token; it can never restore old active token or trigger FINAL/decision. Do not let a different turn's `ENDED` release a current instance. Adapter abort retains native end observer long enough to signal cleanup; ignore every other late callback. If end never arrives, remove callbacks after watchdog, leave quarantined state; no new voice until explicit restart after verifying native idle or refresh. Do not report “mic off” solely because UI canceled. `speechIdle` combines real synthesis pending/speaking and ASR resource status. Text fallback may proceed after quarantine without creating new voice resources; advise closing tab if mic indicator stays on. This is not a secure enforcement of physical microphone hardware; use browser's own indicator/permission controls.

Retry counts: initial attempt + one explicit retry per same probe prompt; no automatic start. On two total failures disable normal mic retry and display fallback + restart instructions. Permission/insecure/unsupported errors immediately suggest settings/fallback, no permission loop. User cancellation does not increment failed attempt, but no automatic restart. Successful final resets counter. A locale change or explicit new session resets counter, never reopens mic. TTS failure separate from ASR count; one explicit retry or locale choice, then text, no repeated automatic speech. The TTS success result is a delivery event, not proof someone heard or understood. Phase 01 has no readback acceptance/role decisions; later review context uses exact tokens and separate checks. No final financial action can be generated here.

### 6.3 Error message keys

Centralized dictionary `i18n/en-IN.ts`, `hi-IN.ts`. Implement exact key set for errors used by phase: `voice.unsupported`, `voice.permissionDenied`, `voice.network`, `voice.noSpeech`, `voice.timeout`, `voice.ttsUnavailable`, `voice.aborted`, `voice.invalidState`, `voice.limit`, `voice.invalidInput`, `voice.noConsent`, `voice.staleTurn`. Additional keys `voice.quarantined`, `voice.insecure`, `voice.cryptoUnavailable` for capability text. Avoid raw exception strings. `Result.messageKey` matches dictionary. English examples: “Microphone permission is blocked. Enable it in Chrome or use typed/sample input.”; “The speech service did not respond. Try one shorter phrase, or use text.”; “Hindi speech output is not available on this device. Read the text or change language.”; “The browser did not release the voice turn. No new microphone session will be started here; close or reload the tab if the browser indicator remains on.” Hindi translations authored clearly, check with available team member; if no native review report unverified localization. Never translate names or amounts silently.

### 6.4 Diagnostics and ephemeral data

`diagnostics/counters.ts` pure/in-memory `CounterName` union: `micRequested`, `micStarted`, `liveFinal`, `sampleFinal`, `textFinal`, `providerError`, `timeout`, `cancelled`, `ttsRequested`, `ttsCompleted`, `ttsFailed`, `staleIgnored`. `increment(name)` and `snapshot()` returns new read-only counts; `reset()` clears. Store no audio, raw transcript, alias, full context ID, device fingerprint, network address or error stack. Timings aggregate only: start→started, end-of-speech/finish→final (label exact available reference), TTS request→end; use monotonic clock; do not report provider SLA. No analytics/remote logging. Preflight evidence report may include tested synthetic phrase IDs and coarse error classifications, not raw captured transcript; private local notes not committed. Do not claim raw audio never leaves device; only app does not retain it.

---

## 7. User experience and accessibility contracts

### 7.1 Home / help / preflight views

Use `routes.ts` union `'HOME'|'HELP'|'PREFLIGHT'`, in-app state. Home visible first with no async block, no keys, no mic permission popup, no authentication. No disabled fake “saved records” button implying feature works. Main card clearly marked “Synthetic example — not an agreement” and stage indicator “Phase 01 — voice feasibility”. Later phases replace this stage label, not now. `Home` shows brand, brief value statement, demo reference date labelled fixed, `Check voice setup` primary button, `How it works` secondary. Example terms from approved canonical conversation: Raju / Suresh ji, painting, 3 days, start 7 Dec 2026, ₹700 per day, ₹2,100 planned total if all days completed, ₹500 **proposed** advance (not received), due 13 Dec 2026. Static text fixture only, no `RecordAggregate`, no actual calculation claims except illustrative known values. Source SAMPLE. Use no real names beyond fictional aliases. `Help` lists Chrome desktop localhost, possible provider network, voice availability, synthetic-only, no legal/identity/secure vault claims, no runtime keys, text/sample path, current missing agreement functions. Show build version and actual secure context / ASR constructor / synthesis / IndexedDB feature status; do not report DB ready or live availability based on constructor.

`VoicePreflight`: role label “Worker role — fictional test, not verified identity”; language buttons Hindi / English (explicit selected locale; initial hi-IN). Consent notice before enabling mic, separate speech output consent. Show current status, actual transcript when final, interim display, source label, clear/fallback/stop controls. Prompt is fixed: English `Three days of painting at seven hundred rupees per day. Planned total: two thousand one hundred rupees. Five hundred rupees is a proposed advance, not a payment received.`; Hindi `तीन दिन पेंटिंग का काम, सात सौ रुपये प्रति दिन। तीनों दिन काम होने पर कुल दो हजार एक सौ रुपये। पाँच सौ रुपये का अग्रिम प्रस्ताव है, मिला हुआ भुगतान नहीं।` Text shown even if TTS unavailable; label “Reviewed synthetic playback prompt, not a transcript interpretation.” TTS only after deliberate Play and consent. No automatic readback from unvalidated raw input. Probe checks provider ability, not semantic comprehension; real product prompts implemented later.

| UI element | Interaction contract |
|---|---|
| Consent notice | Plain language both locales, no prechecked opt-in; `Allow microphone for this check`, `Allow spoken playback`, `Use text/sample instead`, `Withdraw` |
| Voice control | `Start speaking` in IDLE; `Finish speaking` requests drain; `Cancel` aborts; disable new mic while actual resource active; distinct error labels |
| Transcript panel | `aria-live=polite` status not every partial character; escaped plain text; interim label; final source LIVE_ASR only actual; no misleading waveform |
| Fallback textbox | label + length 500 code points, submit deliberate, invalid blank/oversized fails; source TEXT; no autocomplete on sensitive input; fictional only |
| Sample buttons | known fixed utterance IDs, same final validation, badge SAMPLE; no mic icon suggesting actual capture |
| Playback | show fixed prompt, actual locale/voice and localService diagnostic; explicit Play, Cancel; completed only after current end |
| Clear/exit | invalidate turn, wipe in-memory transcript, reset consent on leave; no record created |
| Capability panel | feature availability vs tested status, actual device/browser instructions; “not tested” where unknown |

Consent copy (English): “Use fictional information only. If you choose microphone input, your browser may send audio to its speech provider. Spoken playback may send prompt text to a browser or operating-system provider. Zubaan does not store raw audio or this test transcript. You can stop, clear or use typed/sample input. This check does not create an agreement or verify identity.” Equivalent Hindi notice: `केवल काल्पनिक जानकारी बोलें। माइक्रोफ़ोन चुनने पर आपका ब्राउज़र आवाज़ अपने स्पीच प्रदाता को भेज सकता है। बोलकर सुनाने की सुविधा में पाठ ब्राउज़र या ऑपरेटिंग सिस्टम के प्रदाता तक जा सकता है। ज़ुबान इस जाँच की आवाज़ या प्रतिलेख को सहेजता नहीं है। आप रोक सकते हैं, मिटा सकते हैं या लिखकर/नमूना चुनकर आगे बढ़ सकते हैं। इससे समझौता नहीं बनता और पहचान सत्यापित नहीं होती।` Check pronunciation with team; don't claim field-tested Hindi.

### 7.2 Design tokens

Use approved colors: background #F8FAFC, white surfaces, primary ink #17212E, secondary #46576A, teal #0B6257 / hover #084D46, warning #8A4B08 on pale amber, danger #9F2525, borders #CBD5E1. Text ≥16px, spoken prompt ≥20px, amounts ≥24px, line-height 1.5, 4/8/12/16/24/32 spacing, 8–12px radii. System font stack with available Devanagari fallback (no network font), premium simple visual hierarchy, no stock imagery, animated waveform, AI gradients or decorative badge clutter. Source/state indicated by text not color alone. Mobile single column at ≤480; desktop max 960–1120; no horizontal scrolling 320 px. Header, main landmark, skip link, keyboard focus visible, all critical controls ≥44 CSS px, accessible name and status messages; role/locale label updates and `lang` on localized regions. Respect reduced motion, zoom 200%, no autoplay. Avoid simultaneous TTS and screen reader duplicate auto-output; user chooses playback. Check at widths 320/360/768/1280 and keyboard navigation. WCAG 2.2 AA-oriented contrast targets 4.5:1 normal text, do not claim certification. [WCAG 2.2](https://www.w3.org/TR/WCAG22/).

---

## 8. Execution plan — tasks in dependency order

Do not advance if prerequisite fails without documenting and escalating. Tasks scoped so two owners can work without overwriting common files. Every task has evidence. `docs/implementation/PHASE_01_HANDOFF.md` is updated at end, not fictional plan marked done.

| Task | Owner | Actions / files | Required evidence |
|---|---|---|---|
| 01-A | Both | Verify docs/approval, repo and G0, assign SR/PV, baseline file hashes, branch | actual status/commit, requirements record, risks |
| 01-B | SR | Resolve versions, package files, tsconfig/Vite/Tailwind/lint/format/unit config, `domain/types.ts`, `voice/types.ts` shared contracts | lockfile, exact pin record, npm ci/build/typecheck |
| 01-C | PV | After shared ports agreed, run early browser capability spike using Vite dev origin and actual fictional utterances; implement browser adapter + tests | actual outcome, not fake; note failure and recovery |
| 01-D | SR | Static app shell/help/fixture, Nginx+Docker+health, no remote assets; wire build/port | actual HTTP/headers/nonroot checks, warm load time |
| 01-E | PV | Implement TTS, manager, source-labelled fallback, consent and probe UI, cleanup, i18n | unit tests and actual probe, no audio stored |
| 01-F | Both | Integrate App, feature/capability display, automated E2E, provider failures, accessibility and no-network text/sample | tests, screenshot synthetic, no secret, no fake status |
| 01-G | SR | CI baseline and security/dependency review, run on built origin and clean clone if available | test logs, GitHub check if actual remote, sanitized report |
| 01-H | PV/Both | Manual preflight with real Chrome on Docker host; report tested locale/voice/latency, roleplay no data; review and gate | phase-01-preflight.md, stop/go decision |
| 01-I | Both | PR, peer review, resolve changes, squash merge if approved; handoff | PR URL or local status truth, tested commit, remaining blockers |

Time-saving: SR owns config/build/docs; PV owns `voice/*`, `i18n/*`, `VoicePreflight`; coordinate `app/App.tsx` integration. If working in separate checkouts, branch `feat/phase-01-foundation-voice-feasibility` is integration target; short sub-branch `feat/phase-01-speech-probe` may merge through reviewed PR into phase branch after type commit; no parallel rewrites of common schema. If only Claude works sequentially, use one branch and commits below. Don't build API, storage or complete NLP early under guise of feasibility. Once dev-origin mic works, repeat actual built CSP/headers; dev success not enough.

---

## 9. Test and evaluation specification

### 9.1 Deterministic fixture schema

`tests/fixtures/phase01-preflight.json` contains synthetic test utterances and **human scoring oracles for the early probe only**, not the eventual semantic parser benchmark. Fixture array elements: `{id:string, category:'HI'|'EN'|'MIXED', locale:'hi-IN'|'en-IN', text:string, requiredFacts:string[], purpose:string}`. IDs unique, category counts exact. `requiredFacts` are descriptions reviewed by human, not a regex oracle. They must not be fed to ASR or used to substitute recognition results. For public sample chips use P01-L01/L05/L09 only, copying canonical fixture text into a static typed sample map; production and test fixture text match. Use these exact phrases or record a reviewed spelling correction *before* the run. All sample actions must retain SAMPLE provenance. Text shown below is intended script (read aloud naturally), not a guaranteed output transcript. Hindi script or Roman Hindi spelling variation is acceptable for human review where meaning unambiguous; actual parser normalization is next phase.

| ID | Category / locale | Intended spoken phrase | Required meaning for preliminary human check |
|---|---|---|---|
| P01-L01 | HI / hi-IN | तीन दिन पेंटिंग, सात सौ रुपये रोज़। | 3 days, ₹700/day |
| P01-L02 | HI / hi-IN | पाँच सौ रुपये अग्रिम देने का प्रस्ताव है। | ₹500 proposed, not received |
| P01-L03 | HI / hi-IN | सात दिसंबर से काम शुरू होगा। | 7 December start |
| P01-L04 | HI / hi-IN | रविवार नहीं, शनिवार तक भुगतान चाहिए। | Saturday instead of Sunday |
| P01-L05 | EN / en-IN | Three days of painting at seven hundred rupees per day. | 3 days, ₹700/day |
| P01-L06 | EN / en-IN | The advance is five hundred, but it has not been paid. | ₹500 not paid |
| P01-L07 | EN / en-IN | Start on seventh December and pay by thirteenth December. | 7 Dec start, 13 Dec due |
| P01-L08 | EN / en-IN | I want seven hundred for each day, not for the whole job. | ₹700 daily, not total |
| P01-L09 | MIXED / hi-IN | Teen din painting, saat sau roz, paanch sau advance. | 3 days, ₹700/day, ₹500 advance amount |
| P01-L10 | MIXED / hi-IN | Payment Sunday nahi, Saturday tak chahiye. | Saturday correction, not Sunday |
| P01-L11 | MIXED / en-IN | Seven hundred per day, teen din kaam. | ₹700/day, 3 days |
| P01-L12 | MIXED / hi-IN | Advance abhi mila nahi, five hundred ka proposal hai. | ₹500 proposed and not received |

`P01-L09` has no unambiguous received/proposed status in the phrase; never infer status in later parser. This probe only checks amount presence. Dates require explicit year/anchor in real semantic flow; probe only checks spoken day/month. Hindi-English code-switching is a tested subset, not general language detection. Fixed locale per turn, explicit language choice. Two speakers each attempt six assigned phrases (one speaker each odd/even ID; alternate order to avoid one category owned by one speaker). Record only case ID, speaker pseudonym A/B, selected locale, provider start/end outcome, all required facts human judged intact yes/no, error category, elapsed ms, whether heard TTS; no raw captured transcript/audio. If no second consenting speaker, mark sample size actual and early gate incomplete. These 12 preliminary attempts are separate from the 40-utterance final live protocol and 60 synthetic fixture cases; don't double count. No actual work negotiations.

### 9.2 Early human feasibility gate (G1-preflight, not final G1)

Do after minimal dev spike and repeat on Docker origin. The report should record which environment results refer to; final gate evidence only on built `http://localhost:8080`. Procedure:

1. Fresh browser profile, Chrome stable desktop, real default mic/speaker. Open home, verify no permission prompt; go to preflight. Record OS/browser version, CPU class, network type, permission initial state, selected language, actual `SpeechRecognition` constructor and TTS voices. No account IDs/device serials.
2. Attempt start without MIC consent: no API call; grant, click start, speak actual phrase. Use Finish once if browser not auto-ending; wait for real current final. Do not use sample input to rescue a live attempt; record failed row. User may retry for exploratory troubleshooting but first attempt stays in report.
3. Run all 12 utterances with planned locale and two speakers; log all attempts. For an intact fact, wording/script variation okay but monetary amount, time unit and negation must be semantically intact; partial missing/incorrect → not fully intact. This is coarse human feasibility, not WER or slot extraction. Repeat after guided short turns if necessary, preserving original run as separate report.
4. Play fixed Hindi prompt and fixed English prompt through actual browser TTS after opt-in, confirm audible with correct unit/amount distinction; record actual voice name/lang/localService and result, not just `onend`. Same-language fallback locale allowed if intelligible, disclose exact locale. Missing Hindi TTS is a real blocker, not pass using English or text. Verify no new mic while speaking. Try cancel mid utterance, confirm no success label. Check permission denial on safe browser profile, no auto re-request. Test hide/return and provider failure (offline only after assets loaded; do not claim all offline browsers fail). Text/sample still works with explicit source, no audio claims.
5. Record warm page timing and 12 probe timings; provider durations separate from startup. For observed test report row use `PASS`, `FAIL`, `NOT_RUN`, never infer live success from E2E. If browser CLI tool cannot physically speak/hear, instruct lead to run and attach sanitized outcome; do not use audio-file injection or fake mic flags for live gate.

Internal early success condition: all 12 attempted; at least 9/12 have all listed facts intact and at least 3/4 per category, at least one genuine final in each selected locale, both reviewed fixed prompts actually audible/intelligible, cancellation/denial/no overlap verified and fallback functional. These are **new Phase 01 feasibility targets**, intentionally conservative go/no-go for selecting an approach; not the final product's NFR-03 metrics and not official judging criteria. Passing does not prove full bilingual NLP. Final G1 still requires 40 real attempts (12 hi, 12 en, 16 mixed), 80% first-pass critical-slot EM, 95% completed post-repair, 80% all-attempt post-repair and 80% valid completion, zero silent wrong commitments, actual full two-participant conversation. The phase does not waive those.

If preflight fails: check correct origin/permissions, OS device, Chrome provider availability/network, shorter deliberate phrases, explicit locale, exact speech support and same-language TTS. At most one explicit retry per prompt; preserve results. No provider key, cloud account, random model download, VPN/bypassing provider restrictions, auto-mic or fake success. If still fails after budget, preserve shell and deterministic path; mark `VOICE_BLOCKED` and escalate to lead for narrower tested language/alternate approved adapter decision. A tested local ASR fallback would require separate ADR, hardware/licence/model/download/latency proof and no mandatory heavy image; not implemented here. If only manual test unavailable, `WAITING_FOR_HUMAN_PREFLIGHT` not ready for live progression. Independent domain work can be planned with lead on deterministic path but no claim of full Phase 01 completion or launch. No silent scope change.

### 9.3 Unit and E2E test matrix (minimum mandatory cases)

Every test must exercise actual production module contract or explicit test double with named expected oracle; not merely snapshot. Use fake timers and deterministic ID injection for timing. Native mock interfaces model callbacks without microphone; explicit tests include late events even after handler removal via captured callback. Test native stop/abort call counts and resource gates. Tests below define minimum, add cases for actual defects without scope creep. No raw audio fixtures. `P01-*` are additive phase test IDs, not replacement for final T IDs.

| ID | Files | Setup → expected | Trace |
|---|---|---|---|
| P01-01 | config.test | config values, ledger false, synthetic true, env invalid → safe fallback | FR-01, NFR-11 |
| P01-02 | foundation.spec | clean home before permission, sample card label, visible help and preflight | T-01 subset |
| P01-03 | turnManager.test | begin without consent → NO_CONSENT; native factory not invoked | T-03 |
| P01-04 | browserAsr.test | unsupported constructor or insecure context → error, no start | T-14a |
| P01-05 | browserAsr.test | start returns request, then native onstart → STARTED only then | T-05 |
| P01-06 | browserAsr.test | interim A then B → no final; final index 0, index 1 and repeat index 1 → one joined final at end, then ENDED | T-05a |
| P01-07 | browserAsr.test | conflicting final at same index → INVALID_INPUT, no FINAL | T-05a |
| P01-08 | browserAsr.test | stop once, native final/end → consume once; duplicate end ignored | T-05a |
| P01-09 | browserAsr.test / turnManager.test | final buffered then cancel before end; later callbacks → no final shown | T-05a |
| P01-10 | browserAsr.test | end without final → NO_SPEECH; invalid/absent confidence → null; valid confidence raw only | T-14, T-06 future |
| P01-11 | browserAsr.test | 501 Unicode code points → LIMIT_EXCEEDED, no truncation; 500 valid → accepted | T-14 |
| P01-12 | browserAsr.test | error mapping permission, network, audio capture, unsupported language, unknown → exact codes, no exception/log | T-14 |
| P01-13 | turnManager.test | start callback missing at 5s → TIMEOUT; no end after cleanup 3s → quarantine | T-05a/14 |
| P01-14 | turnManager.test | no meaningful activity at 5s → fail/abort; activity clears silence but 15s max still stops | T-14 |
| P01-15 | turnManager.test | finish + no end at 3s → quarantine, no partial output, no new mic | T-05a/14 |
| P01-16 | turnManager.test | cancel/locale/hide/dispose → old FINAL ignored; old ENDED only releases matching resource, never newer | T-05/05a |
| P01-17 | turnManager.test | start twice, mic while TTS pending or TTS while ASR draining → rejected, no overlapping starts | T-05a |
| P01-18 | turnManager.test | two failed turns → fallback, no auto retry; explicit successful final resets counter | T-14 |
| P01-19 | browserTts.test | exact locale + local preference; same-language fallback; no Hindi voice → unavailable; empty list then voiceschanged resolves | T-14a |
| P01-20 | browserTts.test | voice load timeout 2s and speech watchdog 30s; interrupted output/error/cancel not delivered; stale end ignored | T-05a/14 |
| P01-21 | turnManager.test | TTS consent required; only current onend sets voicePlayed; cancel pending synthesis and block until idle/quarantine | T-03/14 |
| P01-22 | fakeAdapter.test | SAMPLE accepted, test-only TEXT allowed, LIVE_ASR rejected; no native constructor/permission | T-02/15 |
| P01-23 | voice-fallback.spec | text/sample same validation path, labels distinct, no TTS auto; offline after loaded assets still works | T-02 subset |
| P01-24 | voice-fallback.spec | injection text `<img src=x onerror=alert(1)>` shown escaped; no HTML execution or network input URL | T-15 |
| P01-25 | turnManager.test / foundation.spec | strict-mode mount/leave/reenter, no provider effect on mount; cleanup no duplicate listeners, clear resets transcript/consent | T-03/05/15 |
| P01-26 | foundation.spec | viewport 320/360/768/1280, accessible names/keyboard focus, no clipped buttons; browser fallback support checked | NFR-07 |
| P01-27 | Docker smoke | health exact body, home assets load, unknown API/assets 404, POST blocked, headers, nonroot, no env | T-01/16a |
| P01-28 | security review | no persistent probe DB/localStorage, no raw audio, no provider keys, no remote asset fetch | T-15 subset |
| P01-29 | manual live report | all actual 12 phrases, audible hi/en prompts, actual consent/cancel, no sample counted | G1-preflight only |

Implementation detail for E2E: use Playwright `webServer` to run built `npm run preview` at 4173 for normal deterministic tests, `reuseExistingServer:!CI` only if exact port; avoid reuse of arbitrary old app in CI. Use `baseURL` configurable **test-only** via `E2E_BASE_URL` (default `http://localhost:4173`), skip webServer if target is explicit Docker origin; no build env dependency. CI checks bundled Chromium; no real provider needed. Test fake input directly via public sample button, not an exposed debug API. For capability-specific fake/denied behavior inject stub in test context or unit harness; do not ship hidden privileged query routes. Docker E2E run `E2E_BASE_URL=http://localhost:8080 npm run test:e2e` after successful compose; on PowerShell `$env:E2E_BASE_URL='http://localhost:8080'; npm run test:e2e; Remove-Item Env:E2E_BASE_URL`. `npm run test:e2e` should work after `npm run build`; README states dependency. `playwright.config.ts` can make webServer command `npm run preview`, avoid rebuild races. Use `npx playwright install chromium` from lock-pinned local CLI (`npm exec -- playwright install chromium` equivalent). CI Ubuntu `npx playwright install --with-deps chromium` if runner allows. Report screenshots/traces only synthetic and no real transcript; default screenshot on failure, trace retain-on-failure, short artifact retention. No mock coverage called live accuracy.

### 9.4 Verification commands (execute, record actual exit codes)

Linux/macOS/WSL Bash (on Windows PowerShell use equivalents, `curl.exe` not alias):

```bash
node --version
npm --version
git status --short
npm ci
npm ls --all
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run test:coverage
npm run build
npx playwright install chromium
npm run test:e2e
npm audit --omit=dev
npm audit
docker compose config --quiet
docker compose up --build -d
# poll /healthz with bounded timeout; do not use --wait on unsupported Compose
for i in $(seq 1 30); do
  if curl -fsS http://localhost:8080/healthz >/dev/null; then break; fi
  sleep 2
done
curl -fsS http://localhost:8080/healthz
curl -fsS http://localhost:8080/ > /tmp/zubaan-home.html
curl -sSI http://localhost:8080/
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:8080/api/anything
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:8080/assets/missing.js
curl -s -X POST -o /dev/null -w '%{http_code}\n' http://localhost:8080/
docker compose ps
docker compose exec -T web id
docker compose exec -T web nginx -t
E2E_BASE_URL=http://localhost:8080 npm run test:e2e
# human Chrome preflight now, before teardown
# docker compose logs --no-color web only if inspected/sanitized
# expected P01 smoke complete only with verified statuses and browser rendering
docker compose down
```

Health loop must ultimately fail if final curl fails; use `set -e` in CI script and actual assert on expected response. Check exact health bytes (e.g., Node buffer equals `Buffer.from('ok\n')`); status-only checks insufficient. Verify JS/CSS URLs from index load by Playwright, no console CSP/asset errors. Use `docker compose up --build` foreground as **judge command** and check in separate terminal; detached smoke commands do not change required startup. If port 8080 occupied, report process/ask lead to free port; do not silently change canonical judge mapping. `docker compose down` without `-v`; no destructive global prune or browser profile deletion. Warm home usable target ≤3 s on reference laptop; capture Playwright timing from navigation to visible header/help CTA plus manual environment. First pull/build separate. No DB latency test until actual DB exists. No `npm run eval:synthetic` until later phase.

### 9.5 CI configuration contract

`.github/workflows/ci.yml`: trigger `pull_request` to main and `push` to main, optional manual dispatch. Read-only `permissions: contents: read`; no secrets or cloud credentials. Concurrency cancel older runs per workflow/ref. Ubuntu runner (`ubuntu-24.04` or verified available supported stable label; document actual selection). Use official `actions/checkout`, `actions/setup-node`, `actions/upload-artifact` if needed; resolve verified stable release commit SHA from official repository, pin full SHA with version comment; don't invent action SHAs or use unreviewed third-party actions. Node from `.nvmrc` exact; npm cache downloads keyed by lock. Job `quality` runs `npm ci`, lint, format:check, typecheck, test, coverage, build, audit review. Job `browser-docker` (can be sequential in same job to save setup) installs pinned Playwright Chromium + OS deps, tests built preview, compose config, builds single service, bounded health + exact HTTP/headers checks, runs E2E against Docker origin. Teardown `if: always()` / shell trap. Use timeout-minutes 15–20 per job. Upload only sanitized synthetic test artifacts (retention 3 days), no `node_modules`, no raw voice, `.env`, profile directories, private logs. No live test provider in CI. Do not use `pull_request_target` or secrets for untrusted fork PRs. Avoid fail-on-audit for irrelevant unreviewed dev advisory without triage, but record actual audit exit and review; any exploitable high/critical unresolved issue blocks merge/release. If remote not available, locally run exact checks and report `CI_NOT_RUN`; do not mark remote check green. Final coverage threshold on domain/parser not yet applicable. No placeholder CI jobs or `continue-on-error` on required tests.

---

## 10. Security, privacy, and operational constraints

| Risk | Control in Phase 01 | Test / residual |
|---|---|---|
| Microphone starts without consent | deliberate per-session consent + click, no mount effects | P01-03/25; browser OS permission separate |
| ASR remote audio / TTS remote text | explicit both notices, synthetic-only, fixed prompt, no provider credentials | P01-21/29; provider external behavior not audited |
| False source or playback | source tied to actual port/context, TTS onend only, audible manual check separate | P01-06/20/22/23 |
| Late callbacks or resource overlap | turn/context/generation fences + resource release watchdog, quarantine | P01-09/13/15/16/17 |
| Shared-device coercion / identity | fictional role, no identity claim, no saved private record yet | P01-28; future field use still unsafe |
| Malicious transcript/input | React escaped text, length cap, no innerHTML or arbitrary eval | P01-24 |
| Insecure origin | home/help and sample explanation, block real session/crypto | P01-04/14a |
| Key leakage or secret dependence | explicit Docker copy, no env/remote calls, dependency review, scan tracked files | P01-27/28 |
| Dependency/registry outage | exact pins and lock, initial network disclosed, no runtime download | documented build failures, no SLA |
| Health misrepresents live ASR | `/healthz` static only; capability and human test separate | P01-27/29 |
| Port conflict / wrong origin | fixed localhost URL, no automatic public bind | smoke and README |

Authentication/authorization: no account or server; preflight consent and context are local UI/domain guard, not security authentication. No JWT, RBAC or API auth layer fabricated. No government integration or real payment. Input validation applies to sample IDs, locale, context, text length, known error codes, secure-context feature availability. All UI output escaped; no dangerous HTML, unsafe eval, executable dynamic strings, file uploads or remote URLs. No service worker. Data retention: raw text only in memory until clear/leave/reload, interim overwritten; native provider may retain according to its policies, no claim about deletion of provider copies. No raw audio stored, exported, sent by app or committed. No persisted consent/settings until Phase 02. No local storage encryption promise. No user-submitted screenshots, audio or actual names in public repo; docs inspected/redacted with lead before public push. CI reports restricted to synthetic test input; actual spoken phrases are synthetic, but don't publish raw recognition outputs/audio. Public repository code count must be meaningful authored source, not generated code/lockfile/vendor/blank padding; track at final release, do not artificially meet 300 in this phase. If credential leak found, stop, rotate via owner, remove from history with approved procedure; do not merely delete current file or push secret.

Operational recovery: missing voice → show explicit text/sample, provider retry once; insecure origin → exact localhost guidance; stuck mic → quarantine/no automatic resume, browser close/reload and permission instructions; registry unavailable → preserve errors, no unverified dependencies; container unhealthy → inspect `docker compose logs web`, check port/config, no global reset; rollback to verified commit. No production observability or SLA; numeric in-memory diagnostics only. No actual pilot in Round 2.

---

## 11. Git, PR and release workflow

### 11.1 Branch and meaningful commits

Start from latest approved `main` after `git fetch` and `git pull --ff-only` when configured and safe. Use `git switch -c feat/phase-01-foundation-voice-feasibility`. In empty repo commit reviewed architecture docs baseline on main (`docs(architecture): add approved v1.1 baseline`) only after checking public safety; then branch. If main does not exist, resolve repo owner branch policy before proceeding. If working on other files don't modify them. Never force push or auto publish private material. Stage explicit paths, inspect diff and tests before each commit. No artificial commit count requirement. Suggested sequence (adapt to actual file changes while preserving meaningful scope):

1. `chore(toolchain): pin compatible Node and frontend dependencies`
2. `feat(shell): add synthetic home and capability help`
3. `build(docker): serve keyless static application with health check`
4. `feat(voice): add fenced browser recognition and playback ports`
5. `feat(preflight): add consent and labelled text sample recovery`
6. `test(voice): cover fragment drain timeout and cancellation`
7. `ci(quality): verify static build and Docker browser smoke`
8. `docs(phase-01): record dependency pins and preflight evidence`

Never commit failing test evidence as passed. Commit coherent changes with tests where relevant; actual number may differ. No `git add .` without reviewing staged files. If remote unavailable, keep local branch and record not pushed. On actual approved public repo use `git push -u origin feat/phase-01-foundation-voice-feasibility`; repository visibility verified without login by teammate before final submission, not assumed from push. No account secret asked in chat or stored. If `gh` is available and authenticated, create PR only when lead authorizes remote action; otherwise provide ready PR title/body and request teammate to open. Do not merge without peer approval and green applicable checks. No deployment/release tag in Phase 01. Do not tag final v0.1.0 or claim ready for judges.

### 11.2 PR contract

Title: `feat(foundation): establish keyless startup and voice feasibility`.

PR body template:

```markdown
## Scope / why
Phase 01 only; FR-01/02/03/12/13/14 partial trace; no agreement engine, database write or payment module.
## Baseline
v1.1 approved documents; baseline hash record; commit/branch.
## Changes
Actual files, dependencies, ports, static routes, consent/provenance.
## Verification
Commands, exit codes, P01 case status, CI URL if real, Docker smoke, human preflight report.
## Privacy & security
Synthetic only; remote ASR/TTS notice; no audio/secret/real worker info; audit/licence results.
## Compatibility / limitations
Tested OS, Chrome, actual language/voices, provider dependence, untested devices, no complete G1.
## Risks / blockers
Exact failures and resolution, no hidden waivers.
## Rollback
Previous main commit; revert squash commit if needed, no DB migration in P01.
## Reviewer checklist
- [ ] Scope and baseline aligned
- [ ] Keyless startup and HTTP smoke verified
- [ ] No provider or source deception
- [ ] Consent, cancellation and no overlap tests green
- [ ] Actual human preflight evidence reviewed (or explicit blocker, not complete)
- [ ] Dependency/security review and no secrets
- [ ] Handoff complete
```

Reviewer other team member (PV reviews SR build and privacy; SR reviews PV voice contracts). Required evidence actual test logs, no fake results. If all phase gates pass, squash merge into `main` with Conventional Commit title and retain PR history. Prefer branch protection requiring peer review/CI if available; manual enforcement for hackathon repo documented. Rebase own branch only if conflict, rerun checks. If preflight not run/failed, PR may be opened draft and foundation code reviewed, but not mark phase complete or merge as approved ready without lead explicit decision; record distinction between infrastructure readiness and voice blocker. If lead chooses merge foundation while live risk open, record exception and next phase prerequisite remains unresolved. No self-approval of high-risk state changes.

### 11.3 Rollback

Before merge, keep branch and revert specific commit or restore only own newly introduced files after review; never discard team work. After merge, revert squash commit via separate `fix/phase-01-rollback` PR (`git revert <actual-squash-sha>`), rebuild matching static assets, rerun health and relevant tests. Do not reset/force-push main. Previous main may be docs-only, so note rollback restores baseline, not working app. Phase 01 has no durable DB schema/data mutation; no migration reversal. Browser consent/transcripts in memory lost on reload by design. If native voice stuck, stop/close tab; no background task. Container rollback `docker compose down` then rebuild from previous verified commit; do not remove unrelated images/volumes or prune system. Record actual rollback evidence if performed; otherwise procedure only. No post-submission changes under this phase.

---

## 12. Acceptance criteria, Definition of Done and handoff

### 12.1 Acceptance gate matrix

| Gate | Acceptance condition | Evidence / initial state |
|---|---|---|
| P01-G0 | approved v1.1 baseline copied/reviewed, scope and owners aligned, cutoff verified or discrepancy recorded | baseline, G0 note / NOT RUN |
| P01-GA | exact dependencies/pins/lock; npm ci reproducible, strict build/lint/format/tests | pins, actual logs / NOT RUN |
| P01-GB | root Compose keyless main/health, nonroot, API/assets status and headers; local browser shell accessible | smoke report / NOT RUN |
| P01-GC | consent, state/timer/resource and source tests P01-03–25 pass; no automatic microphone/synthesis | test report / NOT RUN |
| P01-GD | manual G1-preflight 12 actual attempts, thresholds and both audible locales met; actual Docker origin | `phase-01-preflight.md` / NOT RUN |
| P01-GE | no external paid keys, no stored transcript/audio, clear fallback and known limitations, security review | security checklist / NOT RUN |
| P01-GF | CI applicable checks green (or remote missing explicit), peer review and handoff | PR/commit/check URLs as available / NOT RUN |

Given–When–Then examples:
- Given an anonymous clone without `.env`, when `docker compose up --build` runs with network for first install, then main screen and help display at localhost:8080 and `/healthz` says `ok\n`, without prompting for a paid API credential.
- Given microphone permission unavailable, when user chooses the voice check, then a clear status appears and typed/sample input runs without claiming live recognition.
- Given valid MIC consent and actual current speech, when native final fragments and end arrive, then exactly one transcript appears as LIVE_ASR; it is not a parsed agreement, not accepted or stored.
- Given canceled turn, when delayed final/end arrives, then no transcript/semantic update from the canceled token, and no new voice until safe release or quarantine.
- Given Hindi voice missing, when playback is requested, then text remains and TTS_UNAVAILABLE is explicit; no English substituted silently or “voice played” claim.
- Given source SAMPLE, when sample is chosen, then output retains SAMPLE even if separately audible synthetic prompt plays; no mic starts.

### 12.2 Definition of Done

All mandatory acceptance conditions passed with actual evidence, not theoretical success. Code review done; tests and smoke passed; repo root runnable keylessly; no untracked secrets or generated padding; exact tool versions and images recorded; consent and source labels tested; actual G1-preflight passed on reference environment; explicit failures reported; no scope creep. Source docs unchanged except approved copy/redaction notes. No real worker data. All new modules have clear responsibility and typed ports, no duplicate domain definitions. Phase 01 does not certify full G1, final G4/G5/G6, final accuracy or production safety. If unable to test Docker or real speech, deliver actual partial foundation with `BLOCKED`/`NOT_RUN` status and stop at handoff, do not claim complete. Lead approval required to proceed to next implementation phase. No automatic feature expansion or new documentation phases generated by Claude.

### 12.3 Handoff artifact exact contents

Create `docs/implementation/PHASE_01_HANDOFF.md` with:

- Phase name, date, status `READY_FOR_PHASE_02` / `WAITING_FOR_HUMAN_PREFLIGHT` / `VOICE_BLOCKED` / `FOUNDATION_BLOCKED`; tested commit SHA, branch and PR URL if real, merge status, lead decision if exception.
- Baseline docs/sha256, deviations and unresolved conflicts; actual directory tree and exported signatures, no invented work.
- Node/npm exact, package lock SHA, Docker image digests, registry/network requirements, actual tested Chrome/OS, selected TTS voices/locale/localService, no identifiers. Build command/port and known limitations.
- P01-01–29 rows: status PASS/FAIL/NOT_RUN, command, observed summary, sanitized evidence reference. Full G1 benchmark remains NOT_RUN; no synthetic-as-live.
- Actual speech preflight table, first pass numbers by locale, all-attempt count, missing facts/error categories, follow-up. Do not include actual transcript/audio. Note Hindi reviewed or not.
- CI results, dependency/security review, public repo verification status, remaining person-hours estimate and next gate.
- Phase 02 integration contracts: reuse `domain/types.ts` and `voice/types.ts`; P01 preflight is not domain acceptance; DB version 1 untouched; static sample not stored; no direct ASR-to-approval; implement real deterministic agreement vertical slice and persistent synthetic records according to frozen 02/03, not a second state engine. No ledger route/flag activation. No need to invent API/backend. List unimplemented P0 requirements explicitly.
- Rollback reference, previous main SHA, known issues, PR reviewer and next-step request. Stop after this phase.

`docs/evaluation/phase-01-preflight.md` row schema: case ID, run ID (`dev-spike`, `docker-reference`, `guided-retest`), speaker A/B, locale, source=LIVE_ASR, actual started yes/no, final yes/no, all listed facts intact yes/no, error code/category, time ms (or unknown), observations sanitized. TTS rows: locale requested, actual voice/lang/localService, audible yes/no, prompt understood by team yes/no or unknown, elapsed ms. Report totals with denominators, never infer from successful rows only. `docs/release/phase-01-smoke.md` records all commands/status, HTTP outputs, Docker UID/health, browser load and actual asset checks, environment and limitations. No external publication/submission claim.

---

## 13. Official technical reference register

Checked current official documentation during preparation; runtime pins and service/device availability are still implementation evidence. Use links for exact API behavior, not inference of actual provider SLA.

| Topic | Official documentation |
|---|---|
| Node LTS schedule | https://nodejs.org/en/about/previous-releases |
| Candidate Node 24.22.3 LTS | https://nodejs.org/en/blog/release/v24.22.3 |
| Vite runtime requirements | https://vite.dev/guide/ |
| Vite 8 | https://vite.dev/blog/announcing-vite8.html |
| React StrictMode | https://react.dev/reference/react/StrictMode |
| Tailwind Vite integration | https://tailwindcss.com/docs/installation/using-vite |
| npm lockfile reproducibility | https://docs.npmjs.com/cli/commands/npm-ci/ |
| npm exact dependency install | https://docs.npmjs.com/cli/commands/npm-install/ |
| Vitest coverage | https://vitest.dev/guide/coverage.html |
| Playwright browsers | https://playwright.dev/docs/browsers |
| Chrome recognition API support and dependency | https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition |
| Recognition result indexing | https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognitionEvent/resultIndex |
| Stop vs abort | https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition/stop ; https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition/abort |
| Voice availability | https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis ; https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis/voiceschanged_event |
| Secure context and mic | https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts ; https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia |
| Web Crypto | https://developer.mozilla.org/en-US/docs/Web/API/Crypto |
| Docker Compose build/start | https://docs.docker.com/reference/compose-file/build/ ; https://docs.docker.com/reference/cli/docker/compose/up/ |
| Non-root Nginx | https://github.com/nginx/docker-nginx-unprivileged |
| Image pinning | https://docs.docker.com/learn/content/enforce-your-container-standards/ |
| Accessibility | https://www.w3.org/TR/WCAG22/ |
| Hackathon | https://hackos.scaler.com/wispr/ (supplied dashboard/requirements control latest account deadline) |

---

## 14. Independently executable Claude Code prompt

**Usage:** place this Markdown file in the repository (or give its contents to Claude Code). If possible also place the approved seven revised documents in `docs/architecture/`. The prompt below directs Claude to implement Phase 01 only; all exact contracts and tests are above in the same file. No other generated phase file is required. Do not copy the Markdown examples with unresolved version placeholders into executable Docker/package files. The lead has approved architecture v1.1; this phase is implementation permission when handed to Claude, not permission to submit or do unrelated phases.

```text
You are the senior implementation engineer for Zubaan, Code Blooded's Scaler × Wispr Flow Round 2 project. Implement exactly PHASE_01_FOUNDATION_AND_VOICE_FEASIBILITY.md, using that entire file (sections 0–14) as an executable specification. Do not implement any later phase or change the approved product. Work in the existing repository root; preserve unrelated code and user changes. The approved architecture freeze v1.1 and normative amended sections are authoritative. Read them if supplied; if not supplied, use the complete Phase 01 contracts in this file, document unavailable baseline source copies, and do not fabricate source hashes.

CONTEXT: Zubaan is a worker-first voice-native work-understanding prototype, initial scope short daily-rate informal jobs. Final P0 must eventually support real voice, semantic correction, comprehension repair, exact-version separate role decisions and a saved portable record. Phase 01 is only keyless shell + real speech feasibility and reusable ports. It must not pretend to parse, confirm or persist an agreement. No real worker data, raw audio retention, government integration, legal signature/identity claims, payment ledger, backend, DB migrations, auth, LLM, cloud SDK, local model download, optional hosting or unrelated feature. P1 is deferred. No secret API key required. Account cutoff supplied Nov 30 23:59 IST; aim readiness Nov 29; verify discrepancy with lead. Do not submit or create final release tag.

1. Inspect repository and git state; confirm approved baseline, toolchain, public-safety review, scope, owners and time. Do not overwrite existing changes, reset user branches or guess remote. If fresh repo initialize main and baseline docs after review. Branch feat/phase-01-foundation-voice-feasibility from safe current main. Preserve docs. Record baseline hashes and actual environment; missing authenticated rubric is a residual risk, not a reason to fabricate criteria.
2. Resolve dependencies exactly by §2: Node supported 24 LTS, React 19, Vite 8, Tailwind 4, compatible TS/Vitest/Playwright/lint/format. Query official registry/peer metadata; choose stable compatible patches, save exact, commit lockfile/.nvmrc and actual packageManager; pin real Node and unprivileged Nginx image tag + manifest digest, verify health binary. Do not use floating tags, npm force flags, pretend digests or install unrelated packages. Verify npm ci, npm ls, audits and licenses. Document exact pins and actual limitations.
3. Create files and tree in §3.2 and config/scripts §4. Use strict TS, React, local CSS, Vite. Main screen renders with fictional sample card and Help, no mic on mount, no keys, no fabricated saved record. Source SAMPLE on fixture. Preserve secure-context and IndexedDB/crypto capability distinction. No DB open or upgrade in Phase 01 (future exact zubaan-demo v1 schema reserved). No localStorage or persistence of probe; later phase creates actual synthetic records. No fake eval script. No remote fonts/assets, no server API.
4. Implement static Nginx Dockerfile and root docker-compose.yml: one unprivileged web service, localhost 8080, /healthz exact ok newline, /api/* and missing assets 404, GET/HEAD only, no env_file, no secrets, no volumes, no model. Apply and test actual CSP/Permissions-Policy/security headers; no wildcard relaxation. Startup command docker compose up --build must work. Health is static not mic readiness. README documents host Chrome, first install network, provider-dependent runtime, actual port, fallback and stage limits.
5. Implement exact stable types and ASR/TTS ports in §5, no second Role/Source or context schema. Use real browser SpeechRecognition (prefixed support), explicit selected locale, fresh instance per turn; no microphone on mount, no extra media stream. Accumulate indexed finals, no interim semantic output, one final at current native end, stop vs abort distinct, invalid/conflicting fragment and oversized/empty input fail closed. Error mapping, confidence null for invalid, no heuristic acceptance. TTS exact/same-language selection, prefer local, bounded voice loading and speech timeout, explicit consent, only fixed reviewed prompt, no speaking raw transcript. Never replace Hindi with English silently. Fake adapter source SAMPLE or test-only TEXT only; no production path labels fake input LIVE_ASR.
6. Implement one preflight turn manager §6: immutable context/effect tokens, generation invalidation first, session/turn UUIDs, context field equality, resource-release guard, bounded timers, quarantine on missing end, no overlapping speech, no auto retry/restart, no stale callbacks, cleanup on cancel/hide/exit/locale, typed errors and in-memory counters. Distinguish recognition requested/active/audio event, text/sample and TTS. Respect actual release status; no fake mic-off or playback success. No agreement state mutation or approvals. Apply UX/accessibility §7: fictional example, bilingual clear consent notice includes remote ASR audio and possible remote TTS text, source labels, controls keyboard accessible, fixed prompt, typed/sample path, no fake waveform. Use only reviewed text; no unsafe HTML. Implement Phase 01 only.
7. Execute tasks in §8 order (parallel SR/PV only with shared contracts agreed). Add minimum P01-01–29 tests §9, deterministic units/mocks and E2E. Test actual built app, not only Vite. Set up CI as specified with verified official action pins, no secrets, no fake green checks. Run exact commands and record real exits, statuses, failures, security review. Use fake timers/test adapters in automated tests; don't represent injected transcripts as microphone evidence. npm run eval:synthetic is later, not a fake no-op now.
8. Run G1-preflight on actual desktop branded Chrome and Docker origin if actual physical mic/speaker/user available. Use the 12 synthetic phrase fixture IDs and protocol in §9.2; two consenting team members, each category four attempts, actual mic and audible both languages. Do not assume browser constructor or fake mic proves live. If unable to physically run, create protocol/report with NOT_RUN and WAITING_FOR_HUMAN_PREFLIGHT; tell lead exactly how to execute. If fails after bounded troubleshooting, mark VOICE_BLOCKED, preserve deterministic shell and report. Do not use sample mode to replace actual attempt; preserve first-pass data and do not change final 40-attempt G1 requirement or acceptance thresholds. No raw captured transcript/audio committed.
9. Review security §10 and Git workflow §11. Commit meaningful changes with Conventional Commits, review staged files for secrets/PII, no code padding. PR with scope, tests, exact actual evidence, limits, risks and rollback. Only push/PR when approved and configured; no invented URL or remote success. Do not merge without peer approval and green applicable checks; if blocked leave draft/ask lead. No force-push main. Document rollback, not destructive changes.
10. Create exact handoff files §12 with real PASS/FAIL/NOT_RUN, status and next prerequisites, actual versions and commands, unresolved blockers. Check Definition of Done; do not mark ready if actual voice test, Docker or safety gates unavailable. Provide concise completion report: files changed, test results, Docker startup command, actual live evidence, PR/commit status, limitations and next phase dependency. STOP after Phase 01. Do not generate/implement Phase 02, ledger, dashboards, evaluation benchmark runner, final release, pitch deck or submission. Wait for lead approval.

Always prioritize a working, honest, maintainable foundation over breadth. Never fabricate benchmark results, dependency pins, test output, role confirmation, provider capability or real users. If blocked, provide partial working code and exact remaining work rather than guessing. Read this full specification before coding; all essential Phase 01 behavior is prescribed here. Ask the lead only for genuine external authorization or unresolved blocking conflict, not for ordinary implementation decisions already specified.
```

---

**Phase 01 document complete.** Actual application implementation, dependency resolution, microphone testing, Docker execution, Git operations and approvals occur when the lead gives this file to Claude Code. No runtime test has been executed by the document author. The proposed phase split, 12-utterance early gate, exact toolchain families and file-level implementation details are new planning decisions made to implement the approved freeze; the lead may review them before execution. Later phases will build upon actual handoff results, not assumed success.
