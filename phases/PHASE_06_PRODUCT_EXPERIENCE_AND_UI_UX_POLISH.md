# ZUBAAN — PHASE 06: Product Experience & UI/UX Polish

**Document baseline:** approved Architecture Freeze v1.1 | **Team:** Code Blooded | **Track:** Livelihoods and small businesses | **Status:** implementation specification, not executed software.

**Predecessor:** Phase 05 completed and reviewed. **Branch:** `feat/phase-06-product-experience-polish`. **Scope trace:** T-03/07/08/09/10/11/12/13/14/15/16.

This standalone phase document includes normative contracts, precise tasks, test oracles, release boundaries and a complete Claude Code prompt. Read all sections and appendices before implementation. It assumes the preceding phase repository exists, not a blank repo. The phase plan is approved for documentation; execution and merge remain subject to actual gate evidence. The optional payment lifecycle is deliberately deferred by the approved freeze; it is not missing from the product roadmap.

## 1. Objective and prerequisite gates

Polish the working P0 product into a credible, mobile-first, voice-native prototype, without changing the agreed architecture or expanding scope. This phase consumes the verified P04/P05 engine, source labels, evaluation results and exact state contracts. It must not create fake screens, additional dashboards, or alternate paths that bypass domain guards. P06 starts only after the full vertical slice works and all critical safety issues have been addressed; an unmet real-speech gate remains a blocker and is escalated, not hidden by UI changes. Budget 3–4 person-hours, PV UI and copy, SR regression/print/accessibility. If time tight, prioritize clarity, accessibility, role/date/amount correctness and demo rehearsal over ornamentation. Feature freeze Nov 29 noon or earlier; retain final 6–8 working hours for release assets. P1 remains deferred, no interactive simulated ledger. No new dependency unless justified and explicitly reviewed.

## 2. File-level changes and interface preservation

| File | Required changes |
|---|---|
| `src/styles.css` | CSS custom properties/tokens, mobile layout, focus, reduced motion, print stylesheet, high contrast |
| `src/ui/AppShell.tsx`, `Home.tsx`, `Help.tsx` | product identity, navigation, capabilities, keyless instructions, actual sample label, no fake stats |
| `src/ui/Conversation.tsx`, `Review.tsx` | reusable step panels by controller state, prompt/role/mic, patch/check/decision/save and safe exit |
| `src/ui/RoleTurnHeader.tsx`, `MicControl.tsx`, `PromptPanel.tsx`, `TermsCard.tsx`, `PatchPreview.tsx`, `DecisionPanel.tsx`, `SafetyExit.tsx`, `TranscriptPanel.tsx` | extract reusable presentation only if needed; no domain state or provider logic; each exports a typed component |
| `src/ui/Records.tsx`, `Record.tsx`, `ExportPreview.tsx`, `Settings.tsx`, `ErrorNotice.tsx` | read-only history, exact digest, local data controls, error/retry guidance, print/dialog accessibility |
| `src/i18n/en-IN.ts`, `hi-IN.ts`, `src/dialogue/prompts.ts` | review material copy, pronunciation/units/dates, equal semantic meaning; do not change notice semantics without approval |
| `src/app/App.tsx`, `routes.ts` | keep existing state routes; guarded navigation during active turn, controlled focus and no auto mic |
| `tests/e2e/{accessibility,product-experience}.spec.ts` | keyboard/focus, width, screen semantics, role/source/exit, no false saved claims |
| `tests/unit/prompts.test.ts` | translation key and exact terms interpolation, currency/date/advance checks |
| `docs/evaluation/UX_CHECKLIST.md`, `docs/release/DEMO_REHEARSAL.md`, `docs/implementation/PHASE_06_HANDOFF.md` | actual visual/accessibility review and rehearsal results, limitations |

Do not change `Terms`, `Revision`, `Decision`, DB version or provider ports; no new migration, network endpoint or env. Only fix correctness defects via reviewed targeted regression. Presentation uses immutable controller `snapshot` and typed callbacks, never direct dispatch of ACCEPT, mutation, hashing, repository writes or fake provider events. Prefer co-location over component explosion. Existing route enum remains; S02–S11 are stages/subviews rather than 10 independent routes. Browser back/route exit cancels active resources, explicit discard confirmation for unsaved flow; saved list read-only. No persisted draft or automatic resume.

## 3. Design system and component contracts

Use frozen visual palette and spacing from Appendix A: surface #F8FAFC, white cards, ink #17212E, muted #46576A, deep teal #0B6257, hover #084D46, border #CBD5E1, warning #8A4B08, error #9F2525. System fonts and Devanagari fallback; no remote fonts, heavy imagery or new icon dependency required. If local icon assets used, verify license and pair with visible text. Aim calm, premium civic/work-product style: strong hierarchy, simple single dominant action, no generic gradient/superfluous badges. Body ≥16px, prompt ≥20px, key amount 24–32px, line-height 1.5, 4/8/12/16/24/32 spacing, radius 8–12px. Touch targets ≥44px; main mic ≥56px. Desktop 960–1120 max width with terms panel; mobile one column, at 320px no horizontal overflow. Reduce motion, never fake waveform or audio intensity. Use semantic button, label, main, nav, dialog, `aria-live=polite`, alerts for actionable errors; do not announce every interim token or duplicate TTS. Focus moves to prompt heading on stage change when appropriate, not while user typing. Dialog focus trap, Escape cancel, focus restoration. Use `lang=hi`/`en` on localized prompt and document language where appropriate. Contrast check actual rendered pairs WCAG 2.2 AA-oriented, no certification. 200% zoom and keyboard-only controls.

