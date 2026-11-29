# Zubaan --- Product Audit, Release Strategy & Enterprise Evolution Brief

**Prepared:** 29 November 2026 (IST)\
**Purpose:** Review the current implementation, distinguish verified
work from unverified claims, prioritise the Scaler × Wispr Flow Round 2
submission, and define a credible path towards a complete production
product.\
**Status:** Decision and implementation brief --- not a claim that any
new work has been completed.

------------------------------------------------------------------------

## Executive decision

**Do not rewrite Zubaan and do not add a fake login screen or a rushed
cloud database before Round 2.** The supplied project-status report
describes a substantially implemented, local-first prototype with seven
merged phases. The most urgent work is release validation, a real
end-to-end voice rehearsal, public repository readiness, GitHub Actions
recovery, the two-person agreement demonstration, and the submission
assets.

The current application is not yet an enterprise production service. It
is a bounded prototype whose agreement records live in the browser's
IndexedDB. That is an intentional and defensible Round 2 architecture,
but it must be described honestly.

Use two separate horizons:

1.  **Round 2 release candidate:** finish and prove the approved
    product. Avoid material architecture changes, fake account flows,
    untested features and broad rewrites.
2.  **Finale / post-selection product evolution:** if shortlisted and
    after explicit scope approval, introduce real accounts, a backend
    API, PostgreSQL, cross-device collaboration, stronger access
    control, operational controls and any payment ledger that is
    supported by research and safety review.

There is no guaranteed way to win. The strongest strategy is to
demonstrate a specific Indian problem, a genuinely voice-led workflow,
reliable behavior, clear differentiation, honest evidence and a concise
live demonstration.

------------------------------------------------------------------------

# 1. Source-based implementation audit

This section is based on `ZUBAAN_PROJECT_STATUS_AND_PPT_BRIEF.md`, dated
29 November 2026, and the five supplied screenshots. The report
describes repository state at the time it was prepared; it is not an
independent inspection of the live GitHub repository or an independent
reproduction of every test.

## 1.1 What the report says is implemented

  -----------------------------------------------------------------------
  Area                                Reported implementation
  ----------------------------------- -----------------------------------
  Frontend                            React 19, TypeScript 6, Vite 8,
                                      Tailwind 4

  Product surfaces                    Landing page, guest workspace,
                                      agreement creation, voice studio,
                                      records, record details, settings,
                                      voice diagnostics and help

  Agreement domain                    Bounded daily-rate terms,
                                      amount/day/date parsing,
                                      clarification, comprehension
                                      repair, revisions, separate role
                                      decisions and explicit save

  Speech                              Sarvam Saaras v4 and Deepgram STT
                                      routes; Sarvam Bulbul v3 TTS route

  Additional language studio          23 configured STT locales and 11
                                      configured TTS locales, with strict
                                      separation from agreement
                                      interpretation

  Persistence                         IndexedDB, local to browser
                                      origin/profile

  Integrity/export                    Canonical JSON, SHA-256 snapshot
                                      verification and print-safe export

  Gateway                             Same-origin Node voice gateway
                                      behind unprivileged Nginx

  Deployment                          Docker Compose and health endpoint

  Tests                               Vitest, Node gateway tests,
                                      synthetic evaluator tests,
                                      Playwright and coverage checks

  Delivery                            Seven phase PRs and Phase 07
                                      release evidence packet
  -----------------------------------------------------------------------

The report records 65 Vitest tests, six gateway tests, 18 Playwright
tests, two synthetic evaluator tests, a successful local build and a
local keyless Docker smoke. It also records a local clean-clone test on
the same workstation. These are useful engineering signals, but they do
not establish live speech quality, independent-machine reproducibility,
or release readiness.

## 1.2 Important limitations that must remain visible

The report explicitly says Zubaan does **not** currently provide:

-   Real account registration or login.
-   Server-side user accounts or authorization.
-   Cross-device collaboration or cloud sync.
-   A secure private vault or guaranteed backup.
-   Identity verification or legally enforceable signatures.
-   Proof that work was performed or payment was made.
-   An earned/paid wage ledger or payment reconciliation.
-   A hiring marketplace, worker scoring, or government integration.
-   Agreement interpretation in every language offered by the separate
    voice studio.

The agreement workflow supports Hindi and Indian English only. The
separate voice studio's wider language list is a transcription/playback
capability list, not proof of agreement understanding or accuracy in
those languages.

## 1.3 Release blockers from the report

  --------------------------------------------------------------------------
  Gate                    Reported status            Required action
  ----------------------- -------------------------- -----------------------
  Public GitHub clone     Repository is private      Owner approves
                                                     visibility change;
                                                     verify anonymous clone

  GitHub Actions          Recent checks failed       Resolve Actions
                          before job steps           billing/runner issue;
                                                     obtain a real green run

  Independent clean clone Not completed on a second  Teammate clones public
                          machine                    repo and starts without
                                                     `.env`, keys or browser
                                                     data

  Live microphone         Not physically verified    Test in supported
                                                     desktop Chrome over
                                                     localhost/HTTPS

  Live STT/TTS            Capability/configuration   Complete real upstream
                          endpoint only              requests, hear output
                                                     and record
                                                     failures/retries

  Full two-person flow    Automated flow exists;     Rehearse proposal →
                          live rehearsal pending     misunderstanding →
                                                     repair → counter-offer
                                                     → fresh revision →
                                                     separate decisions →
                                                     save/export

  Live benchmark          Frozen 40-utterance        Run only with informed,
                          benchmark not run          voluntary participants
                                                     and record real results

  Performance             No measurement recorded    Run the documented
                                                     performance protocol

  Accessibility           Human review pending       Keyboard, screen
                                                     reader, contrast, focus
                                                     and target-size review

  Submission assets       Video and pitch PDF absent Produce and verify
                                                     final video and
                                                     selectable-text PDF

  Final approval          No release sign-off        Verify dashboard
                                                     requirements, exact
                                                     SHA, links and one-time
                                                     submission
  --------------------------------------------------------------------------

