# Zubaan — Complete PPT Source of Truth

**Purpose:** Complete, evidence-aware project brief for creating a presentation, pitch deck, or demo slides about Zubaan. This file is written to be handed to ChatGPT or a presentation designer as the primary content source.

**Evidence snapshot:** 30 November 2026 (Asia/Kolkata)  
**Repository:** `Monolithic-Dev/Zubaan`  
**Current baseline:** `main`, merge commit `eb5ed6d087c9e71b7ea613ada40e9541e7ab5246` (PR #26)  
**Product status:** Functional browser prototype; deployment configuration is merged; Render services are not yet deployed.  
**Recording status:** Demo recording is intentionally deferred until after deployment and deployed-app verification.

> This report distinguishes implemented behavior from automated evidence, human evidence, deployment configuration, and future ideas. Do not turn an untested capability, product hypothesis, or proposal into a verified result.

## How to use this file

Use the opening sections as the product narrative and the slide storyboard as the recommended deck structure. The technical sections provide backup detail for architecture, implementation, safety, testing, and Q&A. The final section gives a ready-to-use instruction prompt for generating a polished presentation.

When the deck is created, preserve the status labels in this document. In particular, do not call the app a production service, claim that a live Render deployment exists, or describe mocked/test speech as a successful real-provider speech test.

## 1. Executive summary

Zubaan is a browser prototype that helps people review short work-term conversations. It turns a fictional proposal into visible, structured terms, supports Hindi and Indian English agreement flows, asks users to review key values, and lets users explicitly save a local copy in their browser.

The product focuses on making specific details easier to inspect together: the work, planned duration, daily rate, planned total, proposed advance, and payment due date. It uses deterministic parsing and explicit clarification for supported inputs; it does not silently turn uncertain speech into a confirmed term.

The current app is a **local-first, guest-oriented prototype**, not an account-backed workforce platform. It does not establish identity, legal consent, enforceability, work completion, payment, dispute prevention, or market impact. Records remain in the browser's IndexedDB. Speech provider calls, when used, send audio or text to the selected external provider under that provider's policies.

The approved seven implementation phases have been completed in the repository. The latest work adds a Render Blueprint for a public web app and private voice gateway. Local Docker verification and GitHub CI passed for that configuration. **The Blueprint still needs to be created in Render; there is no deployed Render URL yet.** Real microphone/provider operation, manual accessibility review, and a final recorded demo remain outstanding.

### One-sentence pitch

**Zubaan is a voice-oriented browser prototype that helps people say back and review fictional daily-rate work terms before choosing what to save.**

### Short pitch (30 seconds)

“Short work conversations can leave important details hard to compare, such as a daily rate versus a total or a proposed advance versus money received. Zubaan makes supported terms visible, provides Hindi and Indian English voice paths where configured, and asks people to review the details. Records are saved locally only when the user chooses. This is an early prototype: it does not verify identity or consent, create a legal agreement, or confirm payment.”

## 2. Product context

### Intended problem and product hypothesis

The product starts from the hypothesis that making a small set of work terms visible and reviewable may help people notice misunderstandings in short daily-rate work conversations. This project has not established how common the problem is, whether the proposed workflow improves outcomes, or whether workers and hirers would adopt it.

Use this framing in a deck:

- **Motivation:** work details can be discussed verbally or informally, and units or payment status can be easy to confuse.
- **Prototype response:** make supported terms explicit, read them back, let people correct them, and keep a user-controlled local copy.
- **Evidence boundary:** this is a product hypothesis and a working prototype, not a measured social impact result.

Do not use an unsourced national market-size estimate, claim prevalence of wage theft or disputes, or imply that all informal work is exploitative. Add dated primary research and user interviews before making those claims.

### Intended participants and context

Potential users include workers and small hirers or contractors discussing short jobs. Personas in earlier planning material are illustrative, not research participants. The project has not completed a representative user study, validated device access, established geographic fit, or assessed adoption.

Examples of work contexts mentioned in product planning include painting, masonry, carpentry, plumbing, loading, and domestic work. These examples describe possible contexts; they do not establish that the app was tested with those occupations.

## 3. Core fictional example

The built-in sample is fictional and intended to demonstrate the interface. A representative sample includes:

- Painting work
- Three planned days
- ₹700 per day
- ₹2,100 planned total if all three planned days are worked
- ₹500 proposed advance, explicitly **not received**
- A displayed payment due date

The planned total is arithmetic based on planned days and rate; it is not an amount paid or guaranteed. The proposed advance is not a payment event. Names and any dates shown in a demo must remain fictional.

## 4. Product workflow

The core product flow is:

1. A visitor opens the product landing page and enters the guest workspace.
2. The user starts a fictional proposal or selects the clearly labeled sample.
3. They choose an available input route: typed terms, sample input, or configured speech.
4. Speech use is deliberate. The interface discloses that audio may be sent to an external provider and requests consent before capture or transcription.
5. A bounded parser extracts supported fields. Unsupported or ambiguous values require user clarification; the application should not invent them silently.
6. The terms are shown in a structured summary with values and units kept distinct.
7. The user reviews the read-back, including daily rate versus planned total and proposed versus received advance.
8. A targeted teach-back prompt can ask the user to distinguish a daily rate from a total. A mismatch can be explained and corrected.
9. A material change creates a new revision. Decisions tied to an older revision do not carry forward to the changed revision.
10. Users may continue with a personal path or choose a shared review flow. Role selection is self-declared, not verified identity.
11. Saving is a separate, explicit action. Saved records are stored in the current browser profile.
12. The user may inspect revision history, export a local snapshot, verify its digest, remove an individual record after confirmation, or reset local data.

### Important terms in the interface

| Term | Product meaning |
|---|---|
| Daily rate | Amount associated with one day of work; distinct from the planned total |
| Planned total | Rate multiplied by planned days, assuming every planned day is worked |
| Proposed advance | A proposal or expectation; not money received |
| Review | A user action showing they reviewed the displayed terms; not acceptance or legal consent |
| Role | A self-selected worker/hirer perspective in a shared-device flow; not identity authentication |
| Revision | A specific version of the terms; a material change requires renewed review |
| Digest | A hash used to detect a change in a snapshot; not authorship, identity, consent, or timestamp proof |

## 5. Implemented user-facing capabilities

### Main application areas

| Route | Function |
|---|---|
| `/` | Product landing page and fictional example |
| `/app` | Guest workspace and local overview |
| `/app/new` | New proposal, guided conversation, read-back, review, and save choices |
| `/app/voice` | Speech studio for transcription and spoken text |
| `/app/records` | List of records saved in this browser |
| `/app/records/:id` | Saved terms, revision history, export, and confirmed local deletion |
| `/app/verify` | QR proposal handoff verification and digest check |
| `/app/pitch` or pitch route | In-app product/pitch overview (verify current route before recording) |
| `/app/settings` | Local language, appearance/motion preferences, and data reset |
| `/app/settings/voice` | Voice diagnostics and capability information |
| `/help` | Product explanation, speech guidance, and limitations |

The internal route constants include home, workspace, new agreement, records, record detail, verification, pitch deck, settings, voice diagnostics, help, and not-found states. Confirm the actual deployed URL paths against the current app before capturing slides, especially for the pitch route.

### Local records and export

- Uses IndexedDB in the current browser origin/profile.
- The code enforces a maximum of 100 saved records and has automated regression coverage for rejecting the 101st save without changing existing records.
- Individual deletion is confirmed and guarded against stale writes.
- Settings can reset local records and preferences after a confirmation.
- A record can be exported as a bounded JSON snapshot with canonicalization and a SHA-256 digest check.
- The export digest detects payload changes relative to the snapshot's digest; it is not a signature or trusted timestamp.
- Browser storage can be cleared, evicted, or accessed by another person using the same device/profile. It is not a secure vault or backup.

### QR proposal handoff

The app can generate a QR/link handoff containing proposal terms and a SHA-256 digest. The receiver can inspect the payload and detect changes. The link can expose its terms to anyone who receives it. The digest does not authenticate who created or sent the payload, prove that anyone agreed, or establish legal enforceability.

### Optional UPI intent

After a user enters a recipient VPA, the app can form a user-initiated `upi://pay` intent and QR for a payment app. Zubaan does not verify the recipient, initiate/settle a payment itself, validate fees or eligibility, or confirm receipt. Leave the recipient blank in the demo.

### Vernacular glossary

The Hindi/English glossary includes illustrative explanations for terms such as **Dihadi/Roz**, **Peshgi/Bayana**, **Kharcha**, **Theka/Lumpsum**, **Hisaab**, and **Hafta**. It provides browser-based pronunciation where available. These examples are not legal translations and have not been independently validated with the intended communities.

## 6. Voice and language support

There are two different language scopes; keep them separate in the deck.

### Agreement understanding

Agreement term extraction is deliberately limited to Hindi (`hi-IN`) and Indian English (`en-IN`), including bounded supported code-mixed patterns. It does not interpret unrestricted conversation or turn every transcription language into agreement understanding.

### Speech studio transcription and playback

The gateway currently lists 23 STT locales. Sarvam is used for the Sarvam-supported locales; Deepgram is used for Indian English. TTS is available for 11 listed locales through Sarvam Bulbul. A listed/configured locale is not proof of quality, working credentials, or successful playback.

| Capability | Current code configuration |
|---|---|
| Hindi agreement STT | Sarvam Saaras v4, code-mixed mode where configured |
| Indian English agreement STT | Deepgram Nova-3 |
| Sarvam speech-studio STT | Saaras v4, selected locale from the 23-locale list |
| Speech synthesis | Sarvam Bulbul v3 for supported locales |
| Browser speech fallback | Device/browser dependent; presence of an API/voice does not prove audible or suitable output |
| User-provided typed terms | Keyless fallback |
| Fictional sample | Keyless fallback, explicitly marked as a sample |

**STT locale list (23):** Assamese, Bengali, Bodo, Dogri, English (India), Gujarati, Hindi, Kannada, Konkani, Kashmiri, Maithili, Malayalam, Manipuri, Nepali, Marathi, Odia, Punjabi, Sanskrit, Santali, Sindhi, Tamil, Telugu, and Urdu.

**Configured TTS locales (11):** Bengali, English (India), Gujarati, Hindi, Kannada, Malayalam, Marathi, Odia, Punjabi, Tamil, and Telugu.

The app asks users to select a language; it does not claim to infer or switch to the correct language automatically. TTS reads the selected text; it is not a translation service.

### Audio and request bounds

Current gateway code caps uploaded audio at 5 MB, caps synthesis text at 500 characters, and rate-limits per client/route (12 transcription requests and 20 synthesis requests per minute in the current in-memory limiter). These are code limits, not a tested capacity guarantee. In-memory limits reset with service restarts and are not distributed abuse prevention.

Microphone use requires explicit user action/consent and a secure context such as HTTPS or localhost. Audio is held for the provider request and is not intentionally saved by Zubaan. The provider processes the request remotely; provider retention and processing are governed by the provider's terms/account settings. Transcripts stay in the current page unless the user copies them; the product does not persist raw transcripts as records.

### Real provider validation status

Automated tests exercise mocked provider responses and route behavior. They are not live speech tests. API keys being configured only changes capability flags. They do not prove accepted credentials, available quota, transcription accuracy, pronunciation quality, latency, or working microphone permissions. A consented real-provider test remains necessary after deployment.

## 7. Architecture

```mermaid
flowchart LR
  Browser[React browser app] -->|typed / sample / consented audio| Flow[Bounded session flow]
  Flow --> Parser[Rule-based candidate extraction]
  Parser --> Confirm[Explicit user clarification]
  Confirm --> Terms[Validated work terms]
  Terms --> Revision[Versioned revision and decisions]
  Revision --> Readback[Visible and optional spoken read-back]
  Readback --> Review[Personal path or shared review]
  Review -->|explicit save| DB[(IndexedDB in this browser)]
  DB --> Export[Canonical snapshot and digest export]
  Browser -->|same-origin /api/voice| Nginx[Nginx web service / proxy]
  Nginx -->|private network| Gateway[Private Node voice gateway]
  Gateway --> Sarvam[Sarvam STT / TTS]
  Gateway --> Deepgram[Deepgram STT]
```

### Engineering boundaries

- The client and deterministic domain/session logic own agreement state transitions.
- Speech models/transcription can propose text; they do not commit a term or accept a proposal.
- The browser uses explicit save boundaries; there is no server-side user agreement database.
- The Node voice gateway holds provider keys and exposes bounded health, capability, transcription, and synthesis endpoints.
- Nginx serves the built frontend, proxies only `/api/voice/*`, applies security headers, and returns a simple health response.
- The voice service is private in the Render Blueprint; the public web service is the only intended public endpoint.
- Docker Compose remains the local two-service setup. Render uses its own Blueprint with separate services rather than running Compose.

### Repository map for presentation/Q&A

| Area | Main code location |
|---|---|
| App entry and routes | `src/app/` |
| Domain terms, validation, revisions | `src/domain/` |
| Bounded parsing and normalization | `src/nlp/` |
| Session flow and controller | `src/app/sessionController.ts` and related app files |
| Browser persistence | `src/persistence/` |
| Voice adapters and language definitions | `src/voice/` |
| Speech gateway | `server/voice-gateway.mjs`, `server/speech-languages.mjs` |
| Export and digest verification | `src/export/` |
| UI components and styles | `src/ui/`, `src/styles.css` |
| Playwright browser checks | `tests/e2e/` |
| Unit tests | `tests/unit/` |
| Render infrastructure | `render.yaml`, `Dockerfile`, `Dockerfile.voice`, `nginx/default.conf.template` |

## 8. Technology stack

Versions below are taken from the current repository package declarations at this snapshot. Container images are digest-pinned; npm dependency versions are lockfile-pinned.

| Layer | Technology |
|---|---|
| UI | React 19.3.1, React DOM 19.3.1 |
| Language | TypeScript 6.0.3, strict compiler checks |
| Styling | Tailwind CSS 4.3.5, CSS custom-property design tokens |
| Build/dev server | Vite 8.4.0 |
| Icons | Lucide React 1.84.0 |
| Typography | Self-hosted Inter Variable, Manrope Variable, Noto Sans Devanagari |
| Speech providers | Sarvam Saaras v4, Sarvam Bulbul v3, Deepgram Nova-3 |
| Persistence | Browser IndexedDB |
| Integrity | Web Crypto SHA-256 and canonical export representation |
| Runtime | Node.js 24.13.0, npm 11.6.2 (pinned project target) |
| Web runtime | Nginx unprivileged 1.29.4 Alpine image (digest pinned) |
| Containers | Docker Compose v2 locally; Render Blueprint for hosted split services |
| Tests | Vitest 5.1.2, Node built-in test runner, Playwright 1.65.1 |
| Code quality | ESLint 10.15.0, Prettier 3.10.1 |

No runtime external font host or remote icon CDN is required by the app. No LLM is involved in term interpretation. The current project has no Postgres, account system, blockchain, payment processor, or cloud sync.

## 9. UI/UX and brand presentation notes

The interface has been revised from the initial minimal feasibility screen into a branded product experience with a landing page, application shell, workflow, records, settings, help, and speech studio.

### Implemented visual elements

- Zubaan wordmark/brand mark and icon-based actions
- Consistent application navigation and responsive guest workspace
- Light and dark theme modes
- Self-hosted Latin and Devanagari font files
- Lucide icon set
- Large editorial headings and structured term cards
- Responsive layouts for phone, tablet, and desktop widths
- Focus-visible states, semantic headings, live announcements, and reduced-motion preference support
- Scroll reveals on selected marketing sections; reduced motion is respected
- Explicit banners and status messages for synthetic data, speech configuration, consent, and failures

The screenshots under `artifacts/revamp/current/` cover important routes in desktop/mobile sizes and light/dark themes. They are project artifacts, not proof that every accessibility criterion passed. The earlier `artifacts/revamp/baseline/` captures are for visual comparison.

### Recommended slide art direction

Use a premium editorial style consistent with the product: dark ink backgrounds, restrained teal/green accents, warm neutral/light theme panels, subtle gradients, generous spacing, and real product screenshots. Use Manrope/Inter for Latin copy and Noto Sans Devanagari for Hindi examples. Prefer one large interface image per slide over a crowded mosaic. Use light/dark screenshot pairs only where the contrast adds a story.

Do not add fake analytics charts, user counts, adoption metrics, impact percentages, quotes, customer logos, or testimonials. If a metric is not in this evidence report, label it as unmeasured or omit it.

## 10. Privacy, trust, and safety boundaries

### What Zubaan does not do

- Verify a person's legal or real-world identity.
- Verify that a role selector corresponds to a worker or hirer.
- Prove free, informed, or legally sufficient consent.
- Produce a legally enforceable agreement or e-signature.
- Verify work performed, hours, rate compliance, wage entitlement, or payment receipt.
- Hold money, initiate a transfer itself, confirm UPI settlement, or run a payment ledger.
- Authenticate who created/shared a QR link or exported digest.
- Provide server backup, cloud accounts, cross-device sync, or secure deletion from exported copies.
- Validate that a comprehension response represents full understanding; the targeted check only tests a narrow answer.
- Establish reduced disputes, improved wages, market fit, or broader social impact.

### Security controls represented in code/deployment configuration

- Provider credentials are server-side and excluded from the built browser bundle.
- Render configuration declares keys as dashboard-only secrets and places them on the private gateway.
- The web proxy exposes only the intended voice API route; other `/api/*` paths are denied.
- Nginx includes CSP and other response headers (including Permissions-Policy, X-Content-Type-Options, Referrer-Policy, and frame protection as covered by the existing config/tests).
- Voice request body/text sizes and route rates are bounded.
- Browser capture and speech requests support cancellation/stale-response protection in tested flows.
- Local record persistence has explicit save, bounded capacity, version/epoch checks, and confirmed deletion.

These controls do not constitute a security certification or penetration test. Avoid putting real employment, payment, identity, or participant data into the prototype.

## 11. Implementation journey: seven approved phases

The approved implementation plan contains seven phases and currently stops at Phase 07. The later/finale product proposal is future planning, not implementation authorization. Do not call new roadmap ideas “Phase 08” without a separate decision.

| Phase | Focus | Current implementation outcome |
|---|---|---|
| 01 — Foundation and voice feasibility | Product shell, bounded voice adapter contracts, deterministic sample, secure startup and early feasibility | React/Vite/TypeScript base, guest entry, speech/browser adapters and gateway foundation, health/security headers, initial tests and documentation. Physical speech feasibility still needs human evidence. |
| 02 — Core domain and vertical slice | Validated terms, records, persistence, revisions and workflow controller | Typed domain model, validation, persistence repository, state transitions, explicit decisions and save boundary. |
| 03 — Multilingual voice intelligence | Supported language paths, extraction, clarification and read-back | Bounded Hindi/English term extraction, supported locale routing, explicit clarifications and localized read-back; extended speech studio has broader transcription locale list. |
| 04 — Trust, security and persistence assurance | Exports, integrity, storage and threat boundaries | Canonical export snapshots, digest verification, print projection, local data boundaries, record limit and deletion safeguards. |
| 05 — Evaluation and benchmarking | Synthetic metrics and controlled evaluation approach | Deterministic scoring helpers and documented protocol. The frozen live 40-attempt speech benchmark and measured latency/quality evidence remain pending. |
| 06 — Product experience and UI/UX | Responsive polished screens, accessibility-oriented behaviors and themes | Branded marketing/workflow experience, visual tokens, dark/light, responsive layouts, voice studio, settings/help, screenshots and browser checks. Manual accessibility review remains pending. |
| 07 — Integration, Docker and release readiness | Container deployment, integration, CI, release evidence | Docker Compose and separate Dockerfiles, health/security behavior, docs and test workflows. Render Blueprint was added as a deployment follow-up and merged in PR #26; service creation remains pending. |

No feature in a handoff marked “pending” should be represented as complete unless the current source and current evidence confirm it. Historical handoff files can contain old status snapshots; use this report's evidence date and current commit as the deck snapshot.

## 12. Verification and quality evidence

### Latest Render-preparation evidence

For PR #26, merged as `eb5ed6d`:

- `npm run format:check` — passed.
- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `npm test` — 86 Vitest tests plus 6 Node voice-gateway tests passed locally.
- `npm run build` — passed locally.
- `docker compose config --quiet` — passed.
- `docker compose build` — both images built.
- Isolated Compose smoke — homepage HTTP 200; `/healthz` HTTP 200 with `ok`; proxied `/api/voice/capabilities` HTTP 200.
- GitHub CI and Phase 01 checks — both passed on PR #26; the Phase 01 workflow included Playwright, audit, Compose startup, service checks, and browser tests against the container.

The 86+6 local test counts are from the local `npm test` run on the Render configuration branch. The GitHub Actions workflow provided additional CI/browser validation; do not add test counts across suites unless you have checked their exact reports and overlap.

Earlier current-source verification included 27 Playwright E2E tests in the local suite (not all on the PR #26 smoke command) and a responsive route/theme screenshot matrix. Refer to current workflow reports for authoritative per-run counts.

### What these results establish

- Source typechecks, lint/format checks, tests, and production build pass for the tested revision.
- The web and gateway Docker images build.
- Local Compose networking and Nginx proxy configuration work for the tested service addresses.
- The required GitHub workflows passed for PR #26.

### What these results do not establish

- Successful Render service creation or a hosted public URL.
- Working live provider credentials, quota, account status, speech quality, or acoustic performance.
- Real microphone and speaker behavior on a target device/browser.
- A complete two-person live rehearsal.
- Accessibility conformance or manual screen-reader usability.
- Independent second-machine/public anonymous clone verification.
- A frozen real-speech benchmark, performance result, adoption, or product impact.
- Release approval, competition submission, or a final video/PDF.

## 13. Deployment status and exact remaining steps

### What is already prepared

- Root `render.yaml` defines `zubaan-web` (public) and `zubaan-voice` (private) in Singapore.
- The two services use the current `starter` compute plan declaration; Render may display current aliases/prices differently.
- `zubaan-web` is built from `Dockerfile` and has `/healthz` health check.
- `zubaan-voice` is built from `Dockerfile.voice` and has no public URL.
- `DEEPGRAM_API_KEY` and `SARVAM_API_KEY` are marked `sync: false` so values are entered in Render, not committed.
- Nginx uses `ZUBAAN_VOICE_GATEWAY_HOST` from the private service reference at deploy time.
- `docs/release/RENDER_DEPLOYMENT.md` contains a concise operational procedure.

### User steps remaining in Render

1. Refresh the open Render New Blueprint page.
2. Keep repository `Monolithic-Dev/Zubaan` and branch `main`.
3. Change Blueprint Path from `docker-compose.yml` to `render.yaml`.
4. Review the planned services, region, compute plan, and current costs shown by Render before confirming creation. The Blueprint config creates two running services and may incur recurring charges.
5. Enter `DEEPGRAM_API_KEY` and `SARVAM_API_KEY` as secrets for the private `zubaan-voice` service only. Do not paste keys in chat or add them to source control.
6. Create the Blueprint and wait for both services to deploy.
7. Verify the public web URL, `/healthz`, app routes, and private voice gateway configuration.
8. Run a consented fictional-content smoke for Hindi STT, Indian English STT, TTS, cancellation, and provider failure before recording speech claims.

**Deployment is not yet live.** The repository's public status was reported by the owner in the conversation; this report does not claim an independent visibility audit. The app has no custom domain configured in the Blueprint.

## 14. Release and recording status

The video has not been recorded. This is intentional: recording is deferred until after deployment, as requested.

The repository contains a prepared three-minute voiceover and capture plan:

- `docs/release/THREE_MINUTE_DEMO_VOICEOVER.md`
- `docs/release/DEMO_SCRIPT.md`

The planned walkthrough uses the fictional built-in sample, avoids microphone capture, uses no real VPA, and does not open a payment intent. The voice segment should reflect the actual deployed gateway status. If the gateway is unavailable, narrate the limitation accurately rather than implying live speech works.

No final public/unlisted video, pitch PDF, release tag, or competition submission is claimed in this snapshot. The demo script and existing pitch outline are planning assets, not completed media.

## 15. Remaining work and roadmap

### Immediate before recording

1. Create the Render Blueprint and review its cost.
2. Add the provider keys securely to the private gateway service.
3. Wait for deploy completion and verify health, web UI, proxy, and capabilities.
4. Test the real provider paths using fictional terms and consent; capture failures/cancellation as well as success.
5. Conduct a final browser walkthrough of the deployed release and record its commit/version.
6. Record the video only after the deployed build is stable.

### Product validation before broader claims

- Interview intended users and accessibility advocates using an approved research protocol.
- Validate the flow, terminology, translation, and expectations in a defined locale/context.
- Test safe sharing expectations for QR links and shared devices.
- Validate device/browser access, connectivity and provider costs.
- Measure speech success, error types, latency, and pronunciation on a reviewed test set with explicit denominators.
- Conduct manual keyboard, screen-reader, contrast, focus, and target-size review.
- Run an independent clean clone/deploy from a separate machine/profile.

### Future ideas (not implemented unless explicitly identified above)

Potential future work includes authenticated accounts, cross-device sharing, server-side encrypted records, account recovery, stronger invitation/role authorization, a trusted audit history, reviewed language expansion for agreement understanding, richer revision/amendment flows, a properly designed payment record ledger, feature-phone support, and human support/escalation paths. Each requires product research, privacy/security/legal review, threat modeling, funding/operations decisions, and explicit approval. Do not present them as current features or promise them as committed roadmap items.

Do not add login/signup screenshots that imply a working account system: there is no production authentication or database in this product version.

## 16. Recommended presentation structure (12 slides)

Target a clear 5–7 minute product/engineering presentation unless the organizer provides a different time limit. The 3-minute product demo is a separate artifact.

| Slide | Title | Main message | Suggested visual | Speaker notes / boundary |
|---|---|---|---|---|
| 1 | Zubaan — Review work terms together | A browser prototype for making short work terms easier to inspect | Brand mark, one strong product screen, restrained gradient | Introduce as a prototype, not a deployed production platform. |
| 2 | The detail that gets lost | Rate, duration, planned total, advance status, and due date are distinct terms | One visual comparison: ₹700/day × 3 planned days = ₹2,100 planned total | Present as product motivation/hypothesis. Do not claim prevalence or quantified harm. |
| 3 | What Zubaan does | Turns supported input into visible, reviewable terms | Before/after: fictional phrase → structured term cards | Mention typed/sample fallback and bounded parsing. |
| 4 | A guided review journey | Clarify, read back, revise, make separate choices, then optionally save | Five-step horizontal journey using screenshots/icons | Role choice is self-declared; teach-back is narrow and not proof of full comprehension. |
| 5 | Built for voice, with a fallback | Hindi/English agreement flow plus broader voice studio; typed/sample still work | Voice studio screen with locale selector and status | Provider configured/available must not be confused with measured accuracy. |
| 6 | Trust boundaries are part of the design | Local storage, explicit save, honest labels, and no invented evidence | Privacy boundary diagram: browser ↔ private gateway ↔ providers | Explain audio can leave device for provider processing; records remain browser-local. |
| 7 | Product experience | A branded responsive web experience across landing, workflow, records, settings and help | Desktop + mobile screenshot pair, light/dark | Screenshots are product state, not accessibility certification. |
| 8 | How it is built | Deterministic client flow, local IndexedDB, private speech gateway, containerized web | Architecture diagram from Section 7 | No LLM interpretation, account service, server record database, or payment processor. |
| 9 | Engineering evidence | CI, tests, Docker builds, health and browser checks passed on the merged deployment config | Simple checklist or pipeline graphic; no invented chart | Cite PR #26 checks and local smoke. Clearly separate from live provider/human validation. |
| 10 | Deployment: prepared, not yet live | Render Blueprint has two services; service creation is the remaining operational step | Blueprint topology: public web → private gateway → providers | Do not show a fake public URL. Mention current service plan cost must be reviewed. |
| 11 | What remains to prove | Live speech quality, manual accessibility, independent use, and user fit need evidence | Evidence ladder with “automated”, “manual”, “research” rows | Be candid: passing CI is not product validation or release sign-off. |
| 12 | Next: deploy, validate, learn | Deploy the prototype, verify voice paths, record the demo, then research with intended users | Clear three-step next-action sequence | End with an evidence-driven next step, not an impact promise. |

### Optional appendix slides

1. Supported STT/TTS locales and provider routing.
2. Route-by-route product tour.
3. Data and threat boundaries.
4. Detailed test evidence and commands.
5. Phase delivery table.
6. Known limits and deferred concepts.
7. Demo voiceover and capture timestamps.

## 17. Demo outline and narration cues

Use the repository's full script as the recording source. A concise slide/demo sequence is:

| Time | Screen/action | Key narration |
|---|---|---|
| 0:00–0:20 | Landing page | Zubaan is an early browser prototype; this walkthrough uses fictional terms and has clear limits. |
| 0:20–0:40 | Enter labeled sample | Show the fictional painting proposal; no microphone transcript is being presented. |
| 0:40–1:00 | Review term cards/read-back | Explain daily rate, planned total, proposed advance, and due date separately. |
| 1:00–1:16 | Choose save | Show explicit local save; review is not acceptance. |
| 1:16–1:33 | Record detail | Show browser-local record and keep recipient VPA blank. |
| 1:33–1:49 | QR handoff | State that digest checks changes, not sender identity or consent; link exposes terms. |
| 1:49–2:02 | Glossary | Show bilingual terms as illustrative explanations. |
| 2:02–2:26 | Settings/themes | Show local preferences and dark/light mode. |
| 2:26–2:42 | Voice studio | Report the deployed gateway status exactly; no false live-provider claim. |
| 2:42–3:00 | Close | Summarize limitations and planned validation. |

Use only the final deployed version and fictional data. Do not include unredacted API keys, real names, worker details, VPA/payment identifiers, account information, or browser-saved records from real use.

## 18. Claims and phrasing guide

### Safe/current phrasing

- “A browser prototype for reviewing fictional short work-term conversations.”
- “The flow makes selected terms visible and asks users to review them.”
- “Agreement understanding is bounded to supported Hindi and Indian English patterns.”
- “Speech can be routed to configured Sarvam and Deepgram services.”
- “Saved records are stored locally in this browser.”
- “Automated tests cover deterministic app and mocked provider flows.”
- “Render deployment configuration is merged; service creation and live-provider validation remain.”

### Do not claim

- “AI understands any Indian language/work agreement.”
- “Zubaan prevents disputes, wage theft, or exploitation.”
- “Both parties legally signed/consented.”
- “The app verifies worker or hirer identity.”
- “The app confirms salary, UPI, or payment settlement.”
- “User data is backed up securely in the cloud.”
- “Live Hindi/English STT or TTS has been verified” until actual provider tests are run.
- “Production-ready”, “enterprise-ready”, “certified”, or “market validated”.
- Any user count, accuracy percentage, success rate, latency, market size, revenue, or impact not backed by source evidence.

## 19. Project evidence and source files

Use these repository files for deeper research and screenshot source material:

- Product/architecture: `docs/architecture/01_PRODUCT_REQUIREMENTS.md`, `02_TECHNICAL_ARCHITECTURE.md`, `03_INTELLIGENCE_AND_EVALUATION.md`, `04_ENGINEERING_SECURITY_OPERATIONS.md`, `05_PRODUCT_EXPERIENCE_DELIVERY.md`, `ARCHITECTURE_REVIEW_AND_FREEZE.md`, `FINAL_IDEA_SPECIFICATION.md`.
- Phase map and specifications: `phases/00_IMPLEMENTATION_INDEX.md`, `phases/PHASE_01_...` through `PHASE_07_...`.
- Implementation/release evidence: `docs/release/ROUND2_FINAL_VERIFICATION.md`, `docs/release/REVAMP_VERIFICATION.md`, `docs/release/IMPLEMENTATION_REAUDIT.md`, `docs/release/RELEASE_CHECKLIST.md`, `docs/release/RTM_EVIDENCE.md`, `docs/release/SECURITY_SCAN.md`.
- Threat boundaries: `docs/security/THREAT_REVIEW.md`.
- Current Render procedure: `docs/release/RENDER_DEPLOYMENT.md`, `render.yaml`.
- Demo materials: `docs/release/THREE_MINUTE_DEMO_VOICEOVER.md`, `docs/release/DEMO_SCRIPT.md`, `docs/release/PITCH_DECK_OUTLINE.md`.
- Screenshot matrix: `artifacts/revamp/current/` and baseline comparison images: `artifacts/revamp/baseline/`.
- README: `README.md` (some older release-status statements may predate the public-repository change and PR #26; use this report's timestamp and latest merged commit for current status).

The detailed phase handoffs and release reports are historical evidence snapshots and can contain old branch/PR statuses. When facts conflict, use the current merged source, current CI run, and the 30 November snapshot in this report.

## 20. Presentation-generation prompt

Copy the following prompt into ChatGPT together with this Markdown file:

> Create a polished, premium 12-slide presentation about Zubaan using the attached `ZUBAAN_COMPLETE_PPT_SOURCE.md` as the content source. The audience is a hackathon/demo panel unfamiliar with the project. Use a clean Apple-inspired editorial visual system: deep ink backgrounds, restrained teal/green gradients, warm light surfaces, generous negative space, crisp typography, and authentic screenshots from the repository. Use concise slide copy, strong visual storytelling, and speaker notes with the longer explanation. Include the product hypothesis, fictional sample flow, architecture, stack, implementation phases, exact verification evidence, Render deployment status, safety/privacy boundaries, and remaining validation work. Clearly distinguish implemented features, automated tests, real-provider tests, and future proposals. Do not invent market size, user interviews, impact, accuracy/latency, testimonials, customer logos, deployment URLs, or live speech results. State plainly that Render configuration is merged but the services are not yet deployed, and that the demo video is deferred until after deployment. Include a final appendix with voice locales, routes, tech stack, limitations, and citations/links to repository evidence. Use no fake dashboard metrics or visualizations; diagrams must reflect the architecture in this brief. Deliver an editable PowerPoint and a PDF only if the environment supports creating and visually verifying both.

## Final status summary

| Area | Status on 30 Nov 2026 |
|---|---|
| Seven approved implementation phases | Implemented in repository; the plan stops at Phase 07 |
| Web app and local workflows | Implemented; automated flows covered by tests |
| Voice adapters and provider gateway | Implemented; provider credentials are environment configuration |
| Live external STT/TTS quality | Not verified in this report |
| Browser-local persistence/export | Implemented with limits and regression tests |
| Render Blueprint | Merged to `main` in PR #26; local build/proxy smoke and CI passed |
| Render services and public URL | Not created / not deployed yet |
| Repository visibility | Owner reported public; independently recheck if the deck relies on it |
| Manual accessibility and user research | Pending evidence |
| Final demo video | Not recorded, intentionally deferred until after deployment |
| Final PPT/PDF | This file is the complete content source; presentation artifact still to be created |