| Component props (contract) | Rendering / callback rule |
|---|---|
| `RoleTurnHeader({role,locale,revisionNo,sourceSummary,synthetic})` | explicit self-declared role label, source text; no verified identity icon |
| `MicControl({status,canStart,canFinish,canCancel,disabledReason,onStart,onFinish,onCancel})` | state from controller; disabled during speaking/draining; Finish stop, Cancel abort |
| `PromptPanel({text,locale,deliveryState,onReplay,onUseText})` | delivery success only from controller; visible prompt always; manual TEXT acknowledgement separate |
| `TranscriptPanel({interim,final,source})` | actual interim provisional; final labelled; sample exact text; no persistent raw transcript |
| `TermsCard({terms:Partial<Terms>,plannedTotalPaise:number|null,revisionNo})` | unknown explicitly unknown, proposed ≠ paid, canonical date and unit, no calculation duplicated in UI |
| `PatchPreview({diff,returnState,onConfirm,onCancel})` | exact old→new fields and prior approval warning; no mutation before confirm |
| `DecisionPanel({roleStatuses,revisionNo,digest,canDecide,onAccept,onDecline,onChange})` | only current decisions, historical separate, check ≠ assent |
| `SafetyExit({canSavePersonal,onStop,onDiscard,onPersonal})` | always visible in active flow, no forced yes, personal fork fresh review |
| `ExportPreview({snapshot,verification,onDownload,onPrint,onCancel})` | same snapshot both outputs, explicit export consent, no auto share |

All callbacks are semantic intent requests to controller, not state setters. Props exact type references from previous phase; `sourceSummary` derived from record and never selected by UI. Keep raw recognition state ephemeral and clear on role exit. Do not use “private” without local-only warning; no secure vault, legal guarantee, payment transfer or wage recovery claim. Demo-only banner and source labels visible on every screen and export. P1 route hidden/absent; no disabled fake ledger screens. Home offers fictional sample and live microphone; sample buttons run real pipeline not a static success story. Persist only on actual save. Existing saved synthetic records survive reload; reset clears them and does not reseed.

## 4. Screen-by-screen implementation and copy verification

Follow full S01–S16 map in Appendix A. Minimal path:

- Home: compact wordmark, one-line value, “Start with voice”, language choice, “Try sample (simulated input)”, “My records”, Help. Capability status explicitly checks browser support, does not equate container health to mic. No auto permission.
- Consent: provider notice before actual speech, fictional aliases only, separate role opt-ins and explicit stop. Text path available. No forced consent.
- Conversation/clarify: main prompt, active role/locale, mic actual state, interim transcript, current known/unknown terms. Show one question at time; repeat, text/sample, cancel. Help concise and accessible.
- Readback: show work, absolute start and due date, days, per-day rate, planned total and proposed advance; replay. Explicit TEXT delivery if speech failed, separate personal confirm. No hidden checkbox or accept shortcut.
- Path/handover: personal vs shared voluntary; worker authorizes sharing current terms first; hirer joins deliberately, own locale/consent. Previous turn invalidated; no private worker data on shared review screen beyond explicitly shared terms.
- Check: targeted rate unit, not grade. “Maybe I was unclear” repair prompt. Display explanation and one retry; if unresolved, offer safe personal/discard. Match does not check acceptance.
- Patch: show only changed keys with old/new absolute date or amount, unchanged terms accessible. Explicit confirm/cancel; no-op/cancel preserves valid old decisions; material change resets both approvals. Warning not punitive.
- Decision/save: active role and current revision digest, separate accept/decline/change; statuses pending/role accepted/declined, both only with validated same version. Final save deliberate worker consent, pending indicator and actual IDB completion. Failed save unsaved and retry exact command or discard.
- Records/detail: local-only, fictional path label, date/device time, exact terms, history and sources, no edits to saved P0 record. Delete confirmation. Export preview exact retained snapshot and caveats, JSON/print selectable.
- Settings/help: tested browser, actual build version, language/provider guidance, reset local data, note exported/provider copies not deleted. No controls disable safety. P01 preflight reachable.

Verify Hindi prompts by actual team speaker, meaning equivalent to English. Include absolute calendar year, unit/day vs total, proposed advance not received; no machine translation that changes financial meaning. `Intl.NumberFormat('en-IN'/'hi-IN',{style:'currency',currency:'INR'})` for display using integer paise formatted as decimal; no float arithmetic for committed values. TTS uses reviewed phrases/actual selected voice, never claims Hindi if unavailable. Native-script TTS text, Roman helper optional. Notice includes audio recognition AND text synthesis external processing. User control over replay; no auto listening or fake mic state. Error messages map finite keys and recovery options, avoid technical stack traces.

## 5. Integration and accessibility testing

| Test / trace | Oracle |
|---|---|
| P06-01 T-16 NFR-07 | widths 320/360/768/1280, 200% zoom, no clipping, no overlay hiding stop/save |
| P06-02 | keyboard-only home→sample→check→patch→save→record/export; focus visible and order predictable |
| P06-03 | screen-reader accessible names, role change and error announcement; dialog Escape and focus return |
| P06-04 T-03/05a | finish vs cancel, no mic while TTS/drain, consent and active role visible |
| P06-05 T-08/11 | wrong rate unit repair, separate decision, no accidental default acceptance |
| P06-06 T-07a | actual diff/date, no-op/cancel retains unchanged decision; new revision displays both pending |
| P06-07 T-09a | refusal and fresh personal path, safe discard, no leaked history |
| P06-08 T-12/13 | pending/unsaved errors, actual record/reload, same exact print/JSON digest |
| P06-09 T-14/14a | network, missing TTS, text/sample fallback visibly distinct; no incorrect live label |
| P06-10 T-15 | no raw audio/PII/auto share, exact reset notice and limits |
| P06-11 T-04 | actual spoken Hindi/English copy and numbers/dates checked by consenting speakers |
| P06-12 T-16 | full prior unit/coverage/E2E/Docker regression, no new broken assets or claims |