**Important:** A capability endpoint saying a provider is configured
does not prove a valid API key, remaining credits, successful upstream
request, correct transcript, correct pronunciation or audible playback.

## 1.4 What the screenshots show

The supplied screenshots show the following surfaces:

-   Guest workspace with a clear primary CTA and three explanatory
    cards.
-   My Agreements with a simple empty state.
-   Voice Studio with language selection, recording consent, transcript
    review and replay controls.
-   Settings with alias, preferred language, reduced-motion preference,
    voice diagnostics, voice studio and local-data reset.

The screenshots are consistent with the report's local-first prototype.
They do not, by themselves, prove that the buttons work, that records
persist, or that a live provider request succeeds.

------------------------------------------------------------------------

# 2. Competition requirements and strategy

## 2.1 Official public information

Official event page: https://hackos.scaler.com/wispr/

The public page describes the event as **"India Runs on Voice"** and
asks for voice-first tools for India. It lists five tracks:

1.  Civic services
2.  Healthcare
3.  Education
4.  Small business
5.  Everyday access

The public page describes the build as voice-first and hands-free with
Wispr Flow. Its FAQ says each round's evaluation criteria are shared in
the round details. The publicly visible page does not provide a complete
Round 2 weighted scoring rubric.

Therefore:

-   Do not invent official judging weights.
-   Treat "voice is the main way in", usefulness to a specific Indian
    user, real functionality and a clear demo as strategic priorities
    inferred from the event theme and Round 2 build requirements.
-   Inspect the authenticated dashboard's "How builds are evaluated" and
    the actual submission form before final submission.
-   Use Wispr Flow meaningfully in the build workflow where applicable
    and accurately describe that use. Do not invent a Wispr application
    API or claim that Zubaan integrates a private Wispr endpoint.

## 2.2 Deadline discrepancy --- resolve from the authenticated dashboard

The public event page currently lists Round 2 submission on **29
November 2026**. The authenticated dashboard page shows the Round 2
build window as **27--30 November 2026**. A previously supplied
authenticated build-requirements screenshot showed **30 November, 11:59
pm**.

These sources conflict. Treat the logged-in dashboard and the final
submission form as the operational source of truth, and verify the
deadline directly before relying on it. Do not delay submission based
only on the public-page date.

## 2.3 Build requirements captured in the user's dashboard screenshot

The supplied Round 2 build-requirements modal asks for:

1.  **Public GitHub repository**
    -   Judges must be able to open it.
    -   Include `docker-compose.yml`.
    -   App must start and show its main screen without secret keys.
    -   Approximately 300 lines or more of original code; a lightly
        modified starter template is insufficient.
2.  **YouTube demo**
    -   Public or unlisted.
    -   Three minutes or less.
    -   Show the product working.
3.  **Pitch deck PDF**
    -   Up to 10 MB.
    -   Text-readable, not merely image slides.
    -   Cover the problem and solution, users, dependencies and launch
        plan.
4.  **Live link**
    -   Optional.
    -   A working link earns a small bonus; not having one does not
        count against the team.

Reconfirm these requirements in the authenticated submission form
because the dashboard can change.

## 2.4 Best track positioning

Zubaan's core user is a worker and hirer clarifying short daily-rate
work terms. The closest public track is likely **Everyday access**
because the product makes a critical digital workflow accessible through
speech rather than complex forms. **Small business** could be defensible
only if the product is deliberately repositioned around
micro-contractors and small operators managing job-work terms.

Do not select a track based on which label sounds more prestigious.
Choose the one whose user, problem and demo best match the official
track description and the Round 2 problem statement. Record the chosen
track consistently in the deck, README and submission form.

## 2.5 Inferred judging priorities (not official weights)

  -----------------------------------------------------------------------
  Inferred priority                   What judges should be able to see
  ----------------------------------- -----------------------------------
  Real problem and clear user         A believable short-work
                                      conversation where a daily rate is
                                      confused with a total

  Voice-first value                   The worker can complete the core
                                      workflow by speaking; typing is an
                                      accessible fallback

  Working product                     Real mic input, real transcription,
                                      actual semantic workflow, spoken
                                      readback where available

  Distinctive intelligence            Rate-unit comprehension check,
                                      ambiguity repair, field-specific
                                      correction and revision-bound
                                      decisions

  Reliability                         No silent guessing; clear errors,
                                      retries, provider fallback and
                                      visible source labels

  Inclusion and trust                 Hindi/English clarity, consent,
                                      voluntary role handover, no false
                                      identity/legal claims

  Demo quality                        A complete scenario in under three
                                      minutes, with no dead ends

  Engineering readiness               Public repo, reproducible Docker
                                      startup, no mandatory secret keys
                                      and honest README
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 3. Do we need sign-in, user profiles and a database?

## 3.1 Round 2 answer: no mandatory sign-in

A login screen is not automatically an enterprise feature. A fake login
screen is a liability.

For Round 2, preserve the frictionless guest journey:

-   `Continue as guest` must always be available.
-   Do not require an email, phone number or password to try the core
    workflow.
-   Keep local profile preferences clearly labelled as local to this
    browser.
-   If a real account system is not implemented, do not show
    non-functional Sign in / Sign up buttons.
-   Do not collect real worker identity or employment data in the
    synthetic demo.

This is consistent with the current prototype's synthetic-only,
local-first scope.

