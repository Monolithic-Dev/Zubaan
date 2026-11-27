# ZUBAAN | Product Experience & Delivery

> **Architecture review revision v1.1 — 27 Nov 2026.** Product positioning approved by the lead; architecture changes below are proposed for approval. `ARCHITECTURE_REVIEW_AND_FREEZE.md` records the cross-document decisions and release gates. The normative v1.1 contract in 02 and 03 supersedes earlier illustrative examples where they differ. No implementation or test results are claimed. P1 is deferred by default; it may be reopened only by explicit lead approval after all P0 gates and protected submission time are satisfied.

**UX specification · conversational copy · launch plan · delivery and judging readiness**

| Control | Value |
|---|---|
| Baseline | Approved `FINAL_IDEA_SPECIFICATION.md`; engineering v1.1 (proposed architecture freeze), 27 Nov 2026 |
| Track | Livelihoods and small businesses — Scaler × Wispr Flow, India Runs on Voice |
| Team | Code Blooded; two people; PV product/voice and SR systems/reliability |
| Deadline | Account evidence: 30 Nov 2026 23:59 IST; internal readiness by 29 Nov; recheck account |
| Scope | P0 complete voice-to-reviewed-record workflow; P1 bounded ledger optional; F future; synthetic-only |
| Status | Product experience and delivery contract, awaiting approval; no UI built, demo recorded, deck generated or entry submitted |

## 1. Experience strategy and product positioning

Zubaan is a spoken work understanding and wage record tool, not a contract generator with a mic icon. Its primary journey follows a real verbal discussion: speak a short job offer, hear what it means, clarify one issue, review or negotiate, decide voluntarily and keep a portable account. A worker can use it without hirer involvement. The optional ledger follows the same terms after work starts, without pretending to verify cash or decide a dispute. The most important demo moment is not transcription or a dashboard; it is when the worker hears an incorrectly understood unit, corrects it, and both roles accept the same revised terms. The phrase “Speak. Understand. Agree. Track.” describes the overall product vision; if ledger P1 is not implemented, track refers only to saved work-record history in R2, and future wage tracking is explicitly labelled roadmap.

Initial segment: short daily-rate painting/construction jobs, adults, single worker/hirer, INR, whole days. The fictional Raju/Suresh case is a test scenario, not a real interview or employment agreement. Meena (worker with shared handset) motivates voluntary no-save/exit. A future facilitator helps only with worker consent. Judge is a synthetic tester. Product should remain useful and understandable in Hindi, English and bounded Hinglish; voice primary but accessible text/assisted interaction available. Do not assume all informal workers cannot read, own smartphones or want voice processing. No Aadhaar, phone number, sign-up, payment or formal signature prompts. No social feed, marketplace, gamification or worker scores. No intrusive overlays. Avoid coercive wording such as “accept to proceed” or “your contractor is waiting”; allow refusal and stop on every review screen.

**Canonical copy hierarchy:** one main task, a short question, clear active role/locale and microphone status; then current critical terms, a repeat action, and accessible fallback/stop. Legal limitations in short contextual plain-language statements, not a dense blocking legal page. Evidence label always visible near saved status, not buried in settings. All examples in app synthetic. Main screen remains usable if ASR/TTS unsupported. Real voice and synthetic scenario are separate concepts: actual microphone can capture fictional terms, but samples are never labelled live.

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

## 5. Delivery priorities and ownership (general plan, not phase implementation)

Two people; assign PV product voice/UX and SR deterministic engine/infra by skills, coordinate interfaces before independent edits. Both review domain guards and release artifacts. This table is a milestone-level delivery envelope only; detailed phase-wise task files are expressly deferred until baseline approval.