Automated Playwright widths and accessible name checks plus manual keyboard/screen reader and contrast review. Use screenshot evidence only synthetic and inspected. Check reduced motion and no color-only status. No invented WCAG compliance. Retest real built Chrome after UI changes, not fake adapter as actual speech. If semantic prompt changed, rerun affected P05 live categories and report version; no claim prior metrics apply unchanged without verification. Record actual issues and corrections.

## 6. Demo rehearsal and handoff

Use canonical fictional example (Raju/Suresh ji, painting, Dec7, 3 days, ₹700/day, ₹500 proposed advance, Dec13 due, counter-offer Dec12). Two actual role speakers, no real worker records. Rehearse a complete live conversation and measure time; guided short turns acceptable. Show wrong rate-unit answer, repair, version change and both fresh decisions, then local save/reload/export. Show personal fallback or safe discard and keyless boot, clearly labelled sample if used. Never fake voice or show mock screenshots as actual app. Use actual results from P05, not targets. Time budget ≤180 seconds; P07 records final assets; P06 only rehearsal and storyboard (Appendix B). Protect essential scenes, shorten intro/animations, not safety gates. If duration too long trim explanation and cuts of waiting only without misrepresenting input source. Mark all unimplemented ledger/remote features FUTURE. No final submission here.

Ordered tasks: 1 verify P05 handoff and blockers; 2 implement reusable visual components/tokens and localized copy; 3 wire all state views and source/privacy labels; 4 accessibility and print review; 5 actual voice rehearsal and full regression; 6 peer review/handoff. DoD: P0 UI complete, all core controls accessible and truthful, no new state engine/schema/dependencies, actual screen/voice rehearsal evidence, test results and unresolved defects; protect release buffer. Handoff screen mapping, changed prompt keys, accessibility evidence, timing, screenshots (synthetic only), commit SHA, retest status and remaining release tasks. No P1 activation or publication.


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

Branch `feat/phase-06-product-experience-polish` from reviewed predecessor main. Suggested ordered commits:

- `style(ui): refine responsive design tokens and visual hierarchy`
- `feat(ui): clarify role review, source labels and recovery controls`
- `fix(a11y): improve focus, keyboard and print accessibility`
- `test(ui): cover mobile, keyboard and trust-state regressions`
- `docs(demo): document actual rehearsal and localization review`

Review scope trace T-03/07/08/09/10/11/12/13/14/15/16. Require the phase-specific minimum test matrix, predecessor regressions and actual verification output. Do not merge an unresolved critical blocker. Record the squash commit and update `docs/implementation/PHASE_06_HANDOFF.md`; no automatic next phase.


---

## Appendix A — Frozen screen, copy, UX and accessibility specifications

The following is reproduced from the approved v1.1 source (or explicitly named Phase 01 contract) for independent execution. Original section numbering is retained; apply the normative freeze clarifications where older prose differs. It is not a request to implement excluded or future modules.

## 2. Information architecture and navigation

Use a mobile-first single-page shell with simple state-based routes, no auth wall or external runtime service. Browser back during active turn asks stop/exit (no persistent draft). Main navigation only Home, My records, Help/settings; current conversation full focus. P1 Ledger appears only on eligible shared saved record when entire feature enabled. Avoid multiple disconnected dashboard tabs. No external service status claimed merely from container health. On narrow screen use single column, sticky bottom action group only if it does not obscure keyboard/focus. On wider screen center conversation pane with proposal/record panel alongside; keep voice task dominant.

```mermaid
flowchart TD
  H[Home: synthetic demo and language] --> C[Consent / input mode]
  H --> M[My records]
  H --> S[Help and settings]
  C --> V[Worker conversation]
  V --> Q[Clarification / read-back]
  Q --> P{Personal or shared review?}
  P -->|Personal| PS[Review own account and save]
  P -->|Both opt in| R[Role handover and current revision review]
  R --> T[Material comprehension check]
  T -->|Mismatch| Q2[Explain and retry]
  Q2 --> T
  T -->|Counter-offer| E[Preview exact change]
  E --> R
  T -->|Match| D[Separate explicit role decisions]
  D -->|Both accept same revision| SS[Review and explicit shared save]
  D -->|Decline or unresolved| PS
  PS --> M
  SS --> M
  M --> O[Record details, history, export preview]
  O -->|P1 enabled for shared record| L[Work and payment events]
  C --> X[Safe exit / discard]
  V --> X
  R --> X
  S --> Z[Reset demo records]
```

