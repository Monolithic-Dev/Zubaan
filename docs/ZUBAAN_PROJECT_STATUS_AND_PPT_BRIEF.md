# Zubaan — Complete Project Status, Product Brief, and PPT Source

- **Prepared:** 29 November 2026 (IST)
- **Repository:** `Monolithic-Dev/Zubaan` — currently **private**
- **Current branch:** `main`
- **Current main SHA:** `33383f396345f0ffd50831b38e8a3ad6169bb8d5`
- **Latest merged PR:** [#21 — Complete Phase 07 evidence packet](https://github.com/Monolithic-Dev/Zubaan/pull/21)
- **Current phase:** Phase 07, Integration, Docker, and Release Readiness
- **Current phase status:** `RELEASE_BLOCKED_PENDING_HUMAN_EVIDENCE`
- **Local app at preparation time:** `http://127.0.0.1:8082`; `/healthz` returned `200` / `ok`.

This is a standalone context file for a new ChatGPT conversation, a product review, or a presentation. It describes what is in the repository and what has actually been verified. Treat proposed features, planned tests, configuration flags, and local automated tests as distinct from a live user result or release approval.

---

## 1. Executive summary

Zubaan is a browser-based prototype for helping a worker and hirer review the terms of a short, fictional, daily-rate work arrangement. A person can speak, type, or use a clearly labelled fictional sample. Zubaan presents the important terms in visible language, asks about unresolved details, and uses a comprehension check to catch a daily-rate-versus-total misunderstanding. A second person may voluntarily join a shared review, propose a material change, and make a separate decision on the exact current revision. A worker can also save a personal record without shared review or discard the conversation.

The product is designed to improve **clarity during a work conversation**. It does not establish identity, create a legally enforceable signature, verify work or payment, provide a secure private vault, or recover wages. The example names, dates, amounts, and work are fictional. The agreement workflow only supports Hindi and Indian English today; a separate voice studio transcribes more Indian languages but does not interpret those transcripts as agreement terms.

The codebase has evolved through merged implementation work corresponding to all seven phases in its approved plan, and the Phase 07 release documentation has been expanded. Earlier phase handoffs contain historical statuses that may predate later recovery work; they are not evidence of current release approval. This is not the same as being ready for public release or competition submission. The current stage is a functioning prototype in **release-readiness hardening**, with critical live, independent, accessibility, CI, and submission evidence still pending. The Phase 07 specification explicitly says not to invent or start Phase 08.

### Current status in one view

| Area | Current state |
|---|---|
| Main branch | Clean and synchronized at `33383f3` when this brief was prepared |
| Product code | Browser prototype with a bounded agreement workflow, local records, export, and optional speech gateway |
| Local startup | Compose app was running on `127.0.0.1:8082`; health returned `ok` |
| Provider configuration | Capability endpoint reported Hindi STT, English STT, 23 STT locales, and 11 TTS locales configured. This reports configuration presence only; it does not prove upstream authentication, credit, audio capture, accuracy, or audibility. |
| Automated checks | Local unit/gateway, synthetic, build, coverage, and Playwright checks are recorded as passing; see §12. |
| GitHub CI | Recent checks were marked failed before any job steps. They did not produce a code-level CI result. Earlier runs reported an account payment/spending-limit blocker. |
| GitHub visibility | Private. The anonymous public clone requirement is therefore not met. |
| Release readiness | Blocked pending human evidence and external/repository checks. No release tag, public deployment, video, pitch PDF, or submission is recorded. |
| Next phase | No Phase 08 specification exists in the approved seven-phase plan; Phase 07 says to stop and not create one. |

---

## 2. Product idea and user problem

### The problem Zubaan is trying to address

Short informal-work conversations can leave important terms unclear: how much is paid **per day**, how many days are planned, what the planned total means, whether an advance is only proposed or actually received, and when payment is due. A person can repeat a number while understanding a different unit. The product is designed to make these terms visible, ask a targeted question, and let the people correct a misunderstanding before they record a reviewed version.

This is a product hypothesis and prototype objective. No field study, adoption result, market-size calculation, or measured reduction in disputes is established by the current repository.

### Initial user and use case

- One worker and one hirer discussing one short job.
- Daily rate, whole planned days, INR amounts, proposed advance, and payment date.
- Hindi or Indian English for the agreement workflow; bounded Hindi-English code mixing is covered by reviewed parsing rules.
- Same-device, voluntary role handover for the prototype. Role selection is self-declared and is **not** identity verification.
- Synthetic/fictitious examples only for demonstrations and repository tests.

### Product promise, stated carefully

> Make the important terms easier to say, inspect, question, revise, and record together.

The product does not promise that a conversation is understood correctly, that either person is who they claim to be, that a record is a legal agreement, or that a promised payment was made.

---

## 3. The intended end-to-end product flow

1. **Open the product** and see what Zubaan does, a fictional example, and its scope limits.
2. **Enter as a guest** and begin a new work conversation or open the fictional demo. There is no real account/login system.
3. **Choose language and input mode.** Use Hindi/English agreement speech where configured, type terms, or select a clearly labelled sample.
4. **Give deliberate consent before microphone use.** Provider processing is disclosed; voice use is not started automatically on page load.
5. **Capture and parse a bounded proposal.** The interface displays recognized/typed/sample source labels and requests clarification for missing or ambiguous material terms.
6. **Read the terms back visibly and, where supported, audibly.** The visible terms remain the reference when voice is unavailable. A planned total is not a payment balance; a proposed advance is not money received.
7. **Check comprehension.** The worker answers a specific amount-and-unit question. A comprehension response is not acceptance or consent.
8. **Choose a path.** Save a personal record after a fresh explicit personal review, invite a second role to a voluntary shared review, or discard without saving.
9. **Review and revise.** Each role reviews the current terms. A material counter-offer creates a new revision; previous approvals cannot silently carry forward. Each role makes a separate decision on the same current revision.
10. **Save deliberately and inspect/export.** Records persist locally in the same browser profile. The JSON snapshot and printable projection carry explicit limitations; SHA-256 verification detects a changed snapshot but does not prove identity, authorship, time, payment, or legal force.

---

## 4. Implemented application surfaces

| Route | Purpose and current behavior |
|---|---|
| `/` | Branded landing page, product explanation, fictional example, and entry to the app/voice demo. |
| `/app` | Guest workspace and navigation. |
| `/app/new` | Fictional agreement creation and guided review: speech/typed/sample inputs, term clarification, readback, comprehension, personal/shared paths, revisions, decisions, and explicit save. |
| `/app/voice` | Separate multilingual speech studio for selected-language transcription and exact-text playback where supported. Studio transcript is not parsed into agreement fields. |
| `/app/records` | Locally saved records in this browser. |
| `/app/records/:id` | Record terms, revision history, export and digest verification. |
| `/app/settings` | Local settings, language/motion preferences, and confirmed local data reset. |
| `/app/settings/voice` | Browser/provider capability and voice diagnostics. A capability flag is not proof of a successful provider call. |
| `/help` | Workflow explanation, provider/privacy disclosures, browser limitations, and fallback guidance. |

### Important functional details

- Deterministic parser and validators for a bounded set of daily-rate terms; amount, date, day count, unit, planned total, and advance distinctions are explicit.
- Unknown, duplicate, unsafe, malformed, or ambiguous material values should remain unresolved rather than being guessed silently.
- Comprehension repair asks for the amount **and** unit; a bare number does not establish understanding.
- Typed, sample, and live speech sources are distinguished in the product flow. `SAMPLE`, `TEXT`/`MANUAL`, and `LIVE_ASR` must not be represented as interchangeable evidence.
- Readback is a delivery action; a deliberate role decision is a separate user action.
- Same-device role handover is a prototype workflow convenience, not authentication or independent-device sharing.
- Saving is explicit. There is no automatic saving of an unreviewed proposal.
- The prototype has no payment ledger, payment reconciliation, worker scoring, hiring marketplace, remote collaboration, identity provider, or account system.

---

## 5. Speech providers and language support

### Provider routing

| Capability | Provider/route in the code | Current scope |
|---|---|---|
| Agreement STT, Hindi (`hi-IN`) | Sarvam Saaras v4, code-mixed mode | Agreement parsing/review prompts are supported for Hindi; live microphone/acoustic quality is not release-verified. |
| Agreement STT, Indian English (`en-IN`) | Deepgram Nova-3, Indian English locale | Agreement parsing/review prompts are supported for English; live microphone/acoustic quality is not release-verified. |
| Voice-studio STT | Sarvam Saaras v4 for its documented Indic locales; Deepgram is used for Indian English | Selected-language transcription only; the studio does not translate or interpret other-language transcript text as agreement terms. |
| Voice-studio TTS/read-aloud | Sarvam Bulbul v3 for supported locales | Reads the exact supplied text; does not translate. Eleven locales are listed below. |
| Keyless fallback | Typed/manual input and fictional sample | Designed to work without provider keys and continue through the same bounded validation/review workflow. |

### Voice-studio transcription locales (23)

Assamese (`as-IN`), Bengali (`bn-IN`), Bodo (`brx-IN`), Dogri (`doi-IN`), English (India) (`en-IN`), Gujarati (`gu-IN`), Hindi (`hi-IN`), Kannada (`kn-IN`), Konkani (`kok-IN`), Kashmiri (`ks-IN`), Maithili (`mai-IN`), Malayalam (`ml-IN`), Manipuri (`mni-IN`), Marathi (`mr-IN`), Nepali (`ne-IN`), Odia (`od-IN`), Punjabi (`pa-IN`), Sanskrit (`sa-IN`), Santali (`sat-IN`), Sindhi (`sd-IN`), Tamil (`ta-IN`), Telugu (`te-IN`), and Urdu (`ur-IN`).

The code has 23 STT capability entries: 22 Indian-language locales plus English (India). This list describes supported/configured routes, not verified accuracy in each language or dialect.

### Voice-studio read-aloud locales (11)

Bengali, English (India), Gujarati, Hindi, Kannada, Malayalam, Marathi, Odia, Punjabi, Tamil, and Telugu.

Agreement understanding remains limited to Hindi and Indian English. Other studio transcripts are transient and can be replayed/copied/cleared as implemented; they are not agreement fields and are not saved as agreement text.

### Consent, gateway, and data boundaries

- Provider keys are supplied as server-side environment values through `.env`/Compose. They are not passed to the browser or baked into the frontend image. Never paste key values into a public deck, issue, log, or this brief.
- The same-origin Node voice gateway proxies only speech routes; it is not a business-data API and does not store agreement records.
- Microphone capture requires deliberate user action/consent and a secure context such as localhost or HTTPS. Audio capture is limited to 15 seconds and 5 MB per request. The documented speech service uses a 30-second upstream timeout; synthesis input is capped at 500 characters. Rate limits are in-memory and per route/address, not a production distributed abuse-control system.
- Zubaan does not persist or log raw audio. Speech text is transient in the relevant view/request flow. External providers may process audio or text; their terms, account settings, pricing, retention, and regional processing are outside Zubaan's control.
- On 29 November 2026, the local capability endpoint reported Hindi STT and Indian-English STT configured, 23 STT locales and 11 TTS locales configured. It exposes capability/configuration flags only. No live Deepgram/Sarvam call, credential validity, credit balance, acoustic quality, pronunciation, or successful microphone/TTS session was verified by that check.

---

## 6. Architecture and technology

### Runtime architecture

```text
Browser (React UI, bounded domain/parser, local IndexedDB)
        │ same-origin static UI and /api/voice requests
        ▼
Unprivileged Nginx static web container ── /api/voice proxy ── Node voice gateway
        │                                                        ├─ Deepgram STT
        └─ static files + /healthz                               └─ Sarvam STT/TTS

No application server stores or synchronizes agreement records.
```

The browser holds the agreement workflow and local persistence. Docker Compose supplies the static web container and optional speech gateway. The gateway is isolated from domain persistence; its purpose is to keep provider credentials server-side and bound/validate speech requests. Browser speech providers or upstream services can process user speech outside the local app.

### Stack (pinned versions in the current lock/config)

| Layer | Technology |
|---|---|
| UI | React `19.3.1`, React DOM `19.3.1`, TypeScript `6.0.3` |
| Styling | Tailwind CSS `4.3.5`, project CSS design tokens/components |
| Build/dev server | Vite `8.4.0`, React and Tailwind Vite plugins |
| Runtime/build image | Node.js `24.13.0` pinned in the Docker build image; project engine range `>=24.13.0 <25`; npm `11.6.2` |
| Static web server | `nginxinc/nginx-unprivileged:1.29.4-alpine` pinned by digest |
| Local voice gateway | Node HTTP service, same-origin Nginx proxy, optional Deepgram/Sarvam env credentials |
| Local storage | IndexedDB schema v1 (`meta`, `records`, and `settings` stores) |
| Integrity/export | Canonical JSON, Web Crypto SHA-256, bounded JSON verification, print-safe projection |
| Tests and quality | Vitest `5.1.2`, Playwright `1.65.1`, ESLint `10.15.0`, Prettier `3.10.1`, TypeScript strict checking |
| Delivery | Docker Compose v2, GitHub Actions CI workflow, loopback-bound local web port |

The README shows React, TypeScript, and Docker technology logos linked through techicons.dev. Product UI icons are implemented as in-repository SVG components rather than an external premium icon package.

### Storage and integrity

- IndexedDB is local to the browser origin/profile. The app has no cloud account, sync, or server backup.
- Explicitly saved records contain bounded revisions, provenance, and role-level review information.
- Canonical SHA-256 comparison can detect changes against a retained exact snapshot. It is not a digital signature and cannot establish identity, authorship, time, or legal validity.
- Local browser storage can be cleared or evicted. Exported files are outside the app's reset capability. There is no secure deletion or restore guarantee.
- The privacy model is synthetic prototype use only; do not enter real worker employment or personal data.

---

## 7. UI/UX and visual work completed

The UI evolved from a minimal feasibility screen into a branded responsive product experience. Implemented work includes:

- A branded landing page with Zubaan wordmark/mark, product narrative, hero area, fictional example, and clear guest/demo entry points.
- Navigation that links the workspace, records, voice studio, settings/help, and theme control as relevant to the current route.
- Light and dark themes with design tokens and theme-aware cards, borders, text, controls, and states.
- Custom in-repository SVG icons for interface controls and status marks. The README includes selected real technology logos; the app does not depend on a paid icon service.
- More structured product screens: voice consent, provider status, review/readback cards, progress/step cues, term tiles, error/status messages, and explicit sample/source labeling.
- Responsive treatment for narrow phone and desktop widths. A regression specifically checks shared-review action controls remain separated and inside the card at 320, 390, 768, and 960 px in light and dark themes.
- Visible keyboard focus, semantic headings, accessible names/live announcements in guided screens, and `prefers-reduced-motion` handling.
- Hero entrance animations, optional scroll-reveal effects where CSS view-timeline support exists, and reduced-motion safeguards. These are progressive enhancements, not guaranteed identical effects in every browser.
- Help/voice diagnostics that explain capability limits rather than claiming that browser API detection proves an actual working microphone or voice.

### UI/UX quality that still needs validation

- A human screen-reader and keyboard pass has not been signed off.
- Contrast and 44 px target-size goals need manual confirmation at the specified 320/360/768/1280 px widths; automated layout checks are not a WCAG conformance claim.
- Real speech, permission timing, audible TTS, and failure/retry presentation need physical branded-Chrome verification.
- No usability study or user acceptance research is recorded. “Apple-like” or “enterprise-grade” is a design aspiration, not an independently measured quality label.
- The account/authentication experience is intentionally absent. Do not add fake login/sign-up actions or imply user accounts exist.

---

## 8. Safety, privacy, and product limitations

Zubaan currently:

- Uses fictional examples only; no real worker data should be used in demo or tests.
- Does not verify a person's identity, authority, or consent beyond the explicit UI action in a same-device prototype.
- Does not create an e-signature, legal contract opinion, proof of work, proof of payment, payroll record, or wage-recovery outcome.
- Does not maintain an earned/paid payment ledger. A proposed advance is not money received; planned total is not a payment balance.
- Does not have login, multi-user authorization, independent-device sharing, cloud synchronization, or a secure vault.
- Does not guarantee offline first-load behavior, offline speech recognition, service-worker support, browser storage durability, or provider availability.
- Does not store raw audio, but a configured upstream provider may process audio/text under its own terms. Clearing Zubaan cannot recall provider-side copies or delete user-exported files.
- Does not interpret transcripts from the additional voice-studio languages as agreement commitments.
- Does not claim production scalability, audited security certification, accessibility conformance, legal compliance, or a formal threat assessment.

P1 ledger items (FR-15–17 / T-17–19) remain deferred under the approved freeze. Future items FR-18–19 / T-20–21 (closure and authenticated access) are outside this project phase set.

---

## 9. Engineering improvements and phase history

The project was delivered as a sequence of reviewed phase PRs. Older handoff files are historical snapshots and sometimes describe what was pending at the time they were written; when statuses conflict, use current `main`, the latest Phase 07 handoff, release checklist, and this brief.

| Phase | Work represented in the merged product |
|---|---|
| 01 — Foundation and voice feasibility | Keyless React/Vite/TypeScript shell; fictional sample and help; typed domain/voice contracts; browser speech adapters; consent/cancel handling; provenance labels; Docker/Nginx baseline, health/security headers, initial CI and tests. The planned physical speech preflight was not proven by API detection. |
| 02 — Core domain and vertical slice | Strict bounded term/date/money validation; typed revision and decision model; deterministic canonical data; IndexedDB schema/repository; reducer and session controller; explicit save/review boundaries. |
| 03 — Multilingual voice intelligence | Unicode/Hindi normalization, Devanagari digit support, bounded Hindi/English/Romanized lexicon, number/date parsing, field extraction, localized prompts, rate-unit comprehension repair, integration into guided product flow. Later provider expansion remains separately scoped to the voice studio. |
| 04 — Trust/security/persistence | Canonical export snapshots, bounded import/verification behavior, SHA-256 digest checks, print-safe output with disclaimers, persistence/integrity safeguards, threat review. |
| 05 — Evaluation | Deterministic evaluation metrics and synthetic test tooling, explicit denominators and null empty-slot results, parser/domain branch coverage thresholds. Live 40-attempt benchmark remains unrun. |
| 06 — Product experience | Visual tokens, component/card/input refinements, dark/light behavior, responsive layout, semantic heading/status treatment, focus-visible and reduced-motion support. Human accessibility and voice rehearsal remain pending. |
| 07 — Integration and release readiness | CI workflow, pinned Docker build/runtime review, release checklist/security/dependency record, isolated keyless smoke, clean local clone evidence, full release evidence packet and handoff. The phase is not release-approved because mandatory human/external gates are pending. |

### Post-phase product recovery and speech expansion

- The agreement UI was wired back into the existing deterministic domain/session flow after an earlier audit found the app experience did not expose the complete workflow clearly.
- Agreement review cards, save/reload/export, role-bound shared review, comprehension checks, revisions, decline-to-personal flow, deep links, reset, and responsive fixes received focused regression coverage.
- An isolated multilingual voice studio was added rather than silently expanding agreement interpretation to all languages.
- The voice gateway received input validation, body/time limits, upstream timeouts, normalized errors, per-route rate limiting, and credential separation. Mock gateway tests verify request routing, not real provider quality.
- A Windows Prettier line-ending configuration adjustment prevents CRLF checkouts from appearing unformatted in local formatting checks.
- Shared-review action overlap was fixed and covered at several viewport widths and both themes.

### Recent notable merged PRs

| PR | Change |
|---|---|
| [#8](https://github.com/Monolithic-Dev/Zubaan/pull/8) | Accessible conversation polish |
| [#9](https://github.com/Monolithic-Dev/Zubaan/pull/9) | Phase 07 CI/release-readiness base |
| [#10](https://github.com/Monolithic-Dev/Zubaan/pull/10) | Expanded README |
| [#12](https://github.com/Monolithic-Dev/Zubaan/pull/12) | Branded responsive landing experience |
| [#14](https://github.com/Monolithic-Dev/Zubaan/pull/14) | Voice setup/support UI |
| [#15](https://github.com/Monolithic-Dev/Zubaan/pull/15) | Core product workflow recovery |
| [#16](https://github.com/Monolithic-Dev/Zubaan/pull/16) | Multilingual speech studio/provider expansion |
| [#17](https://github.com/Monolithic-Dev/Zubaan/pull/17) | Shared-review responsive overlap fix |
| [#18](https://github.com/Monolithic-Dev/Zubaan/pull/18) | Cross-platform Prettier line-ending fix |
| [#19](https://github.com/Monolithic-Dev/Zubaan/pull/19) | Keyless Compose smoke evidence |
| [#20](https://github.com/Monolithic-Dev/Zubaan/pull/20) | Local clean-clone smoke evidence |
| [#21](https://github.com/Monolithic-Dev/Zubaan/pull/21) | Complete Phase 07 evidence packet |

PR numbers not listed here are earlier foundation/phase increments; consult Git history for the complete chronological sequence. Merging a PR is not equivalent to passing its failed/blocked check or receiving a release sign-off.

---

## 10. Test, build, and security evidence

### Recorded local validation (28 November 2026)

| Check | Recorded result | What it establishes / does not establish |
|---|---|---|
| `npm run format:check` | Passed on the Windows checkout after the cross-platform fix | Formatting check for configured source/test files; not release acceptance by itself. |
| `npm run lint` | Passed | Static lint rules; not correctness proof. |
| `npm run typecheck` | Passed | TypeScript type validation; not runtime or browser proof. |
| `npm test` | 65 Vitest tests + 6 Node gateway tests passed | Deterministic unit/domain/gateway behavior under test; gateway upstream calls are mocked. |
| `npm run eval:synthetic` | 2 evaluator tests passed | Synthetic evaluation code runs; not the 60-case manifest or real-speech accuracy. |
| `npm run test:coverage` | Passed; NLP/parser branches 91.25%, domain branches 81.81%, total branches 65.94% | Enforced 80% branch thresholds apply to NLP/parser and domain groups, not every module. |
| `npm run build` | Passed | Production frontend compiles; does not prove browser speech or external provider access. |
| `npm run test:e2e` | 18 Playwright tests passed | Deterministic browser flows, viewport and theme checks; not physical microphone, screen-reader, or live provider proof. |
| `npm audit --omit=dev`; `npm audit` | Each reported zero vulnerabilities on 28 Nov | Dated registry audit snapshot only; not a security certification or future guarantee. |
| Docker clean-clone `--no-cache` build | Pinned Node 24 image ran `npm ci` and production build; 205 packages audited, zero npm advisories at that time | A local clone on the same workstation, not an anonymous second machine/public clone. |
| Keyless clean-clone smoke | `/healthz` returned `200`/`ok`, voice capability unavailable without keys, 18 Playwright tests passed | Keyless local startup and deterministic UI behavior; not live speech. Full record: [`CLEAN_CLONE.md`](release/CLEAN_CLONE.md). |

### GitHub CI and repository controls

- The recent PR checks, including PR #21, concluded `failure` with **zero job steps**. No GitHub runner executed application checks, so these are not code-level test failures and are not passing CI either.
- Earlier workflow failures reported an account payment/spending-limit issue. Re-enable valid Actions execution and obtain a real green run before release.
- The repository is private. The authenticated branch-protection/review-policy endpoint could not be verified under the repository's current GitHub plan. Do not infer that no review rules exist from the missing API response.
- A private local clone does not satisfy the required anonymous public clone. Publication needs the owner's explicit repo visibility decision; it has not been changed here.

### Host/tooling caveat

The workstation had host Node `v26.5.0`, outside the supported Node `>=24.13.0 <25` range, and host npm cache access was denied during a clean-clone attempt. The pinned Node 24 Docker build path passed. Use the specified Node/npm version for host development checks.

---

## 11. Release readiness: what is done and what is not

### Completed or locally verified

- Seven implementation phases exist in the approved plan; current application changes and phase PRs are merged into `main`.
- Product routes and primary typed/sample/shared-review workflow are integrated into the app.
- Keyless Compose build/start and local health behavior were observed.
- Local no-env clone build and browser E2E passed with the limitations above.
- Current app health on local port 8082 returned `ok` when this brief was prepared.
- The capability endpoint reported credentials configured for both supported agreement STT locales, 23 total STT locales, and 11 TTS locales. This is configuration-only evidence.
- Release documentation now has a current checklist, traceability record, clean-clone record, performance protocol, security review, demo plan/evidence status, pitch outline, release notes, rollback, and submission manifest.

### Still blocking release/submission

1. **Remote CI:** a valid GitHub Actions run with real workflow steps and passing required checks.
2. **Repository policy:** verify review/check rules and public repository readiness.
3. **Independent clean clone:** a teammate/second-machine profile with Docker Compose, no `.env`, no API key, no browser data, and signed-out access. The repo must be public for the anonymous-clone requirement.
4. **Physical voice:** branded desktop Chrome microphone permission, actual Hindi and English ASR, audible TTS, cancellation/retry/fallback, and explicit source labels.
5. **Live benchmark:** 40 consented real utterances from at least two speakers (12 Hindi, 12 English, 16 mixed per the frozen protocol), with denominators and actual environment/provider records. No thresholds may be fabricated or waived silently.
6. **Full live two-person flow:** proposal, rate-unit misunderstanding, repair, material counter-offer, fresh revision, independent role-level comprehension/decisions, deliberate save, and export.
7. **Performance:** reference-device warm workflow target and p95 local operation measurement for up to 100 synthetic records. No measurement is recorded yet.
8. **Accessibility:** keyboard, focus, screen-reader labels/status, target sizes, contrast, and required width checks by a human reviewer. Automated layout tests are not a conformance report.
9. **Pitch assets:** an actual <=180 second video with real voice and a selectable-text PDF checked for consistency with the candidate. Neither artifact is in the repository.
10. **Competition/lead approval:** verify the authenticated rubric, deadline, public repo requirement, asset visibility, exact final SHA, and obtain lead/peer sign-off. No submission has been made.

The release checklist is intentionally **NOT_RELEASE_READY**. Do not describe these gates as done in a deck.

---

## 12. Ideas for future improvement (not approved implementation scope)

Use these as options for review, not a commitment or a Phase 08 specification. Prioritize release blockers and observed user evidence before adding features.

### First: finish and validate the current product

- Clear CI billing/runner availability and produce a real passing CI run.
- Complete one documented independent keyless clone and public/signed-out check after owner approval.
- Conduct the real provider/microphone/voice benchmark and end-to-end two-person rehearsal.
- Complete manual accessibility and performance protocols; fix any verified defects with regression coverage.
- Make the demo and pitch deck match the exact release candidate and clearly show source labels/limitations.

### Possible product/design improvements after release evidence

- Refine guided-language copy and step-by-step rate-unit teaching using reviewed participant feedback.
- Improve recovery UX for microphone denial, unsupported locale, quiet/noisy rooms, provider timeout, and TTS unavailability; test actual device behavior first.
- Add language-specific agreement support only after human-reviewed prompts, parsing rules, comprehension questions, and evaluation sets exist for each locale. A transcription locale alone does not authorize agreement interpretation.
- Offer an explicitly user-controlled accessibility/readability mode (larger text, clearer playback controls, language choice) after screen-reader/keyboard review.
- Improve local record discovery and export usability while preserving local-only storage boundaries and explicit save/reset semantics.
- Consider a first-run guided demo or short product tour that uses fictional data and labels sample output unmistakably.
- Improve observability only with privacy-preserving aggregate diagnostics; do not add transcript/audio telemetry by default.

### Larger features requiring a separate approved architecture/security phase

- Multi-device collaboration, real accounts, remote sync, recovery/backups, and secure access control.
- Payment/work event ledger or payment confirmations; these are P1 and intentionally deferred. They require exact domain rules, two-party event acknowledgements, dispute handling, privacy review, and a full test matrix.
- Additional locales for interpreted agreements, beyond the current Hindi/English workflow.
- Integrations with payroll, banks, government systems, or legal services. None exists and none should be implied.
- AI/LLM extraction or translation. Current product uses deterministic bounded parsing; adding probabilistic interpretation would change risk, cost, privacy, and validation requirements and needs separate authorization.

For every proposed feature, require a user problem, measurable acceptance criteria, data/consent impact, threat/privacy analysis, design/API changes, migration plan if needed, and regression tests before implementation. Do not turn this section into an unreviewed roadmap.

---

## 13. PowerPoint storyline based only on verified facts

The deck should be concise and visual, and it must say **prototype**. Do not imply production readiness. Use screenshots from the current exact `main` build, fictional content, and clear source labels. A suggested 10-slide story:

| Slide | Story | Safe visual/evidence |
|---|---|---|
| 1. Zubaan | “Speak. Understand. Agree. Track.” Explain that this is a voice-assisted prototype for reviewing short daily-rate terms. | Current landing screenshot and one-line synthetic-only disclaimer. |
| 2. The communication gap | A daily rate can be confused with a total; an advance can be confused with money already received. | Simple ₹700/day × 3 days = planned ₹2,100 diagram; label it fictional and not a balance. |
| 3. Who it is for | One worker and one hirer discussing a short fictional job in INR. | Two role cards; state that self-selected roles are not identity verification. |
| 4. How the flow works | Propose → inspect → clarify → check understanding → optionally review together → decide → save. | Annotated screenshots of current product screens. |
| 5. The differentiator | A comprehension check requires rate **and** unit; “I understand” is not acceptance. | Show a daily-rate/total mismatch and the targeted clarification. Avoid efficacy claims. |
| 6. Voice and language | Agreement flow: Hindi and Indian English. Separate studio: 23 configured transcription locales, 11 configured TTS locales. | Provider routing diagram. Label counts as configuration/support scope, not language accuracy. |
| 7. Privacy and architecture | Local browser records, optional same-origin voice gateway, keys server-side, explicit microphone consent, provider processing disclosed. | Architecture diagram and “no raw audio persisted by Zubaan”; include provider caveat. |
| 8. Trust and limits | Exact revisions, separate role-level decisions, explicit save, local export/digest. | Revision timeline and boundary list: not identity, legal signature, payment proof, or secure vault. |
| 9. What is verified | Local automated tests and keyless clean-clone checks. | 65 Vitest + 6 gateway tests, 18 Playwright tests, 2 synthetic eval tests; note CI jobs did not run and tests do not prove live voice. |
| 10. Current stage and next gates | Release-readiness hardening; live voice, public clone, manual accessibility, performance, assets, CI and sign-off remain. | Simple checklist with pending items; finish with a truthful ask for review/validation. |

Potential appendix slides: detailed architecture, all language codes, test coverage percentages, release checklist, security/privacy boundaries, and proposed next work. Include appendices only if they improve the presentation rather than overwhelming the main story.

### Claims suitable for a presentation

- “The prototype guides people through reviewing fictional daily-rate terms.”
- “Typed, sample, and optional speech inputs use bounded validation and visible source labels.”
- “The shared-review flow supports a current-revision comprehension check and separate role-level decisions.”
- “In local automated checks, 18 Playwright tests passed on the implementation tree.”
- “A local keyless Docker clone built and passed its deterministic browser suite.”
- “At the time of this brief, the capability endpoint reported 23 STT and 11 TTS locales configured.”

### Claims to avoid unless new evidence is obtained

- “Production ready,” “enterprise certified,” “fully accessible,” or “Apple quality.”
- “Accurate in 23 languages,” “real-world validated,” “improves comprehension,” or any user success rate without a reviewed live benchmark/study.
- “AI understands any language,” “offline voice,” “secure vault,” “private by design” without bounded explanation, or “data never leaves the device.”
- “Verified worker/hirer,” “legally binding,” “proof of agreement,” “proof of payment,” or “guaranteed wage recovery.”
- “CI passed” or “all tests passed in GitHub.” GitHub checks failed before job execution.
- “Public GitHub repository” or “anyone can clone”; the repository is private at present.

---

## 14. Sources of truth in this repository

These files contain implementation detail that complements this standalone brief:

- [`README.md`](../README.md) — product explanation, routes, setup, technology and user-facing limitations.
- [`docs/architecture/01_PRODUCT_REQUIREMENTS.md`](architecture/01_PRODUCT_REQUIREMENTS.md) — users, P0/P1 scope, FR/NFR and acceptance.
- [`docs/architecture/02_TECHNICAL_ARCHITECTURE.md`](architecture/02_TECHNICAL_ARCHITECTURE.md) — module boundaries, data types, persistence, decisions and export architecture.
- [`docs/architecture/03_INTELLIGENCE_AND_EVALUATION.md`](architecture/03_INTELLIGENCE_AND_EVALUATION.md) — parser scope, synthetic/live evaluation protocols and thresholds.
- [`docs/architecture/04_ENGINEERING_SECURITY_OPERATIONS.md`](architecture/04_ENGINEERING_SECURITY_OPERATIONS.md) — threat controls, operational limits, test IDs and release gates.
- [`docs/architecture/05_PRODUCT_EXPERIENCE_DELIVERY.md`](architecture/05_PRODUCT_EXPERIENCE_DELIVERY.md) — design and delivery guidance.
- [`docs/architecture/ARCHITECTURE_REVIEW_AND_FREEZE.md`](architecture/ARCHITECTURE_REVIEW_AND_FREEZE.md) — approved scope boundaries and release decision framework.
- [`docs/architecture/ADR-VOICE-PROVIDERS.md`](architecture/ADR-VOICE-PROVIDERS.md) — Deepgram/Sarvam routing and speech gateway boundaries.
- [`docs/implementation/PHASE_07_HANDOFF.md`](implementation/PHASE_07_HANDOFF.md) — latest phase status and evidence/blockers.
- [`docs/release/RELEASE_CHECKLIST.md`](release/RELEASE_CHECKLIST.md), [`RTM_EVIDENCE.md`](release/RTM_EVIDENCE.md), [`CLEAN_CLONE.md`](release/CLEAN_CLONE.md), [`PERFORMANCE.md`](release/PERFORMANCE.md), [`SECURITY_SCAN.md`](release/SECURITY_SCAN.md) — current release evidence records.
- [`docs/release/DEMO_SCRIPT.md`](release/DEMO_SCRIPT.md), [`DEMO_EVIDENCE.md`](release/DEMO_EVIDENCE.md), [`PITCH_DECK_OUTLINE.md`](release/PITCH_DECK_OUTLINE.md), [`SUBMISSION_MANIFEST.md`](release/SUBMISSION_MANIFEST.md) — asset plan and pending state.

Earlier phase handoffs are historical. Some contain statuses that were true before later integration/recovery work and should not override the current app or Phase 07 evidence.

---

## 15. Prompt to give another ChatGPT conversation

Use this prompt after attaching or pasting the entire Markdown file:

> Read the complete Zubaan project status and PPT brief. First summarize the product accurately and identify any contradictions, missing evidence, design risks, and release blockers. Treat `RELEASE_BLOCKED_PENDING_HUMAN_EVIDENCE` as the current state; do not claim that configured voice capabilities mean live speech works. Do not invent metrics, user research, approval, public availability, or legal/security claims. Then propose improvements in three groups: (1) immediate release-blocking fixes/evidence, (2) low-risk product/UI/UX improvements compatible with the existing seven-phase architecture, and (3) larger features requiring a separate architecture/security approval. For each proposal include user problem, value, scope, dependencies, data/privacy/security impact, UI flow, measurable acceptance criteria, test plan, risk, and prioritization. Preserve synthetic-only use, explicit consent, source labels, local-first record semantics, and the deferred P1/future boundaries unless a clear approved change is proposed. Finally, create a PPT outline that uses only the facts in this brief, distinguishes implemented code from measured outcomes, and visually explains the product flow, architecture, safeguards, evidence, limitations, and next gates. Mark every claim that needs new evidence. Do not start implementation or silently create a Phase 08 plan.

---

## 16. One-sentence handoff

**Zubaan is a seven-phase browser prototype for fictional Hindi/English daily-rate work conversations, with a separate multilingual voice studio and local review/export flow; it is in Phase 07 release-readiness hardening, not release-ready, because live speech, public/independent validation, accessibility/performance evidence, GitHub CI, presentation assets, and human sign-off remain outstanding.**