| Milestone / date | PV responsibility | SR responsibility | Joint acceptance |
|---|---|---|---|
| Nov 27, baseline + feasibility | Test actual speech locales/voices and prompt copy | confirm Docker/stack feasibility, schema and contract review | G0 account check, G1 real mic/TTS initial spike, approve docs |
| Nov 28, core vertical slice | consent, voice conversation, repair, handover, accessible UI | parser, revisions, reducer, persistence, digest/export | G4 safety/integrity and G5 P0 actual voice end-to-end |
| Nov 29, readiness | refine UX, real roleplay demo, record video/deck narrative | full test matrix, peer clean clone, CI/release, original code evidence | freeze by midday if possible, P1 deferred by default; submit-ready by end of Nov 29 |
| Nov 30, buffer | verify video/deck and link signed out | verify public repo/tag, optional HTTPS link | lead peer review and one submission well before confirmed 23:59 cutoff |

P1 cut if any P0 gate incomplete or freeze threatened. Do not spend day on extra languages, dashboards or live deployment before real voice loop works. If G1 weak, shorten turns and restrict supported phrases; evaluate alternative ASR only if independently tested without complicating startup. Do not weaken guard/consent to make demo easier. If no safe live voice, seek explicit revised decision; never mislabel a sample. G2 exploratory independent user conversations if safe and feasible; no real worker data in app. G3 compare roleplay conditions if time; disclose not run if absent. No field results invented. Exact work packages, commits, branches and tasks defined in later phase documents; general Git and CI policy in 04. This is not an instruction to implement now.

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

## 7. Market, adoption and business validation

### 7.1 Beachhead and competitor position