| Screen / state | Route/view key | Entry / primary action | Mandatory components | Exit / empty/error behavior |
|---|---|---|---|---|
| S01 Home | `home` | start synthetic worker account or sample | product headline, short problem, Hindi/English choice, voice capability hint, “Use microphone”, “Try sample (simulated input)”, help and records | keyless shell; no automatic mic; empty record hint |
| S02 Consent | `consent` | explicit role/voice choice | notice version, synthetic badge, remote speech notice, text path, continue/decline, stop | decline → text or home, no mic |
| S03 Proposal | `conversation` | deliberate tap-to-talk | role chip, source chip, mic status, text prompt, replay/stop, live transcript if real interim, candidate fields and unknown markers | no-speech/network → recovery; manual/sample visibly distinct |
| S04 Clarification | `clarify` | answer one missing field | exact question, current field label, unit/date examples, replay and alternative input | two failed attempts → manual/stop; no guessing |
| S05 Read-back | `readback` | hear/read and confirm own account | all material terms, daily rate vs planned total, proposed advance status, absolute dates, edit, confirm personal, discard | invalid/incomplete fields not confirmable |
| S06 Path choice | `path` | save personal or voluntary shared review | plain safety warning, personal not shared by app, separate consent, no-save | no counterpart required; no auto export |
| S07 Handover | `handover` | second role deliberately joins | active/next role, locale choice, consent notice, tap to review, decline | no background yes; previous turn invalidated |
| S08 Comprehension | `check` | respond to one material question | current revision summary, question and replay, explanation on mismatch, stop/decline | mismatch help not score; after one retry unresolved→personal/discard |
| S09 Change preview | `patch` | confirm/reject proposed edit | changed field, previous/new absolute values, unchanged terms accessible, warning prior decisions no longer current | cancel no mutation; confirm creates next immutable revision |
| S10 Decision | `decision` | explicitly accept or decline current revision | both role status (pending/accepted/declined), current digest short code and revision, readback/check status, conditional counter-offer support | stale error re-review; no implicit assent |
| S11 Save | `save` | worker explicit safe save | path label, preview, no-save, export later, privacy notice | write pending, failure unsaved; success only tx complete |
| S12 Record list | `records` | choose saved account | count, path, synthetic label, last device-reported update, empty state and delete | no other device sync/identity claim; storage unavailable shown |
| S13 Record detail | `record` | review exact saved version | terms and planned total, history, source, role decisions, short/full digest, export/print, delete | read-only P0; bad digest warning, no fabricated verified label |
| S14 Export preview | `export` | explicitly download JSON or print | preview, source/limitations, digest compare, file content, cancel | no automatic share, unsafe device exit, failure message |
| S15 Ledger (P1 only) | `ledger` | report event, review or dispute | earned vs planned, acknowledged receipts, outstanding/excess, pending/disputed section | no transfer or closure; hidden if incomplete P1 |
| S16 Settings/help | `settings` | locale, capability, reset, instructions | tested browser, build version, local data warning, confirm reset, error recovery | no settings that disable safety or change synthetic label |

Screens S02–S11 can be states in a single component; no need separate routes/files for every state if modular. P0 all except S15 required. Components map to `02` domain interfaces, not UI-managed authoritative acceptance. Visual state derived from controller/aggregate; no optimistic "saved" or "both confirmed" until relevant guards/transaction complete. Distinguish proposal (draft) from persisted record; unsaved progress intentionally lost on reload, consent not restored. Accessibility text alternative follows same validation. A manual input can confirm only deliberate current role action, not bypass check. Record list contains explicitly saved snapshots; any seeded example labelled sample with fictional provenance, not falsely accepted by real users.

## 3. Interaction details, content and acceptance

### 3.1 Voice-first UI anatomy

```
┌──────────────────────────────────┐
│ ZUBAAN    Synthetic demo    Help │
│ Worker turn • Hindi              │
│                                  │
│ How much for one full day?       │
│ एक पूरे दिन का कितना मिलेगा?     │
│                                  │
│ [Listening / Ready / Speaking]   │
│         [ Tap to speak ]          │
│  Repeat      Use text     Stop   │
│                                  │
│ Current proposal • Revision 1    │
│  Work: Painting                  │
│  ₹700 per full day • 3 days      │
│  ₹2,100 planned total            │
│  Advance ₹500: proposed only     │
│  Payment: Sun 13 Dec 2026         │
│                                  │
│ [Edit a term]       [Decline]    │
└──────────────────────────────────┘
```

This is a wireframe, not a screenshot or working UI. Large microphone action at least 56px design target, accessible label “Start speaking” / “Stop listening” tied to actual state; no fake sound meter. Waveform optional decorative only if actual audio event available; never start a recording stream just for decoration. Real transcript appears only from actual ASR; interim styled as provisional, not committed. Text mode has labelled input field with send action; sample buttons display exact fictional text and label “Sample transcript — not microphone.” Switch modes deliberately; cancel active tokens, keep confirmed draft only; source badge follows actual input; record summary is derived from field and decision sources, not procedural taps, and retains SAMPLE provenance even after live review. All prompts also text; TTS replay does not change state. No continuous listening or forced permission. Show concise recovery action and retry count. On mobile, keep role and stop visible during handover and speaking. Separate active role turn from user identity; no avatars that imply verified identity.

### 3.2 Copy system (reviewed seed, not claimed native-speaker tested)

Use translation keys in `src/i18n/hi-IN.ts` and `en-IN.ts`, reviewed values rather than dynamically translated financial terms. Hindi prompts below are initial copy requiring team/native speaker validation; English meaning is authoritative for engineering intent, correct any mistranslation before release. Numeric placeholders filled from canonical values; do not insert untrusted HTML. Readback must include unit, quantity, planned total, proposed advance status and due date. No real person's data. Pronunciation of dates/amounts tested as part of T-04. Store notice version `v1`; any material copy change bump version and re-consent. All spoken prompts should be short; allow repeat. Use neutral terms “काम देने वाला” (hirer), “काम करने वाला” (worker) and “रकम” instead of complex legal jargon.