## 3.2 A database already exists --- but it is browser-local

IndexedDB is a real browser database. It stores records locally in the
user's browser profile. It is not a server database and does not provide
cross-device synchronization, account-based access, central backups or
multi-user authorization.

Therefore, the correct description is:

-   **Round 2:** IndexedDB is sufficient for the bounded same-device
    prototype.
-   **Production product:** IndexedDB alone is insufficient. Add a
    server-side relational database and an authenticated API when
    cross-device accounts and shared records become approved
    requirements.

Do not add PostgreSQL simply to put "PostgreSQL" in the architecture
diagram. Add it when the product requires server-owned records,
independent devices, controlled sharing, recovery and operational audit.

## 3.3 Production architecture proposal --- for finale/post-selection approval

A credible future architecture could be:

``` text
Mobile-first Web / PWA
        |
        | HTTPS + OIDC session
        v
API Gateway / Modular Application API
        |
        +-- Identity & Access module
        +-- Workspace / Membership module
        +-- Agreement / Revision module
        +-- Confirmation / Comprehension module
        +-- Evidence / Export module
        +-- Optional Wage Event Ledger
        |
        v
PostgreSQL
  - users
  - workspaces
  - memberships
  - agreements
  - revisions
  - participants
  - decisions
  - comprehension_attempts
  - consent_events
  - evidence_events
  - payment_events (only after approval)
  - disputes (only after approval)
  - audit_events

Speech Gateway
  +-- Sarvam STT/TTS adapter
  +-- Deepgram adapter
  +-- Browser/keyless fallback

Observability / CI / Backups / Security Controls
```

### Recommended production capabilities

  -----------------------------------------------------------------------
  Capability                          Future requirement
  ----------------------------------- -----------------------------------
  Authentication                      Real OIDC-based identity; account
                                      recovery; secure sessions

  Authorization                       Workspace membership and
                                      resource-level access checks

  Guest mode                          Remains available for public demo
                                      and low-friction trial

  Database                            PostgreSQL with migrations,
                                      constraints, transactions and
                                      backups

  Shared review                       One-time, expiring, hashed
                                      invitation tokens; exact-revision
                                      decisions

  Audit                               Append-only application events with
                                      actor, action, resource and
                                      timestamp

  Encryption                          TLS in transit; managed encryption
                                      at rest; secret rotation

  Data rights                         Export, deletion, retention and
                                      consent withdrawal workflows

  Recovery                            Tested backups and restore drills

  Abuse controls                      Distributed rate limits,
                                      anti-enumeration and abuse
                                      monitoring

  Operations                          Structured logs without raw
                                      transcripts/audio by default;
                                      metrics and alerts
  -----------------------------------------------------------------------

### Authentication decision

Do not choose phone OTP just because the target users are workers. Phone
possession is not proof of legal identity, and shared family phones
create privacy and account-recovery risks.

Evaluate email magic links, passkeys and phone OTP with actual users and
the target access context. Keep a guest workflow. Explain clearly that
authentication establishes account access, not verified worker identity
or legal authority.

### Database decision

Use PostgreSQL for the future server-owned system. Keep the application
as a modular monolith initially; do not introduce microservices,
Kubernetes, Kafka or a complex event bus for a two-person team.

Use database transactions and constraints for revision creation,
decisions and any future ledger events. Store money as integer paise,
never floating-point rupees. Preserve the distinction between: - planned
total, - proposed advance, - advance acknowledged as received, - earned
amount, - payment acknowledged, - disputed amount, - reversed/corrected
event.

A payment acknowledgement is not bank verification. A future ledger must
not claim payment proof without a trusted payment integration and a
separately approved evidence model.

------------------------------------------------------------------------

# 4. Product and UI/UX improvement specification

The goal is not to make every page decorative. The goal is to make
Zubaan feel like one coherent, human, voice-first product.

## 4.1 Product positioning

Recommended core message:

**Zubaan --- Make the important terms clear.**

Supporting statement:

"Talk through a short work arrangement in your own words. Zubaan helps
both people review the rate, days, advance and payment date before
saving a record."

Avoid claims such as "legally binding", "guaranteed wage protection",
"verified agreement", "payment proof" or "works accurately in 23
languages".

## 4.2 Information architecture

### Public landing page `/`

1.  Header: Zubaan logo, How it works, Trust & privacy, Sign in only if
    real auth exists, `Try the demo`.
2.  Hero: clear human problem, concise headline, primary
    `Start a work conversation` CTA, secondary `Watch 60-second demo`.
3.  Product preview: a real, working sample agreement card.
4.  How it works: Speak → Understand → Review → Decide → Save.
5.  Differentiator: show daily-rate versus total misunderstanding and
    the comprehension repair.
6.  Voice support: explicitly state agreement understanding is Hindi and
    Indian English today; other studio languages are transcription-only.
7.  Trust boundaries: local records, self-declared roles, no identity
    verification, no payment verification.
8.  Footer: source repository, privacy explanation, help and
    limitations.

### App workspace `/app`

-   Greeting using optional local alias.
-   Primary action: `Start a work conversation`.
-   Secondary action: `Try a fictional demo`.
-   Recent records if any.
-   Clear local-storage indicator.
-   A short explanation of what happens to voice and records.
-   No fabricated analytics, worker scores or payment totals.

### Agreement creation `/app/new`

This is the most important screen.

-   Keep one clear conversation area.
-   Show current speaker/role and language.
-   Large accessible microphone control with explicit consent.
-   Visible listening/processing/speaking/error states.
-   Live/interim transcript only when the provider supports it;
    otherwise show processing state.