Primary user: adult worker on short painting/construction job, small contractor/direct hirer. Current alternatives verbal discussion, WhatsApp voice notes, paper diary, wage ledgers, generic digital contracts. [Vofa](https://play.google.com/store/apps/details?id=com.vofa.mobile) voice agreement/acknowledgement, [Saakh](https://play.google.com/store/apps/details?hl=en_US&id=com.pourush.saakh) worker wage ledger, [Yojo](https://yojoapp.com/en/labour-book/) contractor labour book, [MechFlow](https://mechflo.in/) voice workshop workflow; prior research also identifies [vocal contract patent publication](https://patents.google.com/patent/US20240340185A1/en) for revisions/mutual acceptance. Not claiming global first, patentability or competitor incapability. Existing solutions may do more than advertised; no hands-on competitor audit. Zubaan's hypothesized differentiation is low-friction, worker-first material comprehension repair, optional shared exact-version review and later provenance-aware reconciliation. Validate whether better than simple readback and voice notes; if no measurable benefit, simplify. Do not position as wage theft prevention guarantee. A bad-faith employer can refuse, coerce or not pay; the app cannot enforce legal rights or solve structural problems.

### 7.2 Discovery, launch and acquisition hypotheses

R2 synthetic-only; post-finale/real pilot gated by independent safety/access/legal/provider review and partner agreement. Start with 2–3 worker conversations and 1–2 hirer conversations separately if safe and feasible, not together under employer influence. Ask about last actual arrangement, terms understood, changes, disputes, recording willingness, phone access and safety; no names, recordings or real app inputs required. Consent for notes, voluntary exit, no coercive roleplay. Report sample count, limitations and negative feedback. No commitments claimed. Questions: “What did you agree on last time?”, “Was rate per day or job?”, “Did either side change terms?”, “How did you track advance?”, “Could you safely keep a record on your phone?”, “Would asking for shared review feel awkward?”, “Would a private no-save path be more useful?” Do not lead with benefit promises. If discomfort/refusal widespread, use worker-only path only where safe; if no safe access, stop/reconsider. This is qualitative discovery not statistically valid impact evaluation.

Launch later via worker-support NGOs/labour facilitation groups and voluntary small contractor networks, explore trusted bilingual helpers. [India Labourline](https://indialabourline.org/) and J-PAL informal labour research are context/potential learning references, not partners. No automatic outreach or employer-mandated onboarding. Pilot small cohort only after safety gate; test repeat use and comprehension, not enforce payment. Growth via voluntarily shared record if safe, not referral incentives tied to employment or data sharing. Worker record free access as hypothesis; contractor paid coordination features or NGO sponsorship as future hypotheses. No sale of worker data, wage-recovery success fees, forced signing or advertising trackers. Price discovery via contractor interviews/partner budget, cost per completed task, support burden, retention; no unvalidated revenue projection.

### 7.3 Market sizing discipline

Approved dossier cites e-Shram registry 31.89 crore as Aug 2026 broad context; cite [PIB source](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159705&lang=1&reg=6) with date, do not present all registrants as potential customers. PLFS casual labour data and sector research support context, not exact addressable demand. Define TAM hypothesis only as number of eligible short daily-rate work arrangements with safe device access × plausible use frequency; data unavailable. SAM pilot geography/partner reach × eligible segment × safe access, SOM actual recruited voluntary participants × repeat adoption. Do not invent percentages, ₹ revenue or global market size. Verify government figures before deck; use dated sources and denominator definitions. Investor narrative: repeated short-job coordination, lower friction, worker-controlled access, measurable product outcomes; evidence needed for willingness to pay and sustainable support.

### 7.4 Impact and product metrics

| Level | Metric | Method / guardrail |
|---|---|---|
| Prototype | critical-field exact match, repair, completion/time, state invariants | 03 benchmark and roleplay, report counts, no field impact claim |
| Usability | comprehension match of rate/unit/date/advance, time to correct, voluntary refusal | compare voice note/readback/full; private independent answers, no worker score |
| Adoption (future) | voluntary start→appropriate saved outcome, repeat use, shared review opt-in, personal-only use | consented minimal metrics, no pressure to improve acceptance rate |
| Safety (future) | unwanted exposure, refusal comfort, reports of pushback/retaliation | independent partner reporting and stop criteria; any credible harm investigated, no target overrides |
| Financial record quality (future) | proportion of reported events with clear provenance, discrepancies documented, time to reconcile | compare with existing records, no claims of actual payment proof |
| Actual worker outcome (future) | disputes/record access/payment delays vs appropriate comparison | ethically designed partner-led study, baseline and confounding controls; no causal claim without evidence |
| Business (future) | cost per completed workflow, repeat use, contractor/partner willingness, support time | actual usage/pricing evidence, worker free access hypothesis |

No current measured impact, partner, user retention, revenue or nationwide speech accuracy. Evaluation gates in 03/04. If roleplay shows teach-back increases burden without improved material understanding, reduce questions or redesign. If workers cannot safely store a record, no real-data pilot. If legal/provider restrictions conflict, seek legal review and revise architecture rather than add unsupported disclaimer. Do not equate confirmations with freely given consent or a worker's acceptance rate with success.

## 8. Roadmap and controlled expansion

| Horizon | Scope | Evidence required |
|---|---|---|
| R2 P0 | actual voice, semantic candidate, readback/check/repair, counter-offer, exact revision review, personal path, local export, Docker/tests | T-01–16 + live evidence, synthetic only |
| R2 P1 conditional | bounded completed days, actual advances/payments, partial acknowledgement and disputed amount | entire T-17–19 after P0, no closure |
| Finale if shortlisted | independently authenticated device access prototype, safer record sharing, full bounded settlement, correction/reversal workflow, local speech adapter tests | architecture/legal/privacy/safety review and new scope approval, no production guarantee |
| Post-finale | neutral partner validation, device access and harm assessment, supported language expansion (e.g. Tamil–Hindi only after verified), effective-date amendments, human handoff | actual user evidence, provider terms, secure authz, retention/backup and operational procedures |
| Longer term | additional job types with separate rate semantics, telephony/low-network channel, reviewed labour rights info | domain research and legal validation per segment; no auto adjudication or signature claim |

Kaam Ka Haq provenance patterns and Apna Hisaab personal path already integrated; do not add public entitlement clock, vocational tutor or generic marketplace. Full ledger/settlement vision described in final idea and 02, not mandatory for Round 2. Any new scope requires updated FRs, types, tests, safety and time impact, user approval; do not treat future roadmap as release commitment.

## 9. Final handoff and approval checklist

General package approval: verify all five documents agree with approved final idea, P0/P1 boundary, local-only synthetic architecture, typed local service contracts, canonical terms and role decisions, consent, test IDs, keyless startup, deadline and no field/legal/identity claims. User approves general baseline before phase specifications. During build maintain cross-doc trace and actual outcomes. Release lead and teammate verify public clone, compose root and no .env, meaningful original source, tested real voice and labelled fallback, saved record/history/export, deletion/consent, test/evaluation report, optional P1 whole slice or hidden, known limitations, actual video ≤180 s public/unlisted, PDF readable text all four topics, optional live link HTTPS or omitted, confirmed authenticated cutoff and one submission. Record build tag and exact links; no action here. If unresolved high-risk issue, don't conceal; cut optional or seek approval. This document is product delivery strategy, not implementation plan or generated submission assets.

Source basis: approved final idea §§1–5, 10–16, earlier research and supplied authenticated dashboard/build requirements; public [hackathon](https://hackos.scaler.com/wispr/) and [dashboard](https://hackos.scaler.com/wispr/dashboard.html) links. [WCAG 2.2](https://www.w3.org/TR/WCAG22/), browser [SpeechRecognition](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition), [SpeechSynthesis](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis) and [Docker Compose](https://docs.docker.com/compose/how-tos/startup-order/) technical references. Competitor/market/legal sources are carried forward from approved dossier; not all reopened for this UX package. The exact authenticated evaluation rubric, deadlines conflict, actual speech performance and field adoption remain unresolved. Proposed wireframes, wording, dates, design tokens, ownership and launch are decisions for review, not implemented assets or measured outcomes.

### 9.1 General-document consistency review

Package-level checks performed before delivery: exactly five requested Markdown files; approved P0-01–10/P1-01–03/F-01/F-02/X-01 boundaries preserved; FR-01–19 and T-01–21 cross-reference coverage; 60 unique fixture IDs (30 development/30 held-out, 50 P0/10 P1); Markdown code fences paired; schema/source/command contracts reviewed together. Mermaid diagrams are editable source diagrams; no diagram renderer or application test was executed. These checks are documentation checks, not proof that the future implementation passes acceptance. Exact Node/dependency/image pins, Hindi prompt pronunciation, browser/provider compatibility, field validation, legal applicability and authenticated judging rubric remain pending.


## 10. Freeze UX/delivery amendment (v1.1)

Keep 16 design states, not 16 independent routes: reuse Home, Conversation/Review, Record/Export, Settings/Help; ledger hidden. Role handover is a consent screen, not login. Show active role and selected language, synthetic badge and live/text/sample provenance throughout. Distinguish “Finish speaking” (stop and drain) from “Cancel/exit” (abort, no effects); disable new mic during drain/synthesis. TTS missing or insecure origin shows guidance and text fallback, no pretend speech. Explicit readback presentation → separate teach-back → separate accept/reject; for rate-unit check require unit confirmation. Cancel preview preserves unchanged revision and any prior valid terminal decisions; new edit clears both role approvals. After shared refusal, personal route starts a fresh worker-confirmed record without counterpart history. Storage failure shows unsaved draft, optional draft print with no saved digest. Export exact same snapshot for preview/print/JSON, no automatic share.

Demo focus: a real bounded Hinglish proposal, guided missing slot, rate/unit mismatch and repair, deadline-only correction, two separate fresh role confirmations, local save/reload/export. Rehearse and time before filming; if full natural speech takes too long, use shorter genuine turns and concise edit cuts that preserve outcome, never splice sample input as live. Payment illustration is clearly FUTURE (not interactive); do not use time on it until protected P0/demo/deck ready and explicit approval. Freeze by Nov 29 noon, ready by Nov 29 evening (public date conflict), account cutoff Nov 30 23:59 IST subject to G0. One submission. No real users, recordings or partnerships claimed.