| Prompt key | English | Hindi (draft) | Trigger |
|---|---|---|---|
| `demo.notice` | This is a demo. Use fictional details only. | यह एक डेमो है। केवल काल्पनिक जानकारी दें। | Home/first role |
| `mic.notice` | Your browser may send speech to its recognition service. Zubaan does not store audio. You can use text instead. | आपकी आवाज़ पहचानने के लिए ब्राउज़र अपनी सेवा को भेज सकता है। ज़ुबान ऑडियो सेव नहीं करता। आप लिखकर भी बता सकते हैं। | Before mic consent |
| `proposal.ask` | Tell me the work, number of days, daily rate and payment date. | काम, कितने दिन, रोज़ की मज़दूरी और पैसे मिलने की तारीख बताइए। | Proposal |
| `alias.worker` | What name should we use for the fictional worker? | इस काल्पनिक काम करने वाले का नाम क्या रखें? | Missing alias |
| `alias.hirer` | What name should we use for the hirer? | काम देने वाले का काल्पनिक नाम क्या रखें? | Missing alias |
| `rate.ask` | How much for one full day? | एक पूरे दिन का कितना मिलेगा? | Missing/ambiguous rate |
| `duration.ask` | How many full days of work? | कितने पूरे दिन काम होगा? | Missing duration |
| `start.ask` | What date does work start? | काम किस तारीख से शुरू होगा? | Missing date |
| `advance.ask` | Is an advance proposed? How much, or none? | क्या पहले कुछ पैसे देने की बात हुई है? कितने, या कुछ नहीं? | Missing advance |
| `advance.status` | Is that amount already received, or only proposed? | यह रकम मिल चुकी है या सिर्फ़ देने की बात हुई है? | Actual vs proposed ambiguity |
| `due.ask` | What exact date is the payment due? | पैसे मिलने की सही तारीख क्या है? | Date ambiguity |
| `terms.readback` | {work}, {days} full days, {rate} rupees for each day. Planned total {total}. Advance {advance} is proposed, not recorded as received. Payment by {dueDate}. | {work}, {days} पूरे दिन। हर दिन {rate} रुपये। तय काम पूरा होने पर कुल {total} रुपये। {advance} रुपये पहले देने की बात हुई है, मिलने का रिकॉर्ड नहीं है। भुगतान {dueDate} तक। | Current readback; zero advance use explicit no-advance variant |
| `repair.rate` | We may have understood differently. The rate is {rate} for each full day, not for all days. Please say the rate for one day. | शायद बात अलग समझी गई है। {rate} रुपये हर पूरे दिन के लिए हैं, सभी दिनों के लिए नहीं। एक दिन की रकम फिर बताइए। | Material mismatch |
| `repair.unknown` | I couldn't understand clearly. Let us try one short answer. | बात साफ़ समझ नहीं आई। एक छोटा जवाब फिर दें। | Low confidence/silence |
| `patch.preview` | Change only {field} from {old} to {new}? | केवल {field} को {old} से {new} करना है? | Explicit patch preview |
| `patch.changed` | This is revision {n}. Earlier confirmations are not valid for this revision. | यह नया संस्करण {n} है। पुरानी सहमति इस संस्करण पर लागू नहीं है। | New revision |
| `handover` | If you both want to review, pass the phone to the other role. You may decline. | अगर दोनों अपनी इच्छा से बात देखना चाहते हैं, फ़ोन दूसरे व्यक्ति को दें। आप मना कर सकते हैं। | Shared branch |
| `role.notice` | You are choosing the hirer role. This is not identity verification or a legal signature. | आप काम देने वाले की भूमिका चुन रहे हैं। यह पहचान की जाँच या कानूनी हस्ताक्षर नहीं है। | Hirer role opt-in |
| `decision.ask` | Do you accept these terms in revision {n}, want a change, or decline? | संस्करण {n} की इन बातों से आप सहमत हैं, बदलाव चाहते हैं, या मना करना चाहते हैं? | Separate decision after check |
| `conditional` | That sounds like a change or condition, not a final yes. Let us review it. | यह बदलाव या शर्त लगती है, अंतिम सहमति नहीं। इसे फिर देखते हैं। | Conditional yes |
| `personal.label` | Personal account — no counterpart confirmation. | आपका अपना रिकॉर्ड — दूसरे व्यक्ति की सहमति दर्ज नहीं है। | Personal saved |
| `shared.label` | Both roles confirmed this version (self-declared; identity not verified). | दोनों भूमिकाओं ने इस संस्करण पर सहमति दर्ज की है। पहचान की जाँच नहीं हुई है। | Shared saved |
| `save.warning` | Anyone with access to this device may see saved records. Save only if safe, or leave without saving. | इस फ़ोन तक पहुँच रखने वाला कोई भी व्यक्ति सेव रिकॉर्ड देख सकता है। सुरक्षित हो तभी सेव करें, या बिना सेव किए जाएँ। | Save/export |
| `dispute.label` | Payment reported but disputed. It is not included in the acknowledged balance. | भुगतान बताया गया है, पर उस पर असहमति है। यह सहमति वाले हिसाब में नहीं जोड़ा गया है। | P1 dispute |
| `speech.unavailable` | Voice is unavailable here. Try supported Chrome or use text/sample input. | यहाँ आवाज़ की सुविधा उपलब्ध नहीं है। समर्थित Chrome या लिखने/नमूने का विकल्प चुनें। | Unsupported/error |
| `reset.warning` | Delete demo records on this device? Downloads and provider copies are not recalled. | इस डिवाइस के डेमो रिकॉर्ड हटाएँ? डाउनलोड या दूसरी सेवाओं की कॉपी वापस नहीं ली जा सकती। | Reset |