-   Display extracted terms as editable cards:
    -   work description,
    -   daily rate,
    -   number of planned days,
    -   planned total,
    -   proposed advance,
    -   payment due date.
-   Highlight unknown or ambiguous fields.
-   Ask one targeted clarification at a time.
-   Read back the complete terms visibly and audibly when supported.
-   Comprehension check must ask for amount and unit.
-   Separate `Correct a detail`, `Make a counter-offer`,
    `Review together`, `Save personal record` and `Discard` actions.
-   Never equate `Play readback` with `Accept`.

### My Agreements `/app/records`

-   Search and filter by date, work type and state.
-   Sort newest/oldest.
-   Distinguish Draft, Needs review, Personal record, Shared review,
    Both decided and Saved record states.
-   Each card shows the most useful facts and last updated date.
-   Empty state includes a fictional sample preview and
    `Start an agreement`.
-   Clearly label `Stored on this device`.
-   Do not display fake cloud sync or pretend that the browser has an
    account.

### Record details `/app/records/:id`

-   Summary of current revision.
-   Revision timeline.
-   Who made each self-declared role decision and which revision it
    applies to.
-   Comprehension check result, without implying legal consent.
-   Export JSON / print view.
-   Verify snapshot digest.
-   Prominent limitations statement.
-   Never describe the digest as a digital signature.

### Voice Studio `/app/voice`

Keep this as a separate utility for testing supported
transcription/playback locales. It must explain that its transcript is
not automatically interpreted as agreement terms. The agreement workflow
must remain the main voice experience.

### Settings `/app/settings`

Group settings into: - Profile on this device: optional alias. -
Language: preferred language and agreement language. - Voice: playback
voice, speed, test playback, microphone permission explanation. -
Accessibility: reduced motion, larger text, contrast preference. -
Privacy: provider disclosure, clear preferences, delete local records. -
Diagnostics: browser/provider checks.

Every destructive action must explain what it deletes and require
confirmation.

## 4.3 Visual design system

Use a restrained, premium, editorial visual language.

-   Display type: a high-quality sans-serif such as Manrope or Geist,
    subject to licensing and reliable self-hosting.
-   Body: Inter or equivalent readable sans-serif.
-   Indic scripts: Noto Sans Devanagari and the required script fonts;
    verify actual glyph coverage.
-   Icons: Lucide or consistent in-repository SVGs.
-   Use a small palette: deep ink, warm off-white, a distinctive
    teal/green accent, muted slate and restrained warning/error colors.
-   Use consistent spacing, radii, typography scale, focus rings and
    elevation tokens.
-   Prefer subtle transitions over heavy parallax or scroll animation.
-   Respect `prefers-reduced-motion`.
-   Do not load critical fonts from a third-party CDN if the app must
    work reliably in a disconnected Docker demo; self-host approved font
    assets.
-   Make touch targets comfortable and verify 320, 360, 390, 768 and
    desktop widths.
-   Test light and dark themes for contrast and component consistency.

## 4.4 UX states that must be designed and tested

-   Initial permission request.
-   Permission denied.
-   Microphone unavailable.
-   Unsupported browser.
-   No speech detected.
-   Background noise / unintelligible speech.
-   Provider timeout / quota / invalid key.
-   STT returns empty text.
-   Ambiguous amount or date.
-   Conflicting daily rate and total.
-   TTS unavailable.
-   User cancels while recording or playback is running.
-   User changes language mid-flow.
-   Storage quota or IndexedDB failure.
-   User declines shared review.
-   Second participant declines.
-   Counter-offer creates a new revision.
-   Previous revision decisions become stale.
-   Export or digest verification fails.

Do not silently substitute a synthetic sample after a real provider
failure. Label the fallback and require the user to choose it.

------------------------------------------------------------------------

# 5. Voice and AI improvements

## 5.1 Keep deterministic domain decisions

The current bounded deterministic parser is an important safety
property. Preserve it for: - amount normalization, - INR/paise
representation, - whole-day validation, - date normalization, - rate
unit, - planned-total calculation, - advance classification, - revision
creation, - role decisions, - stale-confirmation invalidation, - record
integrity checks.

Do not let an LLM invent missing agreement fields or decide whether a
person accepted an agreement.

## 5.2 Speech pipeline

``` text
User action + consent
      |
      v
Microphone capture (bounded duration/size)
      |
      v
Speech provider adapter
  - Sarvam Saaras
  - Deepgram
  - browser fallback (where supported)
      |
      v
Transcript + provider metadata + source label
      |
      v
Unicode/script/number normalization
      |
      v
Bounded deterministic term parser
      |
      +--> Missing/ambiguous -> targeted question
      |
      v
Structured candidate terms
      |
      v
Visible readback + optional TTS
      |
      v
Comprehension check (amount + unit)
      |
      v
Correction / counter-offer / role review
      |
      v
New immutable revision + fresh decisions
```

## 5.3 Provider review

Official Sarvam documentation: - STT:
https://docs.sarvam.ai/api-reference/speech-to-text/transcribe - TTS:
https://docs.sarvam.ai/api-reference/text-to-speech/convert

The current Sarvam STT documentation identifies `saaras:v4` as the
recommended latest model and documents `transcribe`, `translate`,
`verbatim`, `translit` and `codemix` modes. It supports 22 Indic
languages plus English. The TTS documentation identifies
`bulbul:v4-flash` as the latest model for new integrations, while
`bulbul:v3` remains documented.

Do not blindly upgrade the existing working integration. Benchmark the
currently integrated Saaras v4 / Bulbul v3 against the current
recommended TTS model using the same consented test set. Record: - exact
model identifier, - locale, - recording device/browser, - sample rate
and audio format, - request latency, - transcript, - human correction, -
TTS audibility/pronunciation result, - errors and retries, - provider
cost/credit assumptions.

