# Zubaan — Current Product, Engineering, and Release Handoff

**Evidence snapshot:** 29 November 2026 (IST)  
**Repository:** `Monolithic-Dev/Zubaan` (private, according to current project evidence)  
**Branch:** `docs/round2-release-evidence`  
**Branch head:** `96b6821` — `docs(release): refresh latest remote gate status`  
**Pull request:** [#23](https://github.com/Monolithic-Dev/Zubaan/pull/23)  
**Release state:** Working synthetic prototype; **not release-ready**.  
**Purpose:** Evidence-based context for another ChatGPT review. This is a snapshot, not a claim that all release gates are done.

> Recheck the live repository, branch, PR, workflow checks, and files before making changes. The evidence below was gathered on 29 November 2026. Local verification and repository documentation are not substitutes for live-provider, human, independent-machine, or remote-CI evidence.

## 1. Executive summary

Zubaan is a React and TypeScript browser prototype for helping two people review short, fictional daily-rate work terms in Hindi or Indian English. Its main idea is a bounded, deterministic voice and text flow: capture or enter a proposal, extract only supported values, ask the user to resolve ambiguity, show and read back terms, check the amount together with its unit, create revisions when material terms change, obtain separate decisions for the exact current revision, and save only when the user explicitly chooses to.

The seven approved implementation phases are complete; the plan stops at Phase 07. The current Round 2 candidate has extensive automated unit, gateway, build, and browser-test evidence. A real persistence contract defect (the documented 100-record limit was not enforced) was found and fixed. Individual saved-record deletion was added with confirmation and stale-write protection. The supplied product audit prompt and release evidence were committed and pushed.

The candidate is **not a production release or a completed submission**. Live microphone/STT/TTS, two-person rehearsal, manual accessibility, independent second-machine use, performance targets, an actual demo recording, and an actual pitch PDF remain unverified or missing. At the last recorded remote check, PR #23 was open, had no review decision, and GitHub Actions jobs failed before running any steps because GitHub reported an account payment/spending-limit issue. A subsequent attempt to refresh remote status could not reach GitHub from the workspace; verify the present status directly.

## 2. Product intent and boundaries

### Intended user problem

In a short daily-wage work conversation, people may confuse a daily rate with a total, an advance proposed with money received, or a payment date. Zubaan makes these selected terms visible and reviewable. This is a product hypothesis and prototype; no prevalence, impact, or user-validation claim is established here.

### Product workflow

1. A guest starts a fictional agreement.
2. The worker selects Hindi or Indian English and chooses live speech, typed input, or a clearly labelled sample.
3. Audio capture requires explicit consent and is bounded; provider audio processing is disclosed.
4. A deterministic parser extracts only supported fields. Unknown and ambiguous values are explicitly confirmed; the app must not silently invent terms.
5. The app presents terms such as work, planned days, daily rate, planned total, proposed advance, and payment due date.
6. The terms are read back visually and, where available, aloud.
7. A daily-rate-and-unit teach-back can identify and repair a misunderstanding. It is not acceptance or proof of full comprehension.
8. A material change creates a new revision. Decisions on an old revision become stale and cannot count for the new one.
9. Personal save and shared review are separate choices. Shared roles make separate decisions on the same current revision; role selection is self-declared.
10. Explicit save stores a bounded record locally in the current browser profile. The user may export it, verify the snapshot digest, delete one record, or reset local data.

### Claims the product does not make

- It does not verify identity, employment, work completion, consent quality, legal enforceability, payment receipt, or wage recovery.
- A proposed advance is not money received. The planned total assumes every planned day is worked.
- A role selection or button click is not a verified signature or identity check.
- A digest is a self-consistency/tamper check over exported content, not a digital signature, trusted timestamp, backup, or proof of authorship.
- No account, server-side record database, cloud sync, cross-device sharing, or server backup exists in this Round 2 product.
- Agreement interpretation is limited to Hindi and Indian English. The separate voice studio's broader transcription locales are not agreement-understanding locales.
- This is a synthetic hackathon prototype, not a production workforce records service. Do not enter real worker data.

## 3. Current repository and release state

| Item | Observed state |
|---|---|
| Branch | `docs/round2-release-evidence` |
| Head | `96b6821` (`docs(release): refresh latest remote gate status`) |
| Latest known worktree | Clean; branch tracked `origin/docs/round2-release-evidence` |
| PR | #23, https://github.com/Monolithic-Dev/Zubaan/pull/23 |
| PR merge state | Open and unmerged in last recorded evidence; no human review decision recorded |
| Remote CI | Last recorded check on earlier head `070be12`: both workflows failed before any job steps, with GitHub annotation about failed recent payments or an insufficient Actions spending limit. The final remote refresh was blocked by network access, so status for `96b6821` must be checked live. |
| Release tag | None recorded |
| Repository visibility | Private; no authorization to make public was given |
| Phase scope | Approved plan ends at Phase 07; no Phase 08 is authorized or proposed by this report |
| Release readiness | Not ready; see open gates below |

The final attempted `gh` refresh failed to connect to GitHub because network access was forbidden. Do not interpret that as a new CI result. The last positive evidence about CI is the recorded zero-step billing/spending-limit failure, not a code-level CI pass/failure.

## 4. Technology and architecture

### Stack

- **UI:** React 19.3.1, TypeScript 6.0.3, Tailwind CSS 4.3.5.
- **Build and tooling:** Vite 8.4.0, ESLint, Prettier, Node.js 24.13.0 and npm 11.6.2 as project pins.
- **Speech gateway:** Same-origin Node service behind Nginx; provider credentials are read server-side from environment variables.
- **STT:** Sarvam Saaras v4 for Hindi and for the separate multilingual studio; Deepgram Nova-3 for Indian English agreement STT.
- **TTS:** Sarvam Bulbul v3 for the documented studio/read-aloud locales.
- **Agreement logic:** Bounded deterministic Hindi/English parsing, term validation, session controller, revision and role-decision state machine. No LLM makes material agreement decisions.
- **Persistence:** IndexedDB in the browser profile, with a maximum of 100 saved records.
- **Export:** Canonical JSON snapshot and Web Crypto SHA-256 digest verification.
- **Runtime:** Docker Compose, pinned build images, an unprivileged Nginx web container, and a private voice gateway.
- **Automated tests:** Vitest, Node gateway tests, and Playwright.

### High-level request/data flow

```text
Browser UI
  ├─ typed / labelled sample ───────────────────────────────┐
  └─ consented bounded audio → same-origin Node gateway     │
                                 ├─ Sarvam Saaras STT       │
                                 ├─ Deepgram Nova-3 STT     │
                                 └─ Sarvam Bulbul TTS       │
                                                           ↓
                           source-labelled input → bounded parser
                                  → explicit clarification → validated terms
                                  → revision and role decisions
                                  → explicit IndexedDB save (max 100)
                                  → canonical JSON export and digest check
```

The capability endpoint reports configuration presence, not proof that a provider request succeeds. API keys are optional for typed/sample use and keyless startup. Do not copy keys into Vite client variables, documentation, logs, screenshots, test fixtures, or generated handoffs.

### Routes

| Route | Purpose |
|---|---|
| `/` | Product landing page and fictional example |
| `/app` | Guest workspace |
| `/app/new` | New fictional agreement and guided review |
| `/app/voice` | Temporary transcription and spoken-text studio |
| `/app/records` | Records explicitly saved in this browser |
| `/app/records/:id` | Record terms, revision history, export verification, confirmed local deletion |
| `/app/settings` | Local profile, language, motion preference, data reset |
| `/app/settings/voice` | Browser voice diagnostics |
| `/help` | Product explanation and limitations |

## 5. What was implemented and improved

### Previously implemented product capabilities (as inspected)

- Guest-first product flow with landing, workspace, agreement, records, settings, help, and voice diagnostics.
- Hindi/Indian English agreement input with typed, sample, and optional live speech modes.
- Separate multilingual transcription and exact-text playback studio. It does not translate and does not interpret non-Hindi/English transcripts as agreement fields.
- Explicit external speech-processing consent; capture is limited to 15 seconds and 5 MB, held in memory for one request, and not persisted by Zubaan.
- Source/fallback labelling; provider failure must not silently replace a failed utterance with a sample.
- Bounded number/date/term parsing, explicit clarification, a daily-rate/unit teach-back, counter-offer/revision handling, and invalidation of stale role decisions.
- Personal save and two-role shared review paths, with separate decisions on the exact current revision.
- IndexedDB local records, reload/history, canonical JSON export, digest verification, print projection, local reset, and a 100-record cap.
- Responsive layouts, dark/light themes, reduced-motion preference, accessible semantics and automated route/workflow coverage. Automated coverage does not replace manual accessibility review.
- Security-oriented server-side voice gateway, bounded request handling, Docker/Compose runtime, health endpoint, and response security headers as described in the release evidence.

### Work completed in the latest audit/release pass

1. **Read and tracked the supplied product audit/evolution prompt.** The prompt was committed unchanged at `03c8199` (`docs: add product audit and evolution brief`).
2. **Re-audited requirements and actual implementation.** `docs/release/IMPLEMENTATION_REAUDIT.md` records requirement IDs, inspected implementation, evidence, severity, and manual follow-up. It explicitly separates automated verification from live/manual verification.
3. **Fixed a verified persistence contract defect.** The architecture and phase docs specified a 100-record cap, but the defined limit was unused. A 101st new record could be saved. `recordRepository.save()` now checks the count inside the same IndexedDB `readwrite` transaction that creates the record; an over-limit save is rejected, existing-record updates remain allowed, and the existing 100 records are preserved.
4. **Added single-record deletion.** A user can delete one saved record from its detail page after confirmation. Repository deletion checks storage epoch and record storage version inside one `readwrite` transaction so stale/racing deletes are rejected.
5. **Added persistence regressions.** Playwright coverage seeds a full store, verifies the next save is refused with recovery guidance and data remains intact, verifies delete cancellation retains the record, and verifies confirmation removes the selected record.
6. **Improved user recovery guidance.** At capacity, the interface tells users to export records they want to retain and remove individual records or discard the unsaved conversation.
7. **Updated project and release documentation.** README, implementation re-audit, release checklist, Round 2 verification, RTM evidence, security scan and related status records were refreshed with the actual limits and evidence.
8. **Built current source in a pinned Docker environment.** A no-cache Compose build used Node 24.13.0/npm 11.6.2, an empty provider environment, reached healthy state, returned `ok` from `/healthz`, and passed all 21 Playwright tests in the isolated container on this workstation.
9. **Committed and pushed the work on the existing PR branch.** See commit inventory below. No merge is claimed.

## 6. Commit inventory for the current work

These commits were recorded on the branch and pushed to its origin:

| Commit | Subject | Main content |
|---|---|---|
| `3d426fc` | `docs(release): refresh pinned verification evidence` | Pinned-runtime and release evidence refresh |
| `03c8199` | `docs: add product audit and evolution brief` | Supplied audit prompt tracked in the repository |
| `06b29bb` | `fix(persistence): enforce record cap and safe deletion` | Atomic 100-record enforcement, safe individual deletion, regression coverage |
| `070be12` | `docs(release): record persistence verification` | Evidence and documentation for persistence fixes |
| `96b6821` | `docs(release): refresh latest remote gate status` | Latest known release/remote-gate documentation |

The earlier product fix `a7e8c69` is also referenced by the release verification document. The branch head at snapshot time is `96b6821`. Check `git log` before relying on this inventory if new commits have been added.

## 7. Verification evidence

### Automated checks on current source

Recorded local results after the record-cap and deletion work:

| Check | Result | Evidence and limits |
|---|---|---|
| Prettier `format:check` | Pass | Local check |
| ESLint | Pass, zero warnings | Local check |
| TypeScript `typecheck` | Pass | Local check |
| Vitest | Pass, 65 tests across 21 files | Deterministic unit/domain/parser coverage |
| Node speech-gateway tests | Pass, 6 tests | Mocked gateway behavior; not live provider proof |
| Coverage | Pass | 65 tests; statements 67.15%, branches 65.8%, functions 67.33%, lines 71.19%; NLP branches 91.25%, domain branches 81.81% |
| Synthetic evaluation helper | Pass, 2 tests | Not the frozen live 40-utterance benchmark |
| Production build | Pass | Vite build generated successfully |
| Full Playwright suite | Pass, 21 tests | Fresh local preview, including key product paths and persistence regressions |
| Responsive check | Pass in tested automated case | 320, 360, 390, 768, 1024, 1440 px; both theme values for the home-card regression. Not a manual full-route accessibility audit. |
| Current-source pinned Compose run | Pass | No-cache Node 24.13.0/npm 11.6.2 image; empty provider env; services healthy; `/healthz`=`ok`; all 21 E2E tests pass at isolated local port 8085; temporary stack removed |
| Dependency audit | Pass in recorded run | Earlier `npm audit` and pinned image install audit reported 0 vulnerabilities. Re-run against current lockfile before release. |

Some host commands ran under Node 26.5.0/npm 11.17.0, outside the declared Node/npm pins. The latest source was also rebuilt/tested in the pinned Docker path, but do not describe the out-of-pin host run as a supported-runtime CI run. Full pinned command-set execution predates the final persistence change; remote GitHub Actions is not green.

### Manual or external evidence not produced

- No physical microphone capture or real Hindi/Indian English provider STT result was produced in this audit.
- No audible TTS result was verified by a person.
- No invalid-key, timeout, quota/rate-limit, silence, permission-denial, cancellation, and provider-failure live matrix was completed end to end.
- No two-person full live conversation/rehearsal was performed.
- No keyboard-only, screen-reader, manual contrast, focus, target-size, or full manual accessibility sign-off was recorded.
- The keyless clone/container evidence was on the same workstation. No independent teammate/second-machine clone was demonstrated.
- No qualifying performance timings or p95 persistence measurements exist.
- No real live 40-utterance evaluation benchmark exists.
- No qualifying <=180-second demo video or final selectable-text pitch PDF exists.
- GitHub CI has not been demonstrated green; latest head status needs a live recheck.

## 8. Voice providers and configuration

| Capability | Configured implementation | Scope |
|---|---|---|
| Hindi agreement STT | Sarvam Saaras v4 | Agreement Hindi; code-mixed mode per provider adapter |
| Indian English agreement STT | Deepgram Nova-3 | Agreement Indian English |
| Voice-studio STT | Sarvam Saaras v4 | 23 configured Indian/English locales, explicitly selected per turn |
| Voice-studio TTS/read-aloud | Sarvam Bulbul v3 | 11 documented languages; reads exact text and does not translate |

Secrets are optional for typed/sample/keyless startup. For live provider use, the server environment consumes `DEEPGRAM_API_KEY` and `SARVAM_API_KEY`; `.env.example` documents the names. Never include the actual key values in this report or send them to another model. A configured key or a `capabilities` response is not a successful provider test. Verify live calls with fictional speech and participant consent.

## 9. Important pending work and release gates

### Critical

1. **Restore remote CI.** Recheck PR #23 head and workflow status. Last recorded failure was before steps started because of GitHub account payment/spending-limit configuration. Resolve the account-side block, rerun required workflows, and obtain actual green checks. Do not bypass required checks or treat a zero-step failure as a code failure/pass.
2. **Obtain required human review.** PR #23 had no review decision in the last recorded evidence. Review the exact final head after CI passes.
3. **Run live voice verification.** On supported branded desktop Chrome, with fictional content and explicit participant consent, exercise actual Hindi and Indian English STT, audible TTS, silence, denied permission, cancellation, invalid credentials, provider timeout/quota/rate-limit, and user-selected typed/sample fallback. Record exact model, locale, browser, observed result, and sanitized evidence. Do not record secrets or unnecessary raw participant audio.
4. **Rehearse the complete two-person scenario.** Confirm readback, misunderstanding repair, material counter-offer, new revision, separate current-revision decisions, and explicit save/export. Roles are self-selected, not verified identities.
5. **Create actual submission assets.** Record and verify a <=180-second demo tied to the exact candidate SHA; create and render-check the selectable-text pitch PDF. Current demo script and deck outline are plans only.

### High

6. **Accessibility review.** Conduct keyboard-only and screen-reader passes, verify focus visibility, accessible names/status announcements, contrast, target sizes, reduced motion, Hindi typography, mobile layouts, and both themes across critical routes. Record browser/OS and findings.
7. **Independent keyless clone.** Have a teammate or use a genuinely separate machine/profile to clone and start with no `.env`, provider keys, browser data, or preinstalled dependencies; verify routes, `/healthz`, Nginx proxy/security headers, and documented setup.
8. **Privacy/security review.** Reconfirm data flows, provider retention terms, logs, local deletion/reset behavior, secret rotation/access, and threat review. Existing static inspection/mocks are not a security certification or penetration test.
9. **Second visual/function review.** Use the current app and all routes at 320/360/390/768/1024/1440 widths, light/dark, reduced motion, and failed-provider states. Automated browser tests and screenshots should be attached to a review tied to the exact SHA.

### Medium

10. **Performance protocol.** Measure warm main-workflow startup against the documented 3-second target and local persistence p95 against 250 ms for up to 100 synthetic records, recording environment and method. The targets are not results.
11. **Live quality evaluation.** If consented speakers and time are available, execute `tests/live-protocol.md` with the frozen 40 utterances and report denominator, locale, devices/models, extraction errors/corrections, latency, failures, and human TTS ratings. Do not substitute the two synthetic helper tests.
12. **Refresh documentation after evidence.** Update README, release checklist, RTM, security scan, performance, demo evidence, and final verification from actual results only.

### External visibility and scope

- The repo remains private. Do not change visibility without explicit owner authorization and a prepared secret/history review.
- The approved implementation plan ends at Phase 07. Do not add Phase 08 as an assumption.
- Authentication, account recovery, PostgreSQL, server-owned records, cloud sync, cross-device invitations, wage/payment ledger, payments, and real-data pilot are deferred to separate product-owner approval and design.

## 10. Existing release and product documentation

Start with these repository files; check their contents and date before relying on them:

- `README.md` — setup, routes, voice scope, architecture, local-data behavior, limitations.
- `docs/ZUBAAN_PRODUCT_AUDIT_AND_ENTERPRISE_EVOLUTION.md` — supplied audit prompt, committed unchanged.
- `docs/ZUBAAN_PRODUCT_COMPLETION_AND_RECOVERY.md` — earlier recovery/product completion brief.
- `docs/ZUBAAN_PROJECT_STATUS_AND_PPT_BRIEF.md` — prior project/PPT status context; may contain older state.
- `docs/release/IMPLEMENTATION_REAUDIT.md` — requirements-to-code/evidence audit and corrective actions.
- `docs/release/ROUND2_FINAL_VERIFICATION.md` — automated verification and release state.
- `docs/release/RELEASE_CHECKLIST.md` — required gates.
- `docs/release/RTM_EVIDENCE.md` — requirement traceability evidence.
- `docs/release/SECURITY_SCAN.md` and `docs/security/THREAT_REVIEW.md` — known security evidence/limits.
- `docs/release/PERFORMANCE.md` — unmeasured targets and protocol.
- `docs/release/DEMO_EVIDENCE.md` — video evidence template; no video is claimed.
- `docs/release/DEMO_SCRIPT.md` — rehearsal plan, not a recording.
- `docs/release/PITCH_DECK_OUTLINE.md` — deck narrative, not a PDF.
- `docs/release/CLEAN_CLONE.md` — historical same-workstation keyless clone run; its SHA predates latest code.
- `docs/product/FINALE_ENTERPRISE_EVOLUTION_PROPOSAL.md` — proposal only, not authorization to implement.
- `phases/00_IMPLEMENTATION_INDEX.md` and `phases/PHASE_01*` through `PHASE_07*` — approved phase plan and specifications.
- `docs/architecture/` — product requirements, technical architecture, intelligence/evaluation, security/operations, product experience, provider ADR, architecture freeze, and final idea specification.

## 11. Suggested prompt for the next ChatGPT review

Paste this report together with the current repository or a fresh archive. Ask the reviewer to first verify it against actual code, git state, PR, checks, all phase/architecture specs, and current docs. Require it to label each claim as verified, implemented but unverified, partial, blocked, missing, or deferred; distinguish current evidence from stale/historical records; and propose a prioritized plan with concrete files, acceptance criteria, tests, and human evidence needs. Require it to preserve the Phase 07 scope, deterministic agreement decisions, guest/keyless startup, IndexedDB local-first architecture, server-side secrets, and safety/privacy boundaries unless it explains a requirement-backed reason and obtains product-owner approval. It must not invent users, speech results, CI status, reviews, performance numbers, demo/PDF assets, security certification, or production readiness.

## 12. Overall assessment

**What is working with automated evidence:** the synthetic guest workflow, deterministic parsing/domain paths represented by tests, revision and stale-decision logic, local save/export/reset, record-cap and deletion behavior, production build, and automated browser scenarios. Current-source pinned Docker/Compose smoke and all 21 Playwright tests passed locally in the recorded run.

**What is not yet proven:** real speech-provider quality and reliability, actual audible playback, a real two-person end-to-end rehearsal, manual accessibility, independent-machine reproducibility, measured performance, GitHub Actions pass, human review, and final submission artifacts.

**Accurate status:** meaningful prototype and substantial local automated verification; release and submission gates remain open. Do not describe the work as fully complete, production-ready, or validated with real users until the listed evidence is collected and reviewed.