Copy variations: zero proposed advance explicitly “No advance proposed”; if actual advance claimed during proposal say “This is a reported receipt, not a proposed amount. Actual payment recording is not enabled here” when P1 off; clarify proposal field rather than overwrite. Date output use weekday and absolute day/month/year, no “Sunday” alone. If check answer is mismatched, never “failed test” or “worker wrong”; say app may have misunderstood. If both roles accept, label remains self-declared and synthetic, no “legally binding”, “verified worker”, “signed”, “court proof” or “payment verified”. Digest status “matches retained copy” only when expected digest supplied; otherwise “self-consistent local data; not identity or trusted time”. Worker-only save must not display green legal checkmark or imply counterpart accepted. Distinct proposed versus actual advance. For disputed amount show both reports separately and no verdict. P1 negative net “recorded advance/excess over recorded earnings”, not “you owe”. Zero net “recorded balance zero, not settlement confirmation”.

### 3.3 Canonical demonstration conversation

Fixed demo reference date 27 Nov 2026, all fictional. Raju chooses Hindi, receives notice and taps mic. Use the same fixed demo dates across both roles; English role may deliberately choose en-IN. Says “Suresh ji ke saath teen din painting, saat sau roz, paanch sau advance, Sunday tak payment.” App asks missing name, start date and exact deadline, proposed vs received. Raju says 7 Dec 2026 and 13 Dec 2026; advance only proposed. Readback ₹700 per day, three days ₹2,100 planned, ₹500 proposed, deadline Sunday 13 Dec. If recognition misreads rate, user corrects, app previews and re-reads; do not stage fake ASR as real. Raju confirms own account, both opt in shared review, deliberate role handover. Hirer hears same terms, then worker hears and answers material question “₹700 for all three days” as a scripted misunderstanding, not claimed actual test of worker; repair says ₹700 each day, total ₹2,100 if three days completed. Worker corrects interpretation and separately accepts revision 1. Hirer then proposes “Ravivaar nahi Saturday tak” during the hirer review. Preview payment date 12 Dec, same rate/days/advance. Explicit patch confirm creates revision 2; previous decisions invalidated. Both review exact revision separately, each material check and explicit accept (not conditional). Worker opts to save; record shows self-declared role-confirmed v2, source(s), device time and digest. Reload saved record, preview export. Alternate personal route and discard demonstrated separately. Optional P1 uses advanced event clock labelled 13 Dec; no post-start changes: actual ₹500 acknowledged, three days acknowledged, ₹1,000 acknowledged, disputed ₹600 excluded; recorded shared balance ₹600. P1 is off by default; show static labelled roadmap at most, not working ledger. Only lead-approved reopening after P0 and submission buffer permits any interactive ledger.

## 4. Design system and accessibility specification

Premium, calm, legible; avoid generic AI gradients, excessive cards, emojis, stock images and decorative badges. Use consistent type hierarchy and compact spacing. Recommended visual tokens (proposed, check contrast actual rendering): neutral off-white surface `#F8FAFC`, white cards, ink `#17212E`, muted `#46576A`, primary deep teal `#0B6257`, dark teal hover `#084D46`, amber warning text `#8A4B08` on pale amber, error `#9F2525`, borders `#CBD5E1`. Green/amber/red never sole meaning, always pair with text/status/icon. Typography system UI stack with locally available Devanagari fallback (`Noto Sans Devanagari` only if available/bundled under verified licence), no external font fetch. Base body ≥16px (critical spoken prompt ≥20px, large financial terms 24–32px), line height ~1.5, accessible letter spacing, Devanagari line height adequate. Use 4/8/12/16/24/32 spacing tokens, 8–12px radii, light borders, no tiny contrast text. Locally bundled Lucide icons optional if licence reviewed; every meaningful icon has accessible text, no icon-only critical action. Prefer plain button with role label; warning not dismissible by accidental tap. Mobile breakpoint ≤480 single column; desktop max-width ~960–1120; no horizontal scrolling at 320px. Sticky CTA not cover keyboard or controls; scroll to error/focus deliberately. Use reduced-motion preference, no distracting looping animation. No webcam or microphone visualization beyond accurate state indicators.

| Component | Contract / interaction | Accessibility / safety |
|---|---|---|
| `AppShell` | header, build/synthetic badge, Home/records/help | skip link, landmark, keyboard nav |
| `RoleTurnHeader` | worker/hirer, current revision, locale | text + icon; not verified identity; announce role change |
| `MicControl` | tap start/stop from actual adapter state | visible focus, aria-label, not disabled-only reason; no auto start |
| `PromptPanel` | localized text and optional spoken replay | live region polite; errors alert only when necessary; no duplicate speech from SR unnecessarily |
| `TranscriptPanel` | interim vs final actual source, sample exact text | no auto scroll/focus stealing, untrusted text escaped |
| `TermsCard` | known/unknown fields, rate unit, planned total, proposed advance | don't show ₹0 for unknown; large values and text labels |
| `PatchPreview` | only changed keys and old/new values | text diff (not color only), confirm/cancel distinct |
| `DecisionPanel` | independent role statuses, current revision and check state | explicit accept/decline/change, no hidden default consent |
| `SafetyExit` | stop, personal only if eligible, discard | visible on active screens; no punitive warning |
| `RecordHistory` | revision/digest/role/source summaries | read-only, past vs current clear |
| `ExportDialog` | preview, JSON/print, cancel | focus trap, Escape, focus return, explicit action only |
| `LedgerSummary` (P1) | planned/earned/acknowledged/recorded net/disputed | no color-only net, no automatic payment/settlement |
| `ErrorNotice` | error code→human recovery, retry/fallback | assertive critical only; don't erase confirmed data silently |