## 5.4 Voice-first requirements

-   The primary happy path must be possible by speaking.
-   Typed entry is a fallback and accessibility option, not the central
    interaction.
-   The app must not claim "live" if it only records a short clip and
    submits it after the user stops.
-   If using push-to-talk, clearly explain that interaction model.
-   The app must speak contextual, dynamically generated readback, not
    only play fixed sample audio.
-   Use the same parser and domain workflow for live speech, typed input
    and sample input.
-   Maintain source provenance: `LIVE_ASR`, `TEXT`, `SAMPLE`.
-   Do not persist raw audio by default.
-   Show a clear consent notice before sending audio to an external
    provider.
-   Never infer a speaker's identity from a voice sample.
-   A transcript is not proof that the user understood or accepted the
    terms.

## 5.5 Wispr Flow positioning

The event is Scaler × Wispr Flow and the public theme describes building
hands-free with Wispr Flow. Use Wispr Flow meaningfully in the
development workflow and document the real usage if the team has used
it. The public materials reviewed do not establish a general-purpose
Wispr API for embedding its dictation engine into Zubaan. Do not invent
endpoints, scrape private APIs or claim product integration without
official documentation or a sponsor-provided SDK.

The in-product voice workflow can use the already implemented
Sarvam/Deepgram routes. Explain the distinction accurately in the README
and deck.

------------------------------------------------------------------------

# 6. Release plan: what to do now versus later

## 6.1 Round 2 --- no new architecture phase

The approved plan has seven phases and Phase 07 explicitly says not to
create Phase 08. Keep the current phase freeze.

### P0 --- submission-critical

1.  Verify the exact current `main` SHA and clean Git status.
2.  Resolve GitHub Actions billing/runner issue and obtain a genuine
    green run.
3.  Obtain owner approval to make the repository public; verify
    anonymous clone.
4.  Ask teammate to clone on a second machine/profile and run:
    `docker compose up --build` with no `.env`, no API keys and no
    browser data.
5.  Test actual Hindi and Indian English microphone capture in branded
    desktop Chrome.
6.  Test real STT provider calls and actual audible TTS; verify provider
    keys server-side and never print them.
7.  Rehearse the complete two-person workflow with fictional data.
8.  Verify save, reload, record history, export and digest verification.
9.  Run the benchmark protocol that is feasible and consented; never
    fabricate missing results.
10. Complete a human keyboard/screen-reader/contrast review for the
    critical path.
11. Record a public or unlisted YouTube demo of three minutes or less.
12. Produce a selectable-text PDF pitch deck within the submission
    limit.
13. Check the authenticated dashboard's deadline, theme/state fields,
    links, PDF and final submit button.
14. Save the exact commit SHA and submission confirmation.

### P1 --- only if all P0 gates are complete

-   Improve record search/filtering.
-   Improve empty states and first-run demo.
-   Refine voice failure/retry UX.
-   Improve agreement conversation visual hierarchy.
-   Add user-controlled larger text and voice playback preferences.
-   Improve the landing-page story and product walkthrough.

### Explicitly defer for Round 2

-   Mandatory login.
-   Cloud database migration.
-   Cross-device sync.
-   Multi-tenant SaaS administration.
-   Payment ledger and settlement.
-   Bank/payment integrations.
-   Government/labour-system integration.
-   New languages for agreement interpretation.
-   LLM-based agreement decisions.
-   Microservices/Kubernetes/Kafka.
-   Fake social proof, fake usage metrics or fabricated user outcomes.

## 6.2 Finale / post-selection --- separate approval required

If shortlisted, create a new product requirements and architecture
decision package before coding: 1. Worker/hirer user research and safety
review. 2. Authentication and account-recovery decision. 3. Multi-device
invitation and access-control design. 4. PostgreSQL schema and migration
plan. 5. Server-side agreement API. 6. Audit and retention design. 7.
Secure sharing and revocation. 8. Optional payment-event ledger and
dispute flow. 9. Operational monitoring, backups and recovery. 10.
Production threat model and privacy/legal review.

Do not call this "Phase 08" in the approved seven-phase plan. It is a
new, separately approved product evolution proposal.

------------------------------------------------------------------------

# 7. Exact acceptance criteria for the current release candidate

A release candidate is not accepted until the following are evidenced.

## 7.1 Build and access

-   [ ] Repository is public and anonymous clone works.
-   [ ] Docker Compose starts from a clean machine without `.env` or
    provider credentials.
-   [ ] Main screen loads and health endpoint returns success.
-   [ ] No secrets are included in source, image layers, browser bundles
    or logs.
-   [ ] GitHub Actions executes actual jobs and passes.
-   [ ] README setup matches the tested commands.

## 7.2 Voice

-   [ ] Chrome microphone permission is requested only after a
    deliberate user action.
-   [ ] Hindi STT works with an actual recording.
-   [ ] Indian English STT works with an actual recording.
-   [ ] Code-mixed test cases are measured and errors are visible.
-   [ ] TTS generates and plays actual dynamic readback.
-   [ ] Permission denial, silence, timeout, provider error and
    cancellation are handled.
-   [ ] Typed/sample fallback is clearly labelled and never
    misrepresented as live speech.
-   [ ] The user can review/correct the transcript before material terms
    are saved.

## 7.3 Agreement workflow

-   [ ] Proposal creates a structured candidate.
-   [ ] Missing/ambiguous fields cause targeted clarification, not
    silent guesses.
