# ZUBAAN | Product Requirements

> **Architecture review revision v1.1 — 27 Nov 2026.** Product positioning approved by the lead; architecture changes below are proposed for approval. `ARCHITECTURE_REVIEW_AND_FREEZE.md` records the cross-document decisions and release gates. The normative v1.1 contract in 02 and 03 supersedes earlier illustrative examples where they differ. No implementation or test results are claimed. P1 is deferred by default; it may be reopened only by explicit lead approval after all P0 gates and protected submission time are satisfied.

**BRD · PRD · SRS · requirements traceability**  
*Speak. Understand. Agree. Track.*

| Control | Value |
|---|---|
| Baseline | Approved `FINAL_IDEA_SPECIFICATION.md` v1.0; engineering baseline v1.1 (proposed freeze, 27 Nov 2026) |
| Competition | Scaler × Wispr Flow — India Runs on Voice; Round 2; Livelihoods and small businesses |
| Team | Code Blooded, two members; roles assigned by strengths, not assumed |
| Status | Proposed general engineering baseline, awaiting approval; no implementation started |
| Deadline | 30 Nov 2026 23:59 IST per account evidence; internally ready by 29 Nov |
| Scope | P0 mandatory; P1 default deferred, all-or-none only on approved reopening; F finale; X excluded |
| Owners | Product/voice owner (PV); systems/reliability owner (SR); both approve scope and releases |

## 1. Executive BRD

Zubaan is a worker-first, voice-native work understanding and record system for short daily-rate informal jobs. A worker speaks the terms, hears the precise meaning, corrects errors, optionally invites a hirer into a shared review, and receives a portable account with explicit provenance. If both choose to review, each can ask questions, change terms or decline. The distinctive path detects a consequential misunderstanding (e.g. daily rate versus total), explains it and requests independent role-turn decisions on exactly the same revision. Later work/payment events can be reconciled without conflating a reported transfer with a mutually acknowledged transfer. It is not a hiring marketplace, e-signature service, payment system, legal adviser or dispute tribunal.

### 1.1 Problem, evidence and limits