Test WCAG 2.2 AA-oriented contrast, keyboard-only navigation, screen-reader labels and meaningful live region, zoom up to 200%, reduced motion, large touch target design (≥44 CSS px), 320/360/768/1280 widths. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) reference; no certification. Don't require hearing or speech for assistance: equivalent text controls and readable localized values. Text fallback not advertised as real voice. Accessibility labels update as state changes. Modal dialogs keyboard focus contained, Escape closes without mutation, restore trigger focus. Avoid duplicate screen reader plus TTS unless user chooses. If one role changes language, re-read exact same canonical terms, do not regenerate translated agreement independently; locale selection is not new revision unless semantic fields change. Ensure RTL expansion not claimed; initial hi/en LTR. Test actual Hindi shaping and punctuation. No voice biometrics/accessibility claims based solely on design.

## 10. Freeze UX/delivery amendment (v1.1)

Keep 16 design states, not 16 independent routes: reuse Home, Conversation/Review, Record/Export, Settings/Help; ledger hidden. Role handover is a consent screen, not login. Show active role and selected language, synthetic badge and live/text/sample provenance throughout. Distinguish “Finish speaking” (stop and drain) from “Cancel/exit” (abort, no effects); disable new mic during drain/synthesis. TTS missing or insecure origin shows guidance and text fallback, no pretend speech. Explicit readback presentation → separate teach-back → separate accept/reject; for rate-unit check require unit confirmation. Cancel preview preserves unchanged revision and any prior valid terminal decisions; new edit clears both role approvals. After shared refusal, personal route starts a fresh worker-confirmed record without counterpart history. Storage failure shows unsaved draft, optional draft print with no saved digest. Export exact same snapshot for preview/print/JSON, no automatic share.

Demo focus: a real bounded Hinglish proposal, guided missing slot, rate/unit mismatch and repair, deadline-only correction, two separate fresh role confirmations, local save/reload/export. Rehearse and time before filming; if full natural speech takes too long, use shorter genuine turns and concise edit cuts that preserve outcome, never splice sample input as live. Payment illustration is clearly FUTURE (not interactive); do not use time on it until protected P0/demo/deck ready and explicit approval. Freeze by Nov 29 noon, ready by Nov 29 evening (public date conflict), account cutoff Nov 30 23:59 IST subject to G0. One submission. No real users, recordings or partnerships claimed.



---

## Appendix B — Approved demo storyboard and deck outline

The following is reproduced from the approved v1.1 source (or explicitly named Phase 01 contract) for independent execution. Original section numbering is retained; apply the normative freeze clarifications where older prose differs. It is not a request to implement excluded or future modules.

## 6. Judge-ready demo and dependency story

### 6.1 Startup and README contract