-   [ ] Daily rate and planned total are distinct.
-   [ ] Proposed advance and advance received are distinct.
-   [ ] Comprehension requires amount and unit.
-   [ ] Material counter-offer creates a new revision.
-   [ ] Old decisions cannot approve a new revision.
-   [ ] Each role makes a separate decision on the same current
    revision.
-   [ ] User can decline shared review and save a personal record.
-   [ ] Save is deliberate.
-   [ ] Reload preserves the saved local record.
-   [ ] Export and digest verification work.

## 7.4 UX and accessibility

-   [ ] Every visible control has a real action.
-   [ ] No fake login, fake sync, fake payment status or fake provider
    status.
-   [ ] Full critical path works at 320, 360, 390, 768 and desktop
    widths.
-   [ ] Keyboard-only navigation works.
-   [ ] Focus indicators and accessible names are present.
-   [ ] Screen-reader status changes are understandable.
-   [ ] Contrast and target sizes are manually checked.
-   [ ] Reduced-motion preference is respected.
-   [ ] Light and dark themes are checked.

## 7.5 Submission

-   [ ] YouTube demo is public/unlisted and no longer than three
    minutes.
-   [ ] Pitch PDF is under the authenticated dashboard's file-size limit
    and contains selectable text.
-   [ ] Deck and video match the exact submitted build.
-   [ ] README contains accurate setup, limitations, architecture and
    demo links.
-   [ ] Submission form has the correct theme, state, repository, video,
    PDF and optional live link.
-   [ ] Submission confirmation is retained.

------------------------------------------------------------------------

# 8. Recommended three-minute demo

A short demo should prove the core idea, not tour every page.

  -----------------------------------------------------------------------
  Time                    What to show            Judge takeaway
  ----------------------- ----------------------- -----------------------
  0:00--0:15              Landing page and        Clear user and problem
                          one-sentence problem    

  0:15--0:35              Start as guest, select  No account friction;
                          Hindi                   voice-first

  0:35--1:05              Speak a fictional work  Real microphone and
                          proposal                real STT

  1:05--1:30              Show extracted terms    Product intelligence,
                          and a daily-rate/total  not transcription alone
                          misunderstanding        

  1:30--1:50              Ask the comprehension   Voice-native
                          question; correct the   clarification
                          misunderstanding        

  1:50--2:15              Hirer makes a           Negotiation and version
                          counter-offer; new      integrity
                          revision is created     

  2:15--2:35              Second role reviews and Two-person workflow
                          makes a separate        
                          decision                

  2:35--2:50              Save, open record and   End-to-end completion
                          export                  

  2:50--3:00              State local storage and Trust and honesty
                          prototype limitations   
  -----------------------------------------------------------------------

Use a backup typed/sample path only if the real microphone fails during
rehearsal. If a backup is shown, label it clearly. Do not edit a
prerecorded transcript to look like live ASR.

------------------------------------------------------------------------

# 9. Pitch deck content and design brief

Use the official or team-provided PPT template if available. Keep the
deck within the submission file limit and make the text selectable.

Suggested 10-slide story:

1.  **Zubaan** --- Make the important terms clear.
2.  **The problem** --- A daily rate, total amount and proposed advance
    can be confused in a short verbal work conversation.
3.  **Who it serves** --- Worker and hirer discussing one short job;
    synthetic example only.
4.  **Why voice** --- Speech is the natural interaction; the app turns
    speech into visible, reviewable terms.
5.  **How it works** --- Speak → Extract → Clarify → Read back →
    Comprehension check → Counter-offer → Separate decisions → Save.
6.  **What is technically different** --- Bounded semantic extraction,
    amount-plus-unit comprehension, immutable revisions and
    stale-decision invalidation.
7.  **Architecture** --- Browser, speech gateway, STT/TTS providers,
    deterministic parser/domain engine, IndexedDB and export.
8.  **Trust and privacy** --- Explicit consent, no raw audio persisted
    by Zubaan, local records, no identity/legal/payment claims.
9.  **Working demo and evidence** --- Real screenshots, exact test
    counts, exact tested environment, explicit pending live evidence.
10. **Launch and next steps** --- Pilot validation plan, measurable
    adoption/effectiveness hypotheses, current limitations and future
    scope.

### Visual direction

-   Premium but restrained typography.
-   Use the actual app screens from the exact release commit.
-   Use one consistent color system and high-quality diagrams.
-   Use a simple numerical example such as ₹700/day × 3 days = planned
    ₹2,100.
-   Label all sample names, work and money as fictional.
-   Use an architecture diagram and one user-flow diagram, not
    decorative technical clutter.
-   Avoid unverified market-size claims, fabricated testimonials, fake
    partner logos and unsupported impact numbers.

------------------------------------------------------------------------

# 10. Master Claude Code prompt --- audit, harden and improve Zubaan

Copy this complete prompt into Claude Code from the repository root.
Attach this Markdown file and the existing architecture documents. The
prompt is intentionally split into evidence-first work and
implementation work so the agent cannot silently invent status or
redesign the architecture.

------------------------------------------------------------------------

## PROMPT START

You are acting as a principal product engineer, senior full-stack
architect, voice AI engineer, security engineer, accessibility
specialist, DevOps engineer and hackathon technical evaluator.

You are working inside the existing `Monolithic-Dev/Zubaan` repository.

The seven approved implementation phases have been completed and merged
according to the supplied project-status report. Do not assume the
report is perfectly current. Verify the actual repository, current
branch, commit SHA, files, tests, PR history and running application.

Your objective is to deliver the strongest honest Round 2 release
candidate and produce a separately scoped finale architecture proposal.
Do not blindly create a new Phase 08.

### A. Mandatory documentation review

Read completely:

-   `ZUBAAN_PROJECT_STATUS_AND_PPT_BRIEF.md`
-   All files in `docs/architecture/`
-   All files in `docs/implementation/`
-   All seven phase specifications and handoffs
-   All files in `docs/release/`
-   `README.md`
-   `docker-compose.yml`
-   `.env.example` if present
-   Existing ADRs and test documentation

If any named file is absent, record that fact. Do not invent its
contents.

### B. Repository and implementation audit

Before editing:

1.  Run `git status --short --branch`.
2.  Record current branch and `git rev-parse HEAD`.
3.  Check whether the working tree is clean.
4.  Inspect recent commits, branches, tags and remotes.
5.  Inspect all routes and identify the actual entry points.
6.  Trace every visible button to its callback/service/API.
7.  Trace speech capture through provider adapter, parser, domain state
    and UI.
8.  Trace save/load/export through IndexedDB.
9.  Inspect the voice gateway and secret handling.
10. Run the existing test/build commands and record actual output.

Create `docs/release/IMPLEMENTATION_REAUDIT.md` with: - Requirement
ID. - Expected behavior. - Relevant file/function. - Actual
implementation status. - Test evidence. - Manual evidence still
required. - Severity. - Corrective action.

Use only these statuses: `VERIFIED_AUTOMATED`, `VERIFIED_MANUAL`,
`IMPLEMENTED_UNVERIFIED`, `PARTIAL`, `MISSING`, `BLOCKED`.

Do not say a provider works because an environment variable exists or a
capability endpoint reports it configured.

### C. Preserve the approved architecture

The current Round 2 architecture is intentionally: - React +
TypeScript + Vite. - Deterministic bounded agreement engine. -
Browser-local IndexedDB. - Optional same-origin Node speech gateway. -
Sarvam/Deepgram provider adapters. - Keyless Docker startup. - Guest
access. - Hindi and Indian English agreement interpretation. - Separate
multilingual transcription studio.

Do not replace IndexedDB with PostgreSQL for Round 2. Do not add
mandatory login. Do not add microservices, Kubernetes, Kafka or Redis
without an evidence-backed requirement and explicit approval. Do not
expand agreement interpretation to languages supported only by the voice
studio. Do not introduce an LLM into material agreement decisions. Do
not create fake authentication, fake payments, fake cloud sync or fake
identity verification.

### D. Resolve release blockers first

Prioritise the release gates in this order:

1.  GitHub Actions must execute actual jobs and pass. Diagnose whether
    the failure is billing/runner configuration or workflow code. Do not
    call a zero-step failure a code test failure or a pass.
2.  Repository owner must approve making the repository public. Do not
    change visibility without explicit authorization. Prepare a
    public-release checklist.
3.  Verify anonymous clone and a teammate's independent Docker Compose
    startup without `.env`, API keys or browser data.
4.  Verify the main screen, `/healthz`, Nginx proxy and security
    headers.
5.  Test the real Hindi and Indian English STT path using actual
    microphone audio in supported desktop Chrome.
6.  Test actual TTS generation and audible playback.
7.  Test cancellation, silence, permission denial, provider timeout,
    invalid key, rate limit and fallback.
8.  Rehearse the complete two-role agreement workflow.
9.  Verify persistence, reload, export and digest verification.
10. Complete manual accessibility checks.
11. Prepare the actual YouTube video and PDF deck.

No release gate may be marked complete without recorded evidence.

### E. Voice integration correctness

Review the currently integrated Sarvam Saaras v4, Deepgram Nova-3 and
Sarvam Bulbul v3 routes.

Consult official docs: -
https://docs.sarvam.ai/api-reference/speech-to-text/transcribe -
https://docs.sarvam.ai/api-reference/text-to-speech/convert

Check whether the current Sarvam TTS model should be benchmarked against
`bulbul:v4-flash`. Do not upgrade merely because it is newer. Compare
actual latency, pronunciation, code-mixed readback quality, supported
language and cost.

All provider secrets must remain server-side. Never expose keys through
Vite client environment variables, logs, test fixtures, screenshots or
documentation.

Ensure the voice pipeline is:

microphone → consent → bounded capture → provider adapter →
transcript/source metadata → normalization → deterministic parser →
ambiguity resolution → structured terms → visible/audible readback →
comprehension check → revision/review.

The same parser and domain state machine must be used for typed, sample
and live ASR input.

A provider failure must not silently turn into a sample. The user must
explicitly select a labelled fallback.

Do not claim real-time streaming if the implementation records a clip
and sends it after capture ends.

### F. Product and UI/UX improvement

Review the actual UI at all routes and at 320, 360, 390, 768, 1024 and
1440 px widths, in light and dark themes.

Improve the visual system without replacing working components
unnecessarily.

The desired product experience:

**Landing** - Clear Zubaan positioning. - Human problem statement. -
Working Start Agreement CTA. - Working fictional demo. - Real workflow
preview. - Honest trust/privacy boundaries. - No fake testimonials,
partner logos or unsupported claims.

**Workspace** - Strong first-run experience. - Primary new agreement
action. - Recent local records. - Clear local-only indicator. - Useful
sample preview.

**Agreement flow** - Voice as the primary interaction. - Large
accessible mic control. - Clear recording/processing/speaking/error
states. - Structured term cards. - Targeted clarification. - Readback. -
Amount-and-unit comprehension check. - Field-specific correction. -
Counter-offer. - Revision timeline. - Separate role decisions. -
Explicit save.

**Records** - Search, filter, sort and useful record cards. - Meaningful
empty state. - Revision details. - Export and digest verification. -
Clear local-only storage disclosure.

**Voice Studio** - Retain as a separate multilingual
transcription/playback utility. - Clearly say its transcripts are not
agreement terms. - Keep provider diagnostics separate from the core
workflow.