Informal work arrangements may be spoken, involve advances and multiple interpretations, and be difficult to document or enforce. The [study of seven Navi Mumbai day labour markets](https://www.cambridge.org/core/journals/journal-of-institutional-economics/article/abs/impediments-to-contract-enforcement-in-day-labour-markets-a-perspective-from-india/EE11CAC22D019D96A72650CEE454E762) supports the existence of enforcement barriers. [Transparent constructions](https://www.tandfonline.com/doi/full/10.1080/17530350.2022.2087717) is carried forward evidence for verbally agreed wages and advances. [J-PAL's informal labour mediation research](https://www.povertyactionlab.org/initiative-project/soft-skills-mediation-and-labor-market-efficiency-informal-labor-markets?lang=en) investigates relevant mechanisms; it does not establish that Zubaan works. [PIB e-Shram registry Aug 2026](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159705&lang=1&reg=6) provides ecosystem scale (31.89 crore registrations as cited in the approved research), not our TAM or a count of disputed wages. No firsthand interview, causal impact, partner commitment or actual usage is claimed. The approved dossier is the source for these findings; this package does not recalculate market statistics.

| Root cause | What Zubaan can improve | What it cannot establish |
|---|---|---|
| Different interpretation of rate/unit or date | Explicit canonical terms and targeted spoken repair | Full comprehension or freely given consent |
| Missing/forgotten details | Structured personal account and portable record | Objective truth or official receipt |
| Changes to an offer | Exact-field revisions and fresh review | Fairness or enforceability of terms |
| Cash payment confusion | Acknowledgement and dispute-aware projection (P1) | Proof that money changed hands |
| Coercion, deliberate nonpayment, insolvency | Optional participation, safe exit; later human support | Enforcement, protection from retaliation, solvency |

### 1.2 Objectives and decision criteria

| ID | Objective | Measure / decision | Horizon |
|---|---|---|---|
| B-01 | Make an important work interaction possible by speaking | Live proposal → clarification → repair → counter-offer → both role decisions → saved/exported record | R2 |
| B-02 | Prevent silent changes and material misinterpretation | Zero silent wrong critical commitments in evaluated suite; 100% exact-version/stale-response invariant tests | R2 |
| B-03 | Preserve value without hirer participation | Personal-save and discard routes work, no mutual label without assent | R2 |
| B-04 | Meet competition startup and submission gates | Fresh public clone, keyless compose, actual voice demo, ≤180 s video, readable PDF | R2 |
| B-05 | Assess whether richer dialogue helps | Compare oral/voice-note baseline, structured read-back and targeted teach-back with synthetic roleplays; report completion and time | R2 exploratory |
| B-06 | Reconcile payments responsibly | Reported/acknowledged/disputed separation and exact arithmetic; no transfer | P1/F |
| B-07 | Establish responsible adoption | Safe independent access, worker and hirer discovery, repeat use, partner validation | After prototype |

Prioritization is based on product value, deadline, safety, risk and one compelling end-to-end flow, not a fabricated official score. The approved comparative decision retains Zubaan 79/100, Apna Hisaab 77, Original Zubaan 76, HunarCheck/Milaan/Mistri 75, Casebook 74, Kaam Ka Haq 73, Badlav 69 under internal weights. Zubaan leads narrowly; a strong refusal/adoption barrier could change the decision. No fresh ranking is needed unless material evidence arises. Zubaan avoids an authorised government acknowledgement dependency (Kaam Ka Haq); it does not require instructor-reviewed assessment corpora (HunarCheck). Its distinctiveness over voice ledgers and agreement products depends on demonstrating useful repair, not claiming invention.

### 1.3 Stakeholders and business outcomes

Worker is the primary beneficiary and decision-maker for a personal record. Hirer is an optional participant, not an administrator of worker records. Facilitator may help only with voluntary consent; no implicit power to accept. Judge evaluates synthetic scenarios. Product/voice owner maintains prompts and UX; systems/reliability owner maintains deterministic contracts and release evidence. Team lead submits once after peer review. Potential NGO, contractor association or labour-support partner is a future stakeholder, not a committed customer.

Value hypotheses: avoid misunderstandings, reduce duplicate manual record entry, support a portable chronology and easier reconciliation. Initial distribution through voluntary worker-support or small-contractor networks; test willingness privately. Worker-facing access should remain free; optional contractor coordination or NGO-supported operating model is a hypothesis, not validated pricing. No selling worker data, wage-recovery fee, compulsory employer adoption, scoring or paid marketplace. Success at pilot scale requires independently reviewed safeguarding and repeat use, not merely download counts. See 05 for GTM and measurement.

## 2. Competition and scope baseline

Sources: supplied `Round2.pdf` p.1, `Submission Requirements.png`, the authenticated Round 2 dashboard screenshot and [official website](https://hackos.scaler.com/wispr/), [public dashboard](https://hackos.scaler.com/wispr/dashboard.html), as captured in approved final specification. The authenticated brief permits continuing R1 or starting new. R1 quality checks passed; no final R1 evaluation score assumed. Public date discrepancy (Nov 29 vs supplied Nov 30) remains; confirm account cutoff. Detailed authenticated “How builds are evaluated” criteria unavailable in the supplied material; do not infer exact scoring. Round 2 requires one core flow, not full production launch. Official: public GitHub, root docker-compose.yml, start/display main screen without secrets, approximately 300+ original hackathon lines, public/unlisted YouTube ≤3 min, PDF text covering problem/solution, users/reach, dependencies/failure and launch/growth, optional live link bonus, one submission. Keyless end-to-end text/demo plus real live speech on supported browser is our strategic reliability choice; the rule itself only mandates shell startup without secrets. Do not claim Wispr runtime API requirement.

| ID | Scope | Deliverable | Explicit boundary |
|---|---|---|---|
| P0-01 | Must | Keyless welcome, health, synthetic seed, help | No auth wall or cloud service |
| P0-02 | Must | Actual push-to-talk ASR and spoken read-back on verified setup | Browser/network/device dependent |
| P0-03 | Must | Hindi/English and bounded Hinglish | Claim tested subset only |
| P0-04 | Must | Bounded daily-rate proposal and clarification | One worker, one hirer, INR, whole days |
| P0-05 | Must | Personal save, optional shared review, discard | Synthetic; no private vault claim |
| P0-06 | Must | Material comprehension question, repair | No worker scoring |
| P0-07 | Must | Field correction/counter-offer, version and two role decisions | Same-device role-level independence, no identity verification |
| P0-08 | Must | Persistence, history, digest, JSON + print export | Device-reported time, no signature |
| P0-09 | Must | Recovery, no-save, reset, consent, explicit mode labels | No raw audio storage, no automatic share |
| P0-10 | Must | Tests, real-voice evidence, clean clone, submission assets | No fabricated metrics |
| P1-01 | Stretch | Acknowledge completed whole-day work | Only after accepted terms, no post-start changes |
| P1-02 | Stretch | Actual advances/payments and partial balances | No transfers, no deductions |
| P1-03 | Stretch | One disputed payment preserved outside projection | No verdict; event accounts retained |
| F-01 | Finale | Settlement closure, linked reversals and review | Not working R2 unless separate approved scope |
| F-02 | Finale | Independent device access, secure storage, partner onboarding | Requires real-data safety and legal review |
| X-01 | Excluded | Hiring, biometric identity, e-sign, statutory payroll, payments, adjudication | Never implied in demo |

If any P1 item is omitted, hide interactive ledger or show a clearly labelled non-interactive illustration of future workflow; do not present an incomplete P1 implementation as working. P0 wins every scheduling conflict. No production real-data use. No generic document RAG, government APIs, UPI, SMS, ML training, vector DB, microservices, queues or Kubernetes. P1 completion is not a requirement for R2 acceptance. Freeze decision: P1 off by default, no implementation allocation until lead explicitly reopens after P0 release candidate, tested assets and buffer. F and X are not backlog commitments for this round.

## 3. Personas, JTBD and UX principles

All personas fictional. Raju (adult painter) speaks Hindi, prefers voice, wants rate and payment date clear. Meena (casual worker) has uncertain device access and may decline sharing; wants safe no-save. Suresh (small hirer) wants fewer misunderstandings and clear advances. Nila (worker-support facilitator, future) wants source-labelled records and safe handoff. Judge (synthetic tester) wants a working app, clear supported-browser instructions, predictable fallback. No assumptions about literacy or technology access for every member of any demographic.

| Persona | Job | Success signal | Harm to avoid |
|---|---|---|---|
| Raju | Understand amount per day vs total; change due date | Correctly states current terms and can decline | Wrong amount locked, loss of agency |
| Meena | Keep record only if safe | No automatic save/share; obvious reset | Exposure on hirer's device |
| Suresh | Review same scope and confirm or counter | Same revision visible; no old approval reuse | One-sided hidden edits |
| Nila | Review an account with consent | Later provenance-labelled chronology | Treating account as proof |
| Judge | Test real voice and degraded input | Shell without keys; accurate labels | Mistaking samples for ASR |

Voice primary for proposal, clarification, read-back, answer, correction, counter-offer and confirmation. Tap-to-talk/handover and accessible manual controls are allowed; no always-on mic, no voice biometrics. Large text, clear role and locale, plain language, repeat, stop and refusal. Do not require reading legal text to use it. Language target hi-IN/en-IN with tested code-mix, not universal Indian language support. Avoid shaming comprehension mismatch; explain app may have misunderstood.

## 4. User stories and use cases (PRD/SRS)

| Story | As a… I want… so that… | Given / when / then acceptance | Scope |
|---|---|---|---|
| US-01 | Judge, open without credentials | Given no env, when compose starts, then home+sample/help load and /healthz=200 | P0-01 |
| US-02 | Worker, choose language and consent before speech | Given no consent, when tap mic, then notice precedes deliberate opt-in; denial never starts mic | P0-02/09 |
| US-03 | Worker, speak naturally | Given supported locale and live audio, when final utterance arrives, then candidate terms shown/read, missing material field requested | P0-02/03/04 |
| US-04 | Worker, correct only wrong amount | Given candidate ₹900, when “700 per day, not 900”, then exact rate patch preview, no other material field changes, explicit confirmation required | P0-04/07 |
| US-05 | Worker, understand pay | Given ₹700/day ×3, when I answer ₹700 total, then possible mismatch explained; not accepted until match and separate assent | P0-06 |
| US-06 | Worker, choose personal path | Given confirmed draft, when counterpart unavailable, then personal only saved on explicit choice; discard leaves no record | P0-05 |
| US-07 | Hirer, review voluntarily | Given shared opt-in, when explicit handover, then new role turn, consent and current terms read; no role authentication claim | P0-05/07 |
| US-08 | Either role, propose different deadline | Given Sunday current, when ask Saturday, then patch preview exact absolute date; new revision and reset approvals | P0-07 |
| US-09 | Either role, decline or say conditional yes | Given review, when decline/conditional response, then no mutual label; condition becomes proposal or clarification | P0-07/09 |
| US-10 | Both roles, confirm same record | Given matched comprehension and latest revision, when two separate active role decisions recorded, then mutual-role label; stale/duplicate events cannot advance | P0-07 |
| US-11 | Worker, retain and inspect record | Given explicit save, when reload, then exact revision/history and provenance; export preview plus digest | P0-08 |
| US-12 | Worker, stop safely | Given listening/speaking, when stop, then cancel and ignore callbacks; choose discard or save only confirmed personal record | P0-09 |
| US-13 | Judge, recover unavailable voice | Given missing mic/voice/network, when error, then clear state and retry/fallback; sample not marked live | P0-09 |
| US-14 | Worker, delete synthetic data | Given saved records, when confirm reset, then local stores cleared and pending writes cancelled; exports/provider not recalled | P0-09 |
| US-15 | Participant, record actual work and payment | Given shared record and optional module, when completed days/payment reported then two distinct acknowledgements; planned advance not received | P1-01/02 |
| US-16 | Worker, contest event | Given reported transfer, when worker says not received, then dispute preserved and shared balance excludes that event | P1-03 |
| US-17 | Both, close settlement | Given no unresolved and net zero, when both accept exact ledger digest, then closed (not proof of satisfaction) | F-01 |

### UC-01 — Canonical core flow

Preconditions: synthetic demo, supported browser, microphone consent, role worker. Fixed demo reference date 27 Nov 2026; explicit future dates 7–9 Dec (3 days), payment 13 Dec then 12 Dec. Live non-demo uses device time in Asia/Kolkata; no real worker data. Worker says “Suresh ji ke saath teen din painting, saat sau roz, paanch sau advance, Sunday tak payment.” Ask worker alias, job start, absolute deadline and whether ₹500 proposed or actually received if missing/ambiguous. Only proposed advances belong to terms; if actual received is stated, clarify proposal separately and explain recording actual transfer is P1 (if absent). Confirm read-back (₹700 each day, ₹2,100 planned, proposed ₹500). Create local in-memory revision 1. Offer personal save or shared opt-in. Shared role review requires each role to opt in and receive material read-back. Teach-back asks “one full day kitna?” If answer “700 total for all three” detect unit mismatch, not accept; re-explain, retry and allow exit. Worker gives separate v1 acceptance after repair; hirer proposes Saturday instead of Sunday during separate review. Preview absolute deadline 12 Dec; confirm change; create revision 2 and invalidate all pending decisions. Both explicitly review, pass selected check and accept current revision in separate turns. If no saved record yet, show explicit save step (both role review includes acknowledgement of shared storage; worker chooses save). Export JSON/print on explicit preview. Saved label “Both roles confirmed this version (self-declared; identity not verified).” No e-signature or legal validity claim.

Alternate paths: unknown/contradictory amount → one question, bounded retry and text/manual entry; unsupported hourly/piece rate → no supported agreement; permission denied → input mode labelled; role declines → no mutual label, worker can return to own confirmed snapshot or reconfirm edited personal account; lost tab before save → unsaved work lost; storage unavailable → no saved claim, optional clearly labelled UNSAVED DRAFT print if safe (no record digest or saved claim); duplicate/stale callback → ignore or error; no consent → no audio. Counter-offer not an approval. Personal-save branch does not expose data automatically. No background automation.

### UC-02 — Optional reconciliation flow

Preconditions: P1 enabled as a complete module; saved mutually role-confirmed record, fixed accepted terms. Report ₹500 received advance, independent role-turn review; once both acknowledge, recorded received ₹500, earned ₹0, net −₹500 (not legal debt). Report all three distinct scheduled days completed, acknowledgement gives earned ₹2,100, net ₹1,600. Report actual ₹1,000 received, both acknowledge; net ₹600. Hirer reports another ₹600; worker disputes; shared received stays ₹1,500 and net ₹600, show disputed ₹600 separately. No closure in R2; F-01 would resolve explicitly then both confirm exact ledger digest. Duplicate same event id does not double count; equal amount/date different event id requires explicit distinctness confirmation. Personal event reports are not implemented in P1; the future personal ledger must remain separate and never contribute to shared net. Partial days, work beyond agreed days, reversals or deductions unsupported in P1. See 02 for exact math and schema.

## 5. Functional requirement and traceability matrix

The IDs below are stable across this package. Test IDs are planned, not executed. Evidence links go in release checklist. Module names and function signatures in 02; algorithm and benchmark in 03; tests/ops in 04; screens in 05. Each requirement must be accepted by both owners. `P0` release-blocking, `P1` conditional, `F` future.

| FR | Requirement (shall) | Scope / story | Owner / module | Verification |
|---|---|---|---|---|
| FR-01 | Start without secret or runtime database; show home/help/sample | P0-01 / US-01 | SR deploy | T-01 clean clone, T-02 offline shell after load |
| FR-02 | Disclose provider and obtain role-scoped mic opt-in; deliberate turn | P0-02/09 / US-02 | PV voice | T-03 permission and stop |
| FR-03 | Distinguish interim/final and source; speech read-back in selected locale | P0-02/03 / US-03 | PV adapters | T-04 live suite, T-05 stale callback |
| FR-04 | Extract typed fields and validate missing, units, range, absolute dates | P0-04 / US-03/04 | SR parser | T-06 gold fixtures |
| FR-05 | Preview corrections; only accepted patch changes target fields | P0-07 / US-04/08 | SR reducer | T-07 patch invariants |
| FR-06 | Ask selected material teach-back; repair mismatch, no automatic assent | P0-06 / US-05 | PV dialogue | T-08 rate/unit mismatch |
| FR-07 | Personal save/discard independent of hirer | P0-05 / US-06 | PV/SR | T-09 personal/refusal |
| FR-08 | Separate role handover and voluntary shared review | P0-05/07 / US-07 | PV dialogue | T-10 role sequence |
| FR-09 | Bind decisions to revision digest and turn; invalidate on change; conditional yes not accept | P0-07 / US-08/09/10 | SR domain | T-11 stale/duplicate/conditional/concurrent |
| FR-10 | Atomic saved history; reload; detect conflicts/storage failure | P0-08 / US-11 | SR store | T-12 IndexedDB transaction/reload |
| FR-11 | Export exact version and provenance; verify retained digest | P0-08 / US-11 | SR export | T-13 golden canonical/export tamper |
| FR-12 | Handle unsupported, silence, noise, TTS errors, repeat, stop and manual/sample modes | P0-09 / US-12/13 | PV voice | T-14 adverse input and timeout |
| FR-13 | No raw audio storage, no automatic share, reset all local stores and no unsafe privacy claims | P0-09 / US-14 | SR privacy | T-15 deletion, disclosure, hostile text |
| FR-14 | Test suite, reproducible benchmark, clean clone, video/PDF gates | P0-10 | Both | T-16 CI/release evidence |
| FR-15 | Distinct acknowledged whole-day events and deterministic earned amount | P1-01 / US-15 | SR ledger | T-17 dates/quantity/duplicate |
| FR-16 | Actual payment acknowledgement; integer net calculation | P1-02 / US-15 | SR ledger | T-18 advance/partial/excess |
| FR-17 | Preserve dispute and exclude disputed payment | P1-03 / US-16 | SR ledger | T-19 claim/counterclaim |
| FR-18 | Closure exact ledger projection and two decisions | F-01 / US-17 | Future | T-20 future |
| FR-19 | Authenticated individual access, scoped sharing and safe retention | F-02 | Future | T-21 future threat review |

## 6. Non-functional requirements (SRS)

All figures are internal release targets or measurement requirements, not benchmarks already achieved. Test environment must record hardware, OS, browser/voice versions, locale/network and build commit. A P0 miss blocks release or needs explicit approved scope change; never lower safety gates. No guarantee for arbitrary device.

| ID | Quality requirement | Acceptance / evidence |
|---|---|---|
| NFR-01 | Reproducibility | Fresh clone on teammate device, Docker Compose v2; no .env; `docker compose up --build`; document build/pull internet dependency; /healthz plus home verified |
| NFR-02 | Startup/runtime performance | Measure build/pull separately; warm localhost main usable target ≤3 s on reference laptop; browser storage operations p95 ≤250 ms for ≤100 synthetic records; actual timing logged, no unsupported SLA |
| NFR-03 | Voice reliability | ≥80% critical first-pass slot accuracy in 40 live utterance target suite, ≥95% post-repair among completed, ≥80% all-attempt post-repair slot EM and ≥80% completion of valid non-withdrawn scripted tasks (see 03); counts plus completion; zero silent wrong critical commitments |
| NFR-04 | State integrity | 100% tested stale/duplicate/wrong-role/wrong-revision and forbidden transitions rejected or idempotent; no floating point currency |
| NFR-05 | Availability/degraded behavior | Static main usable without external speech/LLM after assets loaded; clear failure and manual/sample fallback; voice availability not inferred from health |
| NFR-06 | Privacy/security | Synthetic only, consent before microphone, zero retained raw audio, no PII in logs/exports committed, no automatic share, no critical/high unresolved exploitable findings before release |
| NFR-07 | Accessibility | Keyboard controls, visible focus, screen reader label, text equivalent for each prompt, live region, minimum 44 CSS px target as design target, WCAG 2.2 AA contrast goals (4.5:1 ordinary text); manually check at 320/360/768/1280 widths |
| NFR-08 | Maintainability | Strict TS, lint and format checks, pure domain functions, named adapters, unit tests; no generated padding; ≥80% branch coverage target for domain/parser modules plus explicit invariant cases |
| NFR-09 | Data durability | Atomic writes; reload preserves exact saved state; no auto-save before choice; restore only from same origin; export explicit; storage loss disclosed; local reset verified |
| NFR-10 | Observability | In-memory numeric counters and diagnostic status, no raw transcript/audio in logs; export aggregate test report explicitly; build version visible |
| NFR-11 | Safety | No claims of identity, legal signature, secure vault, actual cash transfer, worker scoring, guaranteed wage recovery; any real-user harm blocks pilot |
| NFR-12 | Demo | ≤180 s video, actual voice, role/correction visible, public or unlisted; PDF real text; no simulated voice represented as live |
| NFR-13 | Future scale | Do not claim concurrency/scalability in R2. Before pilot: server threat model, access control, migration, backup/restore/load targets approved with partner |

## 7. Business acceptance and change control

G0 competition account check, G1 actual voice, G2 independent safe discovery if possible, G3 compare comprehension to simpler workflow, G4 integrity and privacy, G5 end-to-end P0, G6 submission. Record each as pass/fail/not run, test artifact path, date, owner, residual limitations. G2/G3 are exploratory research, not prerequisite to claim a synthetic prototype exists; no real pilot or causal claims without evidence. G1 cannot be replaced with sample-mode tests. G4/G5/G6 release blockers. If speech fails, use guided shorter live turns or tested optional local adapter; if unresolved disclose and seek approved scope change, not fake the demo. No pivot without explicit approval.

Acceptance of general docs by lead is required before phase-wise specifications. Change proposal states requirement ID, impact on architecture/test/security/schedule, and whether P1 gets cut. Both review in Git PR once repo exists. Baseline amendments bump document version and update cross-references; no unrecorded scope expansion. No implementation, no PRs, no submission performed here.

## 8. Supporting source register and companion contracts

Approved baseline §§1–5, 10–16 and earlier research ZIPs are the product evidence source; this document is independently readable. Current stack references and ADRs are in `02_TECHNICAL_ARCHITECTURE.md`; voice datasets, evaluation and source references in `03_INTELLIGENCE_AND_EVALUATION.md`; threat controls and release gates in `04_ENGINEERING_SECURITY_OPERATIONS.md`; screen, accessibility, delivery and launch in `05_PRODUCT_EXPERIENCE_DELIVERY.md`. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) is a design reference, not a compliance certification. [Indian Contract Act](https://www.indiacode.nic.in/handle/123456789/12845), [Code on Wages](https://www.indiacode.nic.in/indiacode/handle/123456789/15793?view_type=browse) and [DPDP Act](https://www.indiacode.nic.in/bitstream/123456789/22037/1/a2023-22.pdf) are carried forward legal boundaries, not newly verified legal opinions. Verify application and commencement with counsel before real-data rollout.


## 9. Freeze acceptance clarification (v1.1)

P0-01–10 remain mandatory; no product pivot. P1-01–03 now deferred by default, not a promised Round 2 deliverable. FR-15–17 and T-17–19 are conditional future contracts; F-01/02 remain later. Separate role turns are self-declared, not independent authenticated participants. The selected reference demo requires actual mic and spoken readback on tested branded Chrome; keyless text/sample path is independent of speech provider but not a substitute for the live gate. A successful complete demo uses at least one targeted rate-unit check requiring explicit unit, a material counter-offer and both fresh role decisions. Personal path after shared refusal forks a new record with fresh worker readback/confirmation/save; no leaked counterpart history. No data save on decline alone. If secure crypto/storage unavailable, home still loads; do not claim saved/verified success. See 02 §10, 03 §10 and 04 §11 for exact guards and  `ARCHITECTURE_REVIEW_AND_FREEZE.md` for consolidated FR/NFR traceability and readiness gates.