Root public repo, meaningful original hackathon code ~300+ lines (organisers' approximate requirement; no generated padding), root docker-compose.yml. README opening: purpose, fictional example, `docker compose up --build`, open `http://localhost:8080`, prerequisites Docker/Compose v2, network for first image/package download, tested browser/OS/locale, keyless shell, actual mic permission and browser speech dependency, text/sample fallback labelled, P0/P1 status, stop command, reset, known limits. No `.env` required or private account. No claim offline speech. Health `GET /healthz` returns ok, not speech test. Peer fresh clone on second device/profile verify exactly README, no hidden commands. Main screen seeded synthetic state/home, no auto listening. Demo help includes actual test instructions: choose Hindi/English, give consent, tap mic, speak sample fictional proposal; if mic blocked choose explicit text/sample. No mandatory live cloud deployment. Optional HTTPS link only after reliable check, synthetic-only and no real data promotion; otherwise omit, per official brief no penalty beyond missing small bonus. Do not send actual employment records or secrets to public repo/video.

### 6.2 Three-minute video storyboard and evidence checklist

| Time | Shot / narrative | Evidence shown |
|---|---|---|
| 0:00–0:20 | Why informal work terms are misunderstood; fictional painter example | concise problem/target, no invented interview or wage recovery claim |
| 0:20–0:55 | Real mic proposal and extraction, one targeted missing field, read-back | actual listening/source state, material values/units |
| 0:55–1:30 | Scripted comprehension mismatch, explanation, counter-offer | ₹700 total vs/day detected, change Sunday→Saturday exact date |
| 1:30–2:00 | New revision, independent role decisions, save/reload/export | prior approval invalidated, correct self-declared label, local persistence |
| 2:00–2:20 | Personal option or P1 if truly implemented | decline/personal or bounded dispute projection, no fake screen |
| 2:20–2:40 | Keyless compose and degraded path | show fresh startup evidence; clearly sample/text input, not real voice |
| 2:40–2:55 | Dated problem evidence, launch, dependency story | verified source labels and honest scope |
| 2:55–3:00 | Brand/team/repo closing | final URL or repo name; no unsupported claims |

Total ≤180 s; public/unlisted YouTube, not private; verify duration and signed-out playback. Keep voice audibly clear and subtitles accessible; subtitles should match actual interaction and not replace evidence. Scripted roleplay is labelled synthetic; do not manipulate footage to suggest failed ASR succeeded. If timing tight omit P1 and extra animation before cutting teach-back and version-bound review. Show actual app, not Figma/AI images as implementation. A selected successful real run is acceptable demonstration but report failure rates and tested configuration separately. Do not claim demo validates all dialects or field adoption. Code count source report and clean-clone proof separate repository evidence. No actual video recorded in this documentation stage.

### 6.3 Pitch deck content specification (future PDF asset, not generated here)

Official deck must be PDF and key points must be actual text. Four required categories explicitly visible: problem/solution; users/reach; dependencies and what happens if costly or unavailable; launch and growth. Suggested 7–8 slides with concise professional typography, editable architecture diagram and real app screenshots only after built. Include citations and actual test results or label targets. Avoid decorative slides, screenshots containing all important text, generic market TAM or inflated novelty.

| Slide | Heading | Required text / visual |
|---|---|---|
| 1 | Zubaan | one-sentence value prop, team, track, working scope |
| 2 | The spoken work problem | fictional before/after, labour study and limits, target segment |
| 3 | Voice as the workflow | proposal→clarify→repair→counter-offer→confirm→record, why not forms/voice notes |
| 4 | Core differentiator | show exact version and role-turn acceptance; compare ordinary voice note, Vofa, worker ledgers; prior art acknowledged |
| 5 | Working prototype and evidence | actual screenshots, supported languages/device, measured metrics with denominators, P1 status; no unrun result |
| 6 | Technical architecture and dependencies | browser ASR/TTS→bounded parser→deterministic domain→IndexedDB/export; keyless Docker; provider costs/failures and alternatives |
| 7 | Users, launch and growth | narrow initial worker/hirer segment; dated ecosystem context ≠ TAM; safe pilot plan, distribution/payer hypothesis |
| 8 | Trust and roadmap | synthetic/identity/legal caveats, safety, future independent access and ledger, ask/closing |

Verify PDF text selectable and extractable (`pdftotext deck.pdf -` if installed; inspect output and manually check all four official topics), contrast and alignment, no truncated text, accessible source links, exact feature scope at release tag. Keep source numbers dated and attributed. PDF and YouTube URLs tested logged out, repo public anonymous clone, optional live URL only stable. Lead submits once after both sign-off. Exact authenticated judging rubric not available in supplied screen; requirements official, strategic preferences inferred. Check account details and Wispr building/submission requirements before final entry; no assumption runtime API mandated. Do not add private account screenshots with email/user IDs into deck.

Dependency slide content:

| Layer | Current choice | Failure/cost mitigation | Honest boundary |
|---|---|---|---|
| ASR | Browser SpeechRecognition | keyless shell, short prompts, retry, labelled text/sample; optional local whisper.cpp after tests | browser may send audio remotely; internet and support vary |
| TTS | Browser SpeechSynthesis | locale check, text + replay, future local model | missing Hindi voice means degraded mode, not full spoken output |
| NLP | Local deterministic parser | no paid model, narrower controlled vocab, clarification | limited phrases; no general understanding claim |
| State and storage | Pure domain + IndexedDB | export, explicit reset, bounded records; no backend required | not secure vault or sync; storage loss possible |
| Integrity | Web Crypto digest | compare retained copy, export | not independent timestamp/signature |
| Host | Docker Compose/Nginx | first pull/build network, no runtime keys, optional HTTPS link | health does not verify voice; no mandatory live link |

If future provider cost changes, replace adapter after consent/licence/accuracy review; cost formula `sessions × average speech minutes × ASR rate + TTS units × rate + storage + support`. No numeric unit economics until usage and actual pricing established. R2 uses no mandatory paid API; do not describe browser service as guaranteed free/offline forever.



---

## Independently executable Claude Code prompt — Phase 06

```text
You are the senior engineer implementing only Zubaan Phase 06: Product Experience & UI/UX Polish.

Read this entire Markdown, all embedded normative appendices and the actual Phase 05 handoff. Read approved architecture v1.1 in docs/architecture if present. If source is unavailable, use the embedded exact contracts, report missing cross-check, and do not invent additional requirements. Inspect current repo files and exported types before modifying. The product is approved; do not reopen idea selection. Work from the reviewed predecessor commit on feat/phase-06-product-experience-polish. If the prerequisite is not implemented or a mandatory gate is blocked, record the blocker and do not pretend completion.

Goal for this phase: Polish existing views, localized spoken copy and accessibility without changing domain or ports. Rehearse actual core demo, test source and consent labels, retest affected live cases. No fake screens, new features or ledger.

Implement the named file-level changes in the specified task order, using existing types and single controller, pinned packages, exact schemas, runtime guards, typed results, accessibility and test oracles. Do not create alternative app, separate mock domain, unauthorized dependency or fake success path. The source of truth is the freeze addenda, then approved contracts, then phase-specific details. Resolve path/name differences by mapping existing exports, and stop for lead review if semantic contracts conflict. Keep P1 interactive ledger, authentication, remote access, government systems and paid providers out. Never collect real worker data, store raw audio, imply legal enforceability or verified identities, or label SAMPLE/TEXT/MANUAL as live. Preserve keyless docker compose up --build and canonical localhost:8080; host speech depends on browser/OS/provider, not container health.

Follow the phase-specific tasks, tests and verification commands. Write focused unit/integration/E2E tests with deterministic fake adapters and real IDB/crypto as specified. Execute commands, report actual exit codes, failures and observed results. Manual microphone, participant, public clone, external asset and reviewer tasks require real human action or verified access; mark pending/not run if unavailable, never fabricate. Preserve prior tests and document actual coverage; block silent wrong critical commitments, stale approvals and unsafe behavior. No broad scope changes or unapproved environment variables.

Use meaningful Conventional Commits, explicit staged diffs, peer PR review and squash-merge only after actual authorization. Do not force push, submit, publish or tag without lead approval. Follow rollback instructions. Complete docs/implementation/PHASE_06_HANDOFF.md with actual commit/status, changed files, contracts, tests, evidence, limitations, blockers, review/merge status and next prerequisites. Return a concise implementation report distinguishing done, failed, not run and deferred. Stop after this phase. Do not start Phase 07 or any unrelated work.
```