**Settings** - Local profile alias. - Preferred language. -
Voice/playback settings. - Reduced motion and readable text options. -
Consent and provider disclosures. - Clear local data controls.

Use a consistent premium design system: restrained palette, readable
premium fonts with Indic script coverage, consistent spacing, icons,
responsive cards and purposeful motion. Prefer self-hosted fonts. Use
Lucide or existing SVGs consistently. Respect reduced-motion settings.
Do not add decorative animation that harms usability or performance.

Every visible button must perform its advertised action. Remove dead
links and placeholder controls.

### G. Do not add login or PostgreSQL to Round 2

Keep guest access as the default. The current IndexedDB store is the
local browser database. Explain its limits honestly.

Create a separate document:
`docs/product/FINALE_ENTERPRISE_EVOLUTION_PROPOSAL.md`

It must propose, but not implement: - Real OIDC authentication and
account recovery. - Optional guest-to-account migration. - PostgreSQL
server-owned records. - Workspace memberships and authorization. -
One-time expiring invitations. - Cross-device review. - Audit trail and
consent records. - Data export/deletion/retention. - Backup and
restore. - Optional append-only wage event ledger and disputes. - Threat
model, privacy and legal review. - Operational monitoring and
deployment.

Keep a modular monolith. Do not prematurely split services. Use money in
integer paise. Never treat a payment acknowledgement as bank
verification. Do not add a payment ledger until the product owner
approves its scope and safety model.

### H. Evaluation and evidence

Run the existing synthetic suite and preserve its denominators.

Do not fabricate the frozen 40-utterance live benchmark. If consented
speakers are available, run the protocol and record: - speaker count, -
language distribution, - device/browser, - provider/model, - exact
transcript, - reference transcript, - field extraction, - correction
required, - latency, - failure type, - human-rated TTS result.

If the benchmark cannot be run, mark it pending and explain why.

### I. Git workflow

Do not work directly on `main`. Do not force-push. Do not overwrite user
changes. Do not fabricate PRs or reviews.

Use small, focused branches, for example: -
`fix/release-ci-and-compose` - `fix/voice-live-verification` -
`feat/agreement-flow-ux` - `feat/records-discovery` -
`fix/accessibility-release-gates`

Use Conventional Commits.

Every PR description must contain: - Problem and objective. -
Requirement IDs. - Files/modules changed. - Architecture impact. - Tests
executed and results. - Manual tests still pending. - Security/privacy
impact. - Screenshots or recording. - Known limitations. - Rollback
instructions. - Definition of Done.

Merge only after required CI checks and human review. Do not claim a PR
exists unless it was actually created.

### J. Required deliverables

Produce:

1.  `docs/release/IMPLEMENTATION_REAUDIT.md`
2.  Focused code fixes for verified release-blocking defects.
3.  Updated tests and CI configuration where required.
4.  `docs/product/FINALE_ENTERPRISE_EVOLUTION_PROPOSAL.md`
5.  `docs/release/ROUND2_FINAL_VERIFICATION.md`
6.  Updated README with exact setup, routes, voice support, limitations
    and demo links.
7.  A concise three-minute demo script.
8.  A pitch deck content outline based on the exact verified build.

Do not claim the video or PDF exists until they are actually created and
checked.

### K. Final report

At the end, report:

-   Exact final commit SHA.
-   Branch and PR links.
-   Actual CI result.
-   Actual Docker clean-clone result.
-   Actual microphone/STT/TTS result.
-   Full agreement-flow result.
-   Actual test totals.
-   Accessibility review status.
-   Public repository status.
-   Outstanding blockers.
-   Exact submission assets and links.
-   Features deferred to the finale.

Use `VERIFIED`, `NOT VERIFIED`, `BLOCKED` and `DEFERRED` accurately.

The objective is not to make the project look finished. The objective is
to make the demonstrated product genuinely work, make the evidence
reproducible, and make every claim trustworthy.

## PROMPT END

------------------------------------------------------------------------

# 11. Final recommendations

  -----------------------------------------------------------------------
  Question                            Recommendation
  ----------------------------------- -----------------------------------
  Should we rebuild the existing app? No. Preserve the seven-phase
                                      implementation.

  Should we add a login page now?     No mandatory login. Keep guest
                                      access.

  Should we add PostgreSQL now?       No. IndexedDB is sufficient for the
                                      current local-first prototype.

  Is IndexedDB an actual database?    Yes, a browser database; not a
                                      server-side multi-user database.

  Should we improve the UI?           Yes, after verifying the core
                                      workflow and prioritising
                                      high-value UX defects.

  Should we improve STT/TTS?          Yes. Prove current integrations
                                      first, then benchmark alternatives.

  Should we add all 23 languages to   No. Add each language only after
  agreement understanding?            reviewed parsing, prompts and
                                      evaluation.

  Should we add payment tracking?     Only after a separate approved
                                      domain, safety and security design.

  Should we add AI/LLM everywhere?    No. Preserve deterministic
                                      financial and agreement invariants.

  Should we create Phase 08?          No. The approved plan explicitly
                                      stops at Phase 07. Use a separate
                                      finale evolution proposal.
  -----------------------------------------------------------------------

## The most important point

Zubaan's differentiator is not a dashboard, login screen or a speech
API.

It is this interaction:

**A worker speaks a work proposal → Zubaan understands the important
terms → identifies a misunderstanding → asks the right question → reads
the corrected terms back → lets both people review the same revision →
preserves the resulting record.**

That must be the centre of the product, the architecture, the demo and
the pitch.

Build the reliable product first. Make it beautiful second. Expand it
into a multi-user enterprise platform when the product requirements and
available time justify it.
