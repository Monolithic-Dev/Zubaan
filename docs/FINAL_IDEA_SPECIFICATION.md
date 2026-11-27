# ZUBAAN

> **Architecture review revision v1.1 — 27 Nov 2026.** Product positioning approved by the lead; architecture changes below are proposed for approval. `ARCHITECTURE_REVIEW_AND_FREEZE.md` records the cross-document decisions and release gates. The normative v1.1 contract in 02 and 03 supersedes earlier illustrative examples where they differ. No implementation or test results are claimed. P1 is deferred by default; it may be reopened only by explicit lead approval after all P0 gates and protected submission time are satisfied.
## Final Idea Specification

**Voice-native work understanding and wage reconciliation for India's informal workforce**

*Speak. Understand. Agree. Track.*

| Document control | Value |
|---|---|
| Competition | Scaler × Wispr Flow — India Runs on Voice / Build for Bharat 2026 |
| Team | Code Blooded (two members) |
| Selected track | Livelihoods and small businesses (Track 4) |
| Version | 1.1 — approved product direction; proposed architecture freeze |
| Research baseline | 27 November 2026 research dossier and supplied Round 2 account evidence |
| Decision | Select Zubaan, worker-first comprehension variant |
| Approval | **Product direction approved. Architecture freeze v1.1 awaiting approval; no phase specifications or implementation authorised.** |
| Round 2 cutoff | 30 November 2026, 11:59 PM IST, per supplied authenticated requirements; target readiness 29 November |
| Audience | Judges, potential users, investors, engineers, product and research reviewers |
| Status of claims | Desk research and proposed design; no built prototype, field trial, model benchmark or signed partnership claimed |

> **Executive decision.** Zubaan is a worker-controlled spoken work-record product with optional mutual review. It converts a short daily-rate job proposal into precise terms, checks selected material misunderstandings through speech, allows parties to correct or counter-offer, preserves each revision and associates later work/payment events with the accepted terms. It remains useful when the hirer declines participation. A confirmation is a recorded role action, not identity verification, legal signature, proof of free consent or proof of payment. The complete lifecycle is the product vision; Round 2 demonstrates its smallest compelling end-to-end slice first.

---

## Contents

1. [Selection and competition fit](#1-selection-and-competition-fit)
2. [Problem and evidence](#2-problem-and-evidence)
3. [Users, personas and jobs to be done](#3-users-personas-and-jobs-to-be-done)
4. [Product definition and value](#4-product-definition-and-value)
5. [Complete product experience](#5-complete-product-experience)
6. [Voice-native intelligence](#6-voice-native-intelligence)
7. [Agreement, work and financial semantics](#7-agreement-work-and-financial-semantics)
8. [Product architecture and data flow](#8-product-architecture-and-data-flow)
9. [Selected technology stack and dependencies](#9-selected-technology-stack-and-dependencies)
10. [Round 2 scope and release boundaries](#10-round-2-scope-and-release-boundaries)
11. [Datasets and benchmark design](#11-datasets-and-benchmark-design)
12. [Competition and differentiation](#12-competition-and-differentiation)
13. [Trust, security, privacy and legal limits](#13-trust-security-privacy-and-legal-limits)
14. [Business, adoption and impact](#14-business-adoption-and-impact)
15. [Risks, decision gates and roadmap](#15-risks-decision-gates-and-roadmap)
16. [Submission and demonstration strategy](#16-submission-and-demonstration-strategy)
17. [Sources and research audit](#17-sources-and-research-audit)
18. [Approval checkpoint](#18-approval-checkpoint)

## 1. Selection and competition fit

### 1.1 What changed from Round 1

Round 1 selected Kaam Ka Haq, a voice-first civic employment-demand companion under VB-G RAM G. Its submitted idea, prompt and impact described oral applications, a dated personal record, a countdown, grievance drafts and a possible worker/official workflow. The supplied account screenshots show all three activities submitted and quality checks passed; they do not establish a high judging score. The original proof/clock concept was revised after identifying that personal capture does not establish delivery to an authorised recipient and that advance applications require the correct later-of-date reference point. The stronger Kaam Ka Haq 2.0 therefore needs an acknowledgement channel whose real availability is still unverified.

The teammate's first report recommended Hisaab Bol, a daily-wage voice ledger. The later report superseded it with Zubaan, a two-party spoken negotiation recorder, after finding more direct ledger competition. Our subsequent research found overlapping voice-agreement products and patent publications, and refined the product into Samjhauta (mutual comprehension), Badlav (amendments), Apna Hisaab (worker diary) and Milaan (reconciliation). The adversarial stage identified optional participation and safe record control as essential, not merely additions.

**Decision:** retain the core of Samjhauta; incorporate the worker-only path from Apna Hisaab, the event-accounting semantics of Hisaab Bol/Milaan and the provenance separation of Kaam Ka Haq. Borrow targeted comprehension checks from HunarCheck. Do not combine public entitlement filing, vocational assessment and informal employment into one application. Use Zubaan as the working brand, subject to later trademark and domain review.

### 1.2 Official Round 2 requirements versus strategy

The [official event site](https://hackos.scaler.com/wispr/) and the supplied `Round2.pdf` (p. 1) identify voice-first India-focused development. The account brief permits either continuing Round 1 or starting a new idea. `Submission Requirements.png` states the build constraints. The public site FAQ says evaluation criteria are supplied for each round; the [public dashboard](https://hackos.scaler.com/wispr/dashboard.html) exposes a control labelled “How builds are evaluated” but not the detailed authenticated rubric. Its generic preview states are not authoritative account evidence.

| Official requirement from supplied brief | Zubaan response |
|---|---|
| Main task done by speaking; one working prototype flow | Actual proposal, guided repair and exact-version review resulting in a saved record |
| One of five themes | Livelihoods and small businesses |
| Public GitHub repository | Original hackathon code, no real data/secrets, anonymous clean clone |
| `docker-compose.yml`, start in one command | Self-contained static frontend served by Docker; documented local URL |
| Main screen without secret keys | No required `.env` or paid account; optional features explain unavailability |
| Roughly 300+ lines of own code written during hackathon | Meaningful original dialogue, parsing, state and record code; no vendor/generated padding |
| YouTube public/unlisted, at most 3 minutes | Real voice walkthrough with one repair and counter-offer |
| PDF pitch deck, key points as readable text | Problem/solution, users/reach, dependencies and failure alternatives, launch/growth |
| Live link optional, small bonus if working | HTTPS synthetic demo only if stable; no penalty for omitting per account brief |
| Submit once; two locked team members | Final lead submission after peer verification |

Public landing-page dates still refer to 27–29 November; the supplied account screen says 30 November at 11:59 PM. Use the earlier readiness target and verify the account deadline before submission. Shortlist is scheduled for 2 December and on-campus finale for 13 December per supplied schedule. Wispr Flow is promoted for the building process; do not assume its runtime API is provided or that a particular runtime model is mandated. Recheck any authenticated requirement. Full secret-free speech is a strategic preference, not a rule requiring every feature to work without keys. Voice functionality itself must be genuine to demonstrate the theme.

Inferred preferences: clear problem, voice necessity, observable outcome, dependable execution, credible reach, differentiation and responsible design. No numerical judging rubric or continuity bonus is assumed.

### 1.3 Final comparative decision

The following reproduces the latest adversarial research ratings rather than inventing a fresh score after selecting a preferred concept. Scale 1–5, higher is better; weighted total = sum(weight × rating)/5. These are subjective planning ratings, not measured results, official weights or probabilities.

| Candidate | Voice 20% | Evidence 15% | Diff. 15% | Build 20% | Adoption 15% | Demo 10% | Safety 5% | Total /100 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **Zubaan worker-first comprehension** | 5 | 4 | 3 | 4 | 3 | 5 | 3 | **79** |
| Apna Hisaab | 4 | 4 | 2 | 5 | 4 | 4 | 3 | 77 |
| Original Zubaan | 5 | 4 | 2 | 4 | 3 | 5 | 3 | 76 |
| Milaan | 5 | 4 | 3 | 3 | 3 | 5 | 3 | 75 |
| HunarCheck | 5 | 3 | 3 | 4 | 3 | 4 | 4 | 75 |
| Mistri ClearScope | 4 | 3 | 2 | 5 | 4 | 4 | 4 | 75 |
| Kaam Casebook | 5 | 4 | 3 | 4 | 2 | 4 | 3 | 74 |
| Kaam Ka Haq 2.0 | 5 | 5 | 3 | 3 | 2 | 4 | 3 | 73 |
| Badlav | 4 | 3 | 2 | 4 | 3 | 5 | 3 | 69 |

Kaam Ka Haq has a stronger statutory hook, but its most important downstream action depends on an authorised recipient. Zubaan can demonstrate real role-level review without that integration. HunarCheck is an attractive independent alternative, but it requires instructor-reviewed assessment content and evidence that concept feedback beats existing vocational learning tools. Mistri has good near-term buildability and commercial potential, but MechFlow is a particularly direct competitor. Apna Hisaab/Hisaab Bol is a strong execution fallback, but Saakh and other worker ledgers narrow differentiation. Milaan is valuable but makes disputed financial state the first engineering challenge, rather than a small follow-on. Casebook needs a credible human casework partner. Badlav faces change-order prior art. Generic scheme finders, voice commerce, civic complaint bots and document explainers were previously screened out; no new evidence warrants reviving them.

The latest research sensitivity model gives Zubaan 75 for finale emphasis versus 73 for Apna Hisaab/Milaan; Apna Hisaab leads execution-heavy (81) and adoption-heavy (77) scenarios. The lead is not robust to small changes. One-point drop in Zubaan build rating reduces 79 to 75; adoption or differentiation drop reduces it to 76. Kaam Ka Haq could reach 83 with a credible authorised channel and improved feasibility; HunarCheck could reach 81 with reviewed content and better evidence/adoption. A serious safety concern overrides all scores. Select Zubaan now to conserve build time, with the explicit gates in §15. Reopen only for material evidence, not endless brainstorming.

## 2. Problem and evidence

### 2.1 Specific problem

A worker and small hirer arrange a short job verbally. They discuss type of work, days, rate, advance and when the balance will be paid. The conversation may mix languages, and neither party may write the terms down. Later, a number, rate unit, extra day or cash payment may be remembered differently. Existing notes can be hard to retrieve or reconcile; a worker may lack independent access to records and may fear asking for formal confirmation.

Zubaan addresses communication and documentation friction. It cannot eliminate structural exploitation, deliberate wage theft, coercion, employer insolvency, unsafe workplaces or absence of enforcement. It is not a labour-market intermediary, payroll compliance tool or legal adjudicator. Do not equate all informal work with nonpayment or low literacy.

### 2.2 Supporting evidence and limits

| Evidence | What supports our problem | What it does not prove |
|---|---|---|
| [PIB: Five years of e-Shram, 25 Aug 2026](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159705&lang=1&reg=6) | 31.89 crore registered unorganised workers as of 18 Aug 2026; broad relevance across agriculture, domestic work and construction; 54.28% women in registration data | Not active users, a count of wage disputes or Zubaan's TAM |
| [PLFS annual 2025 release](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2246009&lang=1&reg=1) | Prior research reports average casual earnings outside public works of ₹455/day male, ₹315/day female; demonstrates sensitivity to relatively small amounts | Not a statutory wage floor, a proposed rate, or wage gap adjusted for job/hours |
| [Impediments to contract enforcement in day labour markets](https://www.cambridge.org/core/journals/journal-of-institutional-economics/article/abs/impediments-to-contract-enforcement-in-day-labour-markets-a-perspective-from-india/EE11CAC22D019D96A72650CEE454E762) | Historical study across seven Navi Mumbai labour markets examines wage reneging and enforcement barriers | Local historical evidence, not a current national prevalence estimate |
| [Transparent constructions, 2022](https://www.tandfonline.com/doi/full/10.1080/17530350.2022.2087717) | Ethnographic evidence of verbal wage negotiation and advances in construction | Does not establish need for an application or willingness to use it |
| [J-PAL: Soft Skills, Mediation and Labor Market Efficiency](https://www.povertyactionlab.org/initiative-project/soft-skills-mediation-and-labor-market-efficiency-informal-labor-markets?lang=en) | Ongoing project examines wage fraud, communication, work/payment documentation and mediation among informal workers | Not completed causal evidence that digital confirmation prevents wage theft |
| [Aajeevika field research](https://pmc.ncbi.nlm.nih.gov/articles/PMC7680072/) and [programmes](https://aajeevika.org/what-we-do-program/) | Migrant employment arrangements, layered contractors and actual human support models | No partnership or product endorsement |
| [MoSPI telecom survey 2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2132330&lang=2&reg=48) | Household smartphone access context | Household access is not private device ownership or safe digital access |

Use dated figures and their denominators. The official registry is ecosystem context, not our market. Neither the incidence of accidental misunderstanding nor local demand for mutual voice review has been measured by the team. The proposed pilot must establish these instead of assuming they follow from national labour statistics.

### 2.3 Root-cause and intervention map

| Cause of disagreement | Zubaan action | Residual problem |
|---|---|---|
| ₹700 per day heard as ₹700 total | Explicit rate unit, planned total, teach-back | Both may still misunderstand or intentionally misstate |
| Friday vs Saturday payment date | Date resolution, read-back and targeted correction | No guarantee of on-time payment |
| Extra work asked informally | Proposed amendment, retained original version | Worker may be unable to negotiate |
| Forgotten cash advance | Separate acknowledged payment event | No independent cash verification |
| Deliberate withholding or unlawful terms | Preserve account; provide optional human support path later | No enforcement power; recording can create risk |
| Worker lacks safe device | No-save/decline path, optional portable copy only if safe | Real secure shared-device access requires later design and field validation |

## 3. Users, personas and jobs to be done

**Beachhead:** adults arranging short, daily-rate painting, construction or similar casual jobs with a small contractor or direct hirer. One worker, one hirer, one short job, INR, whole-day units. This bounds the voice vocabulary and financial model. No actual recruitment or job marketplace.

The following are fictional personas for design and testing, not interviewed individuals.

| Persona | Context and goals | Barriers | Product outcome |
|---|---|---|---|
| Raju, migrant painter | Works short jobs; wants to remember days, rates and cash advances | Prefers spoken Hindi, may understand limited written English, uncertain safe phone access | Understand terms, keep optional personal record, ask about recorded balance |
| Meena, casual construction worker | Works with rotating hirers; wants her own record and control over sharing | Shared family handset; cannot assume employer participation; possible retaliation | Can stop review or save nothing; no automatic sharing; private path only when safe |
| Suresh, small painting contractor | Coordinates jobs; wants fewer accidental misunderstandings and easier cash reconciliation | Busy, limited time, mixed-language crew | Reads back agreed scope and rate; sees separately acknowledged payments |
| Nila, worker-support facilitator | Helps adults understand records and seek support with permission | Cannot assume records are authoritative; needs provenance and consent | Future human-readable chronology with source labels; not automated adjudication |
| Judge / synthetic tester | Wants to try the core interaction quickly | Unknown browser/mic, no keys, time limited | Explicit synthetic mode, working screen, real voice path on supported environment, fallback |

Jobs to be done: “Tell me what I was offered”; “make sure we mean the same thing”; “change just this date”; “keep my version if the other person does not participate”; “how much have I recorded as earned and received?”; “show that this payment is disputed, not decided.”

Not in initial segment: domestic recurring monthly wages, agricultural seasonal/piece-rate work, group contractors, formal salaried payroll, overtime and statutory deductions. These require distinct domain models, safeguards and validation. Support for a worker who cannot speak or hear remains important: voice-first is an available primary path, not a prerequisite to receiving help.

## 4. Product definition and value

### 4.1 What exactly is Zubaan?

A mobile-first web application that runs a guided spoken interaction around a small set of meaningful work terms. Each utterance can become a proposed change to a structured record. The application checks uncertainty, asks the minimum useful question, reads back material terms, detects possible comprehension mismatches, and permits refusal or counter-offers. It never independently negotiates for a person. A saved record identifies whether it is a personal account or a version both self-declared roles accepted. Later, reported work completion and payments can be associated with the accepted terms, leaving disagreements visible rather than automatically settled.

Three functional layers form one coherent product:

| Layer | Responsibility | Scope |
|---|---|---|
| Samjhauta: understanding | Proposal extraction, clarification, read-back, targeted teach-back, counter-offer and version confirmation | Round 2 core |
| Apna Hisaab: personal memory | Explicit unilateral record; no required counterpart; portable copy if safe | Minimal Round 2 branch; production privacy later |
| Milaan: reconciliation | Work/payment events, partial payments, separate disputes and settlement | Small optional Round 2 extension; full finale module |

Badlav's revision semantics already apply before acceptance; post-start scope amendments with effective dates belong to the finale. Kaam Ka Haq contributes provenance, not government APIs or legal clocks. HunarCheck contributes comprehension checks, not learner scoring. Arzi-Navis contributes structured export, not automated petitions. Hisaab Bol contributes deterministic ledger calculations, not generic khata screens.

### 4.2 Before and after

| Moment | Before | With Zubaan (proposed) |
|---|---|---|
| Hiring conversation | Terms remain scattered across oral conversation | Bounded terms extracted and read back in supported language |
| Worker hears wrong unit | “Yes” may mask misunderstanding | Targeted question identifies inconsistent response; repeat or correct |
| Payment date renegotiated | Old and new promises coexist in memory | New version shows changed date; both review current terms |
| Contractor declines | No agreed record | Worker can optionally retain own account; clearly not mutual |
| Payment made in cash | Amount remembered separately | Reported event with its own acknowledgement status |
| Disagreement | One side's ledger may overwrite the other | Separate claims, recorded balance excludes disputed payment |

No improvement in real-life wage recovery, dispute frequency or earnings is claimed until evaluated. The immediate measurable hypothesis is improved understanding of material terms with acceptable conversational burden.

### 4.3 Voice is fundamental

The target interaction already takes place verbally. Asking someone to first learn a form, type an employer name, interpret a rate unit and navigate a written approval interface may destroy its accessibility. Voice is therefore the primary interface for the proposal, clarification, read-back, counter-offer and explicit confirmation, and later for work/payment reporting and status queries. The value is not automatic transcription. It is transforming ambiguous natural speech into meaningful, reviewable actions without forcing a written workflow.

An ordinary voice note remains an excellent low-friction baseline. Zubaan must show lower material misunderstanding or better record completeness, not assert superiority merely because it adds AI. A text or assisted path is an accessibility and reliability fallback, visibly distinct from actual microphone input.

## 5. Complete product experience

### 5.1 Canonical fictional scenario

Use a fixed demo clock and fictional parties for consistent dates. Example job: 7–9 December 2026, three whole workdays of painting at ₹700/day, proposed advance ₹500, proposed payment deadline Sunday 13 December. Saturday is 12 December. All examples are synthetic and do not make an actual job offer.

1. **Start and consent.** Raju selects Hindi, opens the worker path and hears a short notice explaining the demo, browser speech processing, no default audio retention and voluntary sharing. No microphone before an affirmative action. He can decline or use text; an unsupported browser displays a clear message.
2. **Worker's account.** Raju says: “Suresh ji ke saath teen din painting, saat sau roz, paanch sau advance, Sunday tak payment.” The system does not infer whether advance was actually received. It asks “Was the ₹500 already received or only proposed?” Raju says it is proposed. It asks the exact start/date if missing.
3. **Structured proposal.** Extract aliases, work, number of days, start date, rate amount, per-day unit, proposed advance and payment date. Date ambiguity triggers clarification. Compute planned total ₹2,100. The draft is not an agreement and advance is not a payment event.
4. **Read-back and repair.** Read terms in Hindi, including “₹700 for each full day; three days would total ₹2,100; ₹500 advance is proposed, not received.” Show large text and replay. If Raju says “nahi, seven hundred per day” when the transcript used ₹900, identify the rate field, present the corrected term and read it back. No silent mutation.
5. **Personal record or shared review.** Raju can save a personal account, continue to review with Suresh, or discard. No need to contact a hirer, and no automatic notification. On a shared/unsafe phone, advise that this demo does not guarantee private storage; offer no-save/exit. Personal account has no counterpart assent.
6. **Separate role handover.** If both voluntarily opt in, show a clear handover prompt. Suresh reviews the same proposal in English or supported Hindi, confirms he is choosing the hirer role (not verified identity), and can correct or decline. Repeat consent notice separately as needed. No background “yes” accepted as a role transition.
7. **Comprehension check.** Ask a selected material question, e.g. “How much for one full day?” If a participant answers ₹700 total for three days, treat as possible misunderstanding, not misconduct. Explain and ask once more. Distinguish ASR uncertainty from a wrong answer; unresolved mismatch blocks mutual label but not refusal/personal record. This is a limited check, not proof of understanding or grading of the worker.
8. **Counter-offer.** Raju says “Ravivaar nahi, Saturday tak payment chahiye.” Candidate patch: deadline 13→12 December. Read the absolute date, confirm the requested edit and create revision 2. Every other field remains identical. If a participant says “haan, agar Saturday tak paise mile” treat as conditional acceptance/counter-offer, not assent.
9. **Version-bound review.** Present revision 2 to both roles, replay material terms and request explicit separate confirmations. Each confirmation binds to the same revision identifier/digest and review turn. Prior confirmations on revision 1 do not count. A refusal leaves it unconfirmed. Once both roles accept the current revision, display “Both roles confirmed this version (self-declared; identity not verified).” This is not a signature or legal conclusion.
10. **Portable record.** Show a readable version summary, changed field, time and record ID, confirmation scope and caveats. Save locally, reload and reproduce the record. User explicitly previews export; provide JSON and print-friendly text record (browser print to PDF). Local time is device-reported, not a trusted timestamp. An integrity digest helps compare a previously retained copy; it is not proof of the underlying claims.
11. **Work performed (lifecycle extension).** Raju later reports three completed days. A work event is separate from the original planned quantity. For mutual projection Suresh acknowledges the same event; if he declines, keep it a personal claim or dispute. A change in planned days after work begins must be a separately reviewed amendment effective prospectively; no rewriting already recorded work.
12. **Partial payments.** Record actual ₹500 advance receipt and later ₹1,000 cash receipt as distinct events. Each is separately acknowledged by both roles for the shared balance. The system does not make or verify transfers. Planned ₹500 advance is never automatically posted as actual received money.
13. **Dispute.** Suresh claims another ₹600 paid; Raju says not received. Preserve both accounts linked to the same proposed event. Mark disputed, do not subtract ₹600 from the acknowledged balance and do not automatically file a complaint. Explain the difference aloud.
14. **Resolution and settlement.** In the full product both may later acknowledge a payment or withdraw/correct a claim through an append-only event. If the recorded earned amount and acknowledged payments reconcile to zero, no relevant disputes or unconfirmed work remain, and both explicitly acknowledge closure, mark record “settled in app.” This is not proof that all legal obligations have been discharged. A personal-only record can be marked closed by its owner without any mutual label.

Steps 1–10 are the Round 2 committed core. Steps 11–13 are fully specified but only a narrowly bounded optional implementation if the core passes; otherwise shown as clearly labelled synthetic read-only illustrations/roadmap, not claimed functionality. Step 14 is finale functionality. See §10 for exact boundaries.

### 5.2 User-flow diagram

```mermaid
flowchart TD
    A[Open Zubaan and choose language] --> B{Consent to speech processing?}
    B -->|No| C[Text or assisted path / exit]
    B -->|Yes| D[Speak personal work proposal]
    C -->|Continue| E[Extract or enter bounded terms]
    D --> E
    E --> F{Required terms clear?}
    F -->|No| G[Targeted clarification]
    G --> E
    F -->|Yes| H[Spoken read-back and correction]
    H --> I{Choose next action}
    I -->|Discard| J[Exit without retaining]
    I -->|Personal only| K[Save labelled personal record if safe]
    I -->|Both opt in| L[Separate role review]
    L --> M[Check selected material terms]
    M --> N{Review outcome}
    N -->|Mismatch| O[Explain and repair]
    O --> M
    N -->|Counter-offer| P[Proposed field patch]
    P --> Q[New revision; reset approvals]
    Q --> L
    N -->|Decline or unresolved| K
    N -->|Clear| R[Explicit role confirmations on same revision]
    R --> S[Save mutually role-confirmed record]
    K --> T[Preview optional export]
    S --> T
    T --> U[Later work and payment events]
    U --> V{Event acknowledged?}
    V -->|Yes| W[Deterministic shared projection]
    V -->|Disputed or personal| X[Separate claim; no automatic deduction]
    W --> Y[Settlement review]
    X --> Y
    classDef core fill:#E9F2F5,stroke:#316379,color:#17313F;
    classDef branch fill:#FDF1DF,stroke:#A76B2A,color:#51360F;
    classDef future fill:#F1F3F5,stroke:#7A838B,color:#28333A;
    class A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T core;
    class X branch;
    class U,V,W,Y future;
```

**Figure 1.** Full product user journey. Grey lower section represents lifecycle expansion, not committed full Round 2 functionality. A decline never becomes a mutual confirmation.

### 5.3 Conversation sequence (core)

```mermaid
sequenceDiagram
    actor W as Worker role
    participant UI as Voice interface
    participant ASR as Speech adapter
    participant N as NLP and dialogue
    participant R as Version and review engine
    participant DB as Local records
    actor H as Hirer role
    W->>UI: Opt in and speak terms
    UI->>ASR: Start bounded listening turn
    ASR-->>N: Final transcript plus available confidence
    N-->>UI: Candidate fields and missing / ambiguous slots
    UI-->>W: Speak question and read-back
    W->>UI: Clarification and explicit confirmation
    UI->>R: Confirm personal draft
    R->>DB: Save draft only if requested
    alt Counterpart declines or sharing unsafe
        UI-->>W: Personal record or discard
    else Both choose review
        UI-->>H: Role handover and read-back of v1
        H->>UI: Answer material-term question
        UI->>N: Interpret bounded answer
        alt Possible mismatch
            N-->>UI: Repair prompt, do not approve
            UI-->>H: Explain and request clarification
        end
        W->>UI: Request Saturday instead of Sunday
        UI->>N: Interpret deadline patch
        N->>R: Confirmed patch against current v1
        R->>DB: Save v2 and invalidate v1 approvals
        UI-->>W: Read back v2 and request explicit decision
        W->>R: Accept v2 in worker review turn
        UI-->>H: Read back v2 and request explicit decision
        H->>R: Accept v2 in hirer review turn
        R->>DB: Persist exact v2 and role decisions atomically
        R-->>UI: Both roles confirmed v2
        UI-->>W: Preview record; optional export
    end
```

**Figure 2.** Role turns are independent UI decisions, not identity-authenticated people. Browser speech processing may leave the device. The engine, rather than ASR, owns transitions.

### 5.4 User interface concept

| Screen | Main interaction | Visible safety/accessibility cues |
|---|---|---|
| Welcome | Language, start speaking, demo samples | Synthetic-only notice, ASR capability status, no microphone until requested |
| Voice session | Large push-to-talk, replay, short prompts | Listening/processing/speaking state, transcript, stop and repair |
| Terms review | Speak corrections; critical fields read aloud | Units, dates, explicit proposed vs received advance, unknown slots |
| Review handover | Choose role and separately accept/decline | Self-declared role notice; no disguised approval; always exit |
| Revision comparison | Hear changed terms and full current summary | Current version, reset prior decisions, pending/accepted per role |
| My records | Spoken status or select saved demo record | Personal vs both-role confirmation labels; export/delete |
| Payment illustration or optional events | Speak recorded work and payment | Expected/earned/acknowledged/disputed shown separately |
| Help/settings | Mic permissions, fallback, delete demo data | Provider disclosure, no real-data security assurance |

Prioritise mobile layout, large touch targets, high contrast, captions, short language strings, keyboard/focus support, and simple navigation. Never hide failure state behind animated waveform. No invented microphone input in demo mode.

## 6. Voice-native intelligence

### 6.1 Intelligence pipeline and boundaries

| Stage | Responsibility | AI / deterministic boundary |
|---|---|---|
| Audio capture | Explicit short listening turns, consent, mic status | Browser/provider ASR is probabilistic |
| Transcript normalization | Unicode normalization, Devanagari/ASCII digits, aliases, punctuation, mixed script | Deterministic; retain original transcript only with appropriate notice and save choice |
| Slot and intent extraction | Candidate work terms, corrections, confirmation, question, decline, event | Bounded rule-based NLP in Round 2; optional learned extraction later |
| Semantic validation | Check missing values, rate basis, absolute dates, conflicting amounts and units | Deterministic guards; never fill an unknown material term by guess |
| Dialogue policy | Ask a targeted question, read back, repair, select next role | Explicit finite state machine, no autonomous bargaining |
| Comprehension comparison | Compare a spoken answer with selected canonical material terms | Candidate answer recognition is uncertain; deterministic value/unit comparison |
| Confirmation | Only an explicit response to current role review can bind current revision | Deterministic state and version guard |
| Ledger and export | Project recorded events and labelled amounts, digest snapshot | Deterministic arithmetic, no LLM computation or legal determination |

ASR is the principal model-based AI contribution in Round 2. The constrained semantic parser and dialogue engine are NLP/product engineering, not a trained model or general language intelligence. An LLM may suggest a typed patch later, never own the record or approve a financial action. Novelty does not depend on model size or number of agents.

### 6.2 Language scope

- **Round 2 target:** Hindi (hi-IN), English (en-IN), and bounded Hindi–English code-mixed phrasing; show which combinations actually pass live speech tests. Select recognition locale per role or turn, not an automatic claim of accurate language detection. Store canonical semantic values independent of language, and render them with reviewed Hindi/English templates.
- Handle Devanagari digits, Arabic digits and common Hindi/English number words including `saat sau`, `seven hundred`, `डेढ़ सौ`, `dhai hazaar` and supported aliases. Ambiguous fractions/colloquial values are asked again rather than extrapolated. Normalization should be tested against actual ASR outputs, which may return digits instead of spoken words.
- Dates: use an explicit reference date and Asia/Kolkata calendar; ask for absolute dates when “kal”, “parso”, “next Monday” or a weekday is ambiguous. Read day and calendar date aloud. Do not infer a payment date from job duration. A demo clock is visibly labelled and cannot masquerade as real local time.
- Rate units: “roz”, “per day”, “total”, “per piece”, “per hour” are semantically distinct. Only whole-day INR arrangements are supported in MVP. Detect unsupported units and offer a safe explanation rather than normalizing into per-day silently.
- Output: reviewed fixed prompts and generated numeric/date read-back through device TTS. Detect missing voices, present large text and replay where possible. Do not claim that a cached prompt can speak arbitrary amounts if no suitable TTS exists. Test spoken numbers and unit pronunciation with speakers.
- Later: Tamil–Hindi cross-language handover is a promising migrant-workflow direction, subject to native-speaker verification, speech model tests and terminology review. Do not advertise Tamil, Bengali or 22-language coverage based solely on ASR provider support.

### 6.3 Semantic action vocabulary

| Utterance / context | Candidate action | Correct behavior |
|---|---|---|
| “Teen din, seven hundred roz” | Set duration=3, rate=700/day | Ask missing date; read both values and unit |
| “Nahi, saat sau, nau sau nahi” | Correct current rate field | Resolve negation; display prior/new amount; review |
| “Sunday nahi Saturday” during proposal | Counter-offer deadline | Ask absolute date if needed; change only deadline in new revision |
| “Haan, agar Saturday tak de do” | Conditional acceptance | No approval; proposed condition requires review |
| “Haan” while app is speaking / not in review | Out-of-context assent | No transition |
| “500 advance milega” | Proposed advance | No payment posted |
| “500 advance mil gaya” in payment reporting | Report actual payment received | Create personal event candidate; confirmation needed |
| “600 diye the” from hirer | Payment claim | Mark reported, not received or shared acknowledged |
| “Nahi mila” from worker reviewing event | Dispute | Preserve claim and counterclaim |
| “Kitna baaki hai?” | Status query | Read labelled personal/shared/disputed values, not a legal amount due |
| “Madad”, “dobara”, “band karo” | Help, repeat, stop | No approval; stop listening and allow safe exit |

The extractor emits a candidate action, not a command that can directly modify a record. Keep source span or explicit input provenance where feasible. Avoid unconditional fuzzy matching of employers; aliases may identify different people. Unknown or ambiguous fields remain unknown. Low confidence, no transcript, network failure or missing mic leads to one retry then guided short answers/text/exit. Missing confidence scores are not evidence of high confidence.

### 6.4 Comprehension protocol

Teach-back is an established communication technique, here adapted as a hypothesis from [AHRQ guidance](https://www.ahrq.gov/patient-safety/reports/engage/interventions/teachback.html), not a validated labour intervention. Ask at least one material question after read-back in the core demo: per-day rate versus total, proposed versus received advance, payment date. The response is interpreted against the current revision; a mismatch triggers explanatory repair, not an intelligence rating. Do not make an employment decision from the answer. Avoid leading participants toward accepting the other side's proposed terms. Offer repeat, decline and personal path. An unresolved mismatch cannot yield a “comprehension checked” label or silently count as assent. Successful targeted checks establish only that the chosen answer matched the current terms in this session. The separate explicit role confirmation remains necessary.

### 6.5 Conversation safeguards

Push-to-talk and half-duplex operation: stop listening before TTS; resume only after speaking ends and a deliberate turn begins. Distinguish interim from final transcript; stale ASR callbacks cannot advance new turns. A turn carries an ID and expected intent/role/version. Repeated events are idempotent. Background speech, interruption, speaker handoff, silence and contradictory answers never silently commit terms. On repeat, replay current prompt and preserve state. On exit, stop microphone and TTS; discard or save only as explicitly chosen. ASR availability cannot be inferred from a Docker health check.

## 7. Agreement, work and financial semantics

### 7.1 Conceptual record model

This is a product-level model, not an approved LLD or API contract. IDs, canonical serialization, atomic persistence and schema validation must be specified in subsequent engineering documentation after approval.

| Entity | Meaning and key attributes |
|---|---|
| Session | Random local identifier, active role, language, consent scope, expected turn, demo clock marker |
| Work record | Random ID, worker/hirer aliases (not verified identities), owner path, lifecycle status |
| Revision | Record ID, revision number, parent ID/digest, work scope, start date, planned whole days, rate in integer paise, rate unit, proposed advance, payment due date, currency INR, device-created time |
| Clarification / correction | Input source type, candidate changed fields, role, previous/new values, resolved/ambiguous status |
| Role review | Revision ID and digest, role, material question outcome (match/mismatch/skipped/unknown), explicit accept/decline, turn ID, device time |
| Work event | Date or bounded day count, applicable accepted revision, reported role, quantity, acknowledgement/dispute status |
| Payment event | Unique event ID, amount paise, direction hirer→worker, kind advance/payment, date, reported-by, separate acknowledgements, linked dispute or correction |
| Claim/dispute | Related event, participant's account, contested fields, status, no system verdict |
| Closure | Reference to exact ledger state/version, per-role decisions, unresolved event check |
| Export snapshot | Canonical records, provenance labels, schema version, digest, device-time caveat and explicit export consent |

For a personal-only record, work and payment entries are owner-reported; there is no mutually acknowledged balance. Aliases are synthetic during Round 2. Do not require phone, Aadhaar, biometrics, bank account, location or government IDs. Keep raw audio off by default; the MVP does not retain audio recordings. Text and event data can itself be sensitive; minimize and avoid real deployment.

### 7.2 State machine — agreement lifecycle

```mermaid
stateDiagram-v2
    [*] --> Draft
    Draft --> Clarifying: missing or ambiguous terms
    Clarifying --> Draft: answer received
    Draft --> PersonalConfirmed: worker read-back accepted
    Draft --> Discarded: decline save
    PersonalConfirmed --> PersonalSaved: save personal only
    PersonalConfirmed --> Reviewing: both opt in
    Reviewing --> Repairing: possible mismatch
    Repairing --> Reviewing: clarified
    Reviewing --> RevisionProposed: correction or counter-offer
    RevisionProposed --> Reviewing: confirmed patch creates new revision
    Reviewing --> OneRoleAccepted: explicit valid decision
    OneRoleAccepted --> RevisionProposed: new change
    OneRoleAccepted --> Reviewing: repeat review or invalidated decision
    OneRoleAccepted --> BothRolesConfirmed: other role accepts same revision
    Reviewing --> PersonalSaved: decline shared review and choose save
    OneRoleAccepted --> PersonalSaved: decline shared review and choose save
    Reviewing --> Discarded: exit without saving
    BothRolesConfirmed --> ActiveWork: work begins
    ActiveWork --> Reconciliation: work or payment reported
    Reconciliation --> Disputed: conflicting event
    Disputed --> Reconciliation: new acknowledged correction
    Reconciliation --> ClosureReview: balanced and no unresolved events
    ClosureReview --> SettledInApp: both explicitly confirm closure
    ClosureReview --> Reconciliation: new event or refusal
    PersonalSaved --> [*]
    Discarded --> [*]
    SettledInApp --> [*]
```

**Figure 3.** Conceptual state machine. Round 2 committed states end at `BothRolesConfirmed`, `PersonalSaved` or `Discarded`. Later states are product lifecycle specification; bounded optional work/payment prototype may implement a subset. If a user resumes a personal draft for voluntary review, it starts a new review on a known revision; no inferred acceptance. A later amendment after mutual confirmation creates a distinct proposed version, keeps the last accepted revision authoritative for recorded work until both accept the prospective amendment, and never retroactively rewrites earnings. Full post-start amendments are finale scope.

### 7.3 Version integrity and independent decisions

1. Each material field change produces a new immutable revision. A corrected read-back is not a modification of an already accepted snapshot. Keep earlier revisions and their original decisions as history.
2. Any edit to the reviewed proposal invalidates current pending approvals; both roles must hear/review and accept the new exact version. An accepted historical revision remains historical, not secretly rewritten.
3. Bind a confirmation to record ID, revision ID, digest, expected role and review turn. A stale event, duplicate callback, wrong role, unresolved material ambiguity or conditional answer must not advance mutual status.
4. Persist the revision and decision in one local transaction; reject stale expected revision on concurrent writes. If a conflict is detected, reload current revision and review again. Avoid cross-tab last-write-wins.
5. Canonical digest is SHA-256 of a documented stable representation of the revision (and export snapshot separately). Use Web Crypto; never hash mutable display strings without canonicalization. Verification compares to a retained digest or known copy. Rewriting both record and digest can defeat a self-contained integrity check. No externally trusted timestamp, signing key, verified identity or immutability guarantee in MVP.
6. Round 2 separate participant confirmation is **independent at role-turn level only** (two people may voluntarily hand over one device in a roleplay). No account verification, device-bound identity, voice recognition, liveness detection, remote signatures or verified independent consent. Future separate-device participation must use appropriate access control and still cannot certify voluntariness.

### 7.4 Deterministic work and payment reconciliation

Use integer paise (₹700 = 70,000 paise) within safe validated bounds; no floating-point currency accumulation. Use explicit rate units and whole-day quantity in MVP. Separate planned totals from earned amounts. Work and payments have distinct event IDs. A payment is not work completion. A proposed advance is not actual receipt.

For a supported daily-rate record without amendments:

- `planned_total = agreed_daily_rate × planned_days`
- `recorded_earned = sum(acknowledged completed whole days × applicable accepted daily rate)`
- `acknowledged_received = sum(unique acknowledged actual payment events, including received advances)`
- `recorded_net = recorded_earned − acknowledged_received`

If recorded_net is positive, label recorded outstanding balance. If negative, label recorded excess/advance over currently recorded earnings; do not infer repayment obligation. If work or events are disputed, label projection incomplete. Maintain separate personal/claimed projections without combining them with shared acknowledged amounts. No automatic deductions, interest, statutory wage floor or overtime calculation. Out-of-scope employment arrangements require human review.

| Event | Planned | Shared recorded earned | Acknowledged received | Shared recorded net |
|---|---:|---:|---:|---:|
| Both roles confirm 3 × ₹700, ₹500 proposed advance | ₹2,100 | ₹0 | ₹0 | ₹0; no earned work recorded |
| Actual ₹500 advance acknowledged | ₹2,100 | ₹0 | ₹500 | −₹500; advance exceeds recorded earnings |
| Three completed days acknowledged | ₹2,100 | ₹2,100 | ₹500 | ₹1,600 |
| Actual ₹1,000 payment acknowledged | ₹2,100 | ₹2,100 | ₹1,500 | ₹600 |
| Hirer reports ₹600; worker disputes | ₹2,100 | ₹2,100 | ₹1,500 | ₹600; additional ₹600 disputed |
| Both later acknowledge the same ₹600 event | ₹2,100 | ₹2,100 | ₹2,100 | ₹0; closure review needed |

Never treat a duplicate event as another transfer. A correction is an explicit linked reversal/superseding event with its own acknowledgement, not silent mutation. When same amount/date appears twice, ask whether distinct payments rather than dropping by amount alone. Do not add a reported event and its later acknowledgement as two monetary events. A worker-only reported ₹1,000 can be displayed as their personal account but must not change the shared projection.

### 7.5 Payment and dispute sequence (lifecycle extension)

```mermaid
sequenceDiagram
    actor W as Worker role
    participant E as Event review engine
    participant L as Ledger projection
    actor H as Hirer role
    W->>E: Report completed days / actual payment
    E-->>W: Read back amount, type and date
    W->>E: Confirm personal report
    E-->>H: Optional separate event review
    alt Same event acknowledged by both
        H->>E: Acknowledge exact event
        E->>L: Include once in shared projection
        L-->>W: Speak recorded earned / received / balance
    else Contradiction or refusal
        H->>E: Different account or decline
        E->>E: Preserve separate claim / dispute
        E-->>W: Explain unresolved event; no deduction
    end
    Note over E,L: Closure requires zero reconciled balance, no unresolved events and explicit role decisions
```

**Figure 4.** Full payment semantics. No payment gateway, cash verification, collection service or enforcement. Closure is a record state, not a legal settlement determination.

## 8. Product architecture and data flow

### 8.1 Selected architecture

Choose a **local-first, modular single-page application** for the Round 2 prototype. It uses a browser speech adapter and an independently testable TypeScript domain engine, served from one container. This is a deliberate simplification from the earlier FastAPI/SQLite option: the two-role demonstration needs neither a networked multi-user database nor a mandatory inference service. It reduces boot time, setup risk and secret handling. Local records are sufficient for a synthetic demonstration, not proof of secure private storage or durability for real workers. Do not call it production-grade or guaranteed offline.

```mermaid
flowchart TB
    subgraph PEOPLE[Participants - voluntary review]
      W[Worker role]
      H[Hirer role]
    end
    subgraph CLIENT[Mobile-first browser application]
      UI[Accessible voice UI / language and consent controls]
      CAP[Speech adapter and turn controller]
      NLP[Transcript normalization / semantic candidate extraction]
      DLG[Dialogue and comprehension repair]
      GATE[Explicit human confirmation boundary]
      REV[Versioned work record and role review engine]
      PAY[Deterministic work/payment projection - optional R2]
      EXP[Record preview / JSON and print export]
      DB[(IndexedDB - synthetic local records)]
      UI --> CAP --> NLP --> DLG --> UI
      DLG --> GATE --> REV
      REV --> DB
      REV --> PAY
      PAY --> DB
      DB --> EXP --> UI
    end
    subgraph EXT[External or device dependencies]
      ASR[Browser speech recognition provider]
      TTS[Device or browser speech synthesis]
    end
    W <--> UI
    H <--> UI
    CAP -. consented audio / transcript .-> ASR
    ASR -. recognized transcript .-> CAP
    UI -. output text .-> TTS
    TTS -. spoken output .-> UI
    HOST[Docker Compose / Nginx static host] --> UI
    classDef core fill:#E9F2F5,stroke:#316379,color:#17313F;
    classDef ext fill:#FDF1DF,stroke:#A76B2A,color:#51360F;
    class UI,CAP,NLP,DLG,GATE,REV,DB,EXP,HOST core;
    class ASR,TTS ext;
```

**Figure 5.** Round 2 product architecture. Browser recognition may send audio to a provider; local storage does not imply local inference. Payment projection is gated P1. The dashed arrows are service/device boundaries. No remote database, worker account service, government API or actual payment processing is needed for the core.

### 8.2 Data-flow and trust boundaries

```mermaid
flowchart LR
    MIC[Live mic or labelled text/sample] --> NOTICE[Consent and source label]
    NOTICE --> TRANS[Untrusted transcript]
    TRANS --> CAND[Candidate typed fields and source]
    CAND --> CHECK[Validation and ambiguity checks]
    CHECK -->|Missing or conflicting| REPAIR[Clarification prompt]
    REPAIR --> MIC
    CHECK -->|Valid candidate| READ[Read-back and user review]
    READ -->|Reject / amend| CAND
    READ -->|Explicit action| EVENT[Validated role/revision event]
    EVENT --> STORE[(Local revision and event store)]
    STORE --> PROJ[Deterministic projections and canonical digest]
    PROJ --> PREVIEW[Labelled record / export preview]
    PREVIEW -->|Explicit consent only| COPY[User-held copy]
    PREVIEW -->|No share| STORE
    classDef input fill:#FDF1DF,stroke:#A76B2A,color:#51360F;
    classDef core fill:#E9F2F5,stroke:#316379,color:#17313F;
    class MIC,TRANS,CAND input;
    class CHECK,READ,EVENT,STORE,PROJ,PREVIEW core;
```

**Figure 6.** No transcript, ASR output or optional AI suggestion writes a committed financial record directly. Untrusted text stays separate from instructions and is rendered as text, not executable HTML. Export is intentional, not a background transfer. The app does not upload records to our own server in the selected Round 2 architecture.

### 8.3 Future architecture (not in Round 2)

A real multi-user product may require authenticated sessions, scoped record-sharing invitations, explicit role/record permissions, version-aware API transactions, an encrypted database and backups, worker-controlled access and deletion, auditable data-processing relationships, support escalation and local/offline synchronization. Use a small modular backend (e.g. FastAPI + PostgreSQL) if independent-device access is validated, not merely to add stack complexity. Authentication still does not prove free consent. Local models may be offered through a separately benchmarked inference adapter. No such backend, integration or security service is claimed or required for the current prototype.

## 9. Selected technology stack and dependencies

This is the product-level stack decision, subject to the speech feasibility spike; no package installation, implementation or dependency pinning has occurred. Exact versions, licences, file layout and commands will be locked in technical specifications only after approval.

| Component | Round 2 choice | Reason / alternatives |
|---|---|---|
| Frontend | React + TypeScript + Vite | Rapid accessible UI, type-safe domain engine; no SSR requirement |
| Styling | CSS/Tailwind CSS, restrained design system | Mobile usability rather than elaborate dashboards; optional headless components |
| State | Pure TypeScript reducer / explicit finite-state machine | Predictable transitions, replay, unit tests; no LLM-driven routing |
| ASR | Web Speech API (`SpeechRecognition` where supported) behind adapter | Quick keyless startup, Hindi/English candidate; browser/network dependency; gate on live tests |
| ASR fallback | Short guided turns, text/sample inputs clearly labelled; optional whisper.cpp local adapter if independently tested | Text/sample is not live speech; no heavy model required for shell |
| TTS | Browser `speechSynthesis`, reviewed prompt templates | Device-dependent voices; large-text fallback and replay; test numeric/date speech |
| Semantic NLP | Bounded lexicons, normalization, typed slots, context-sensitive action extraction | Deterministic validation and predictable repair; no mandatory LLM |
| Data store | IndexedDB transactions; schema version and synthetic seeded demo | Local persistence; avoid localStorage for full records; no production private-data claim |
| Integrity | Web Crypto SHA-256, canonical serialized revisions and exports | Compare known copy; not trusted timestamp or signature |
| Export | JSON and print-friendly HTML (browser print to PDF); share copy on user request | No mandatory PDF API or WhatsApp Business integration |
| Testing | Vitest (parser/state/financial logic), Playwright (UI and synthetic mode), manual actual mic/TTS tests | Separate simulated integration coverage from real speech measurements |
| Packaging | Docker multi-stage build with pinned base images; Nginx static host; Docker Compose | One command to serve on localhost, no required secrets or external runtime database |
| CI | GitHub Actions for lint/typecheck/test/build/smoke check | Public repo reproducibility and original-source evidence |
| Deployment | Localhost primary; optional HTTPS static host | HTTPS mic and privacy check before public demo; synthetic only |

### 9.1 Voice technology trade-offs and contingency

| Service / candidate | Role | External cost or constraint | Fallback / decision |
|---|---|---|---|
| [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition) | Default live ASR candidate | Browser compatibility, remote service/network, no guaranteed SLA or offline operation | Preflight supported Chrome desktop/Android; short turns, optional tested local adapter; text/sample mode if absent |
| [speechSynthesis.getVoices](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis/getVoices) | Default read-back candidate | Voice availability varies, possible provider network | Test installed Hindi/English; reviewed text prompts; if no spoken output on supported setup, resolve before claiming full voice experience |
| [whisper.cpp](https://github.com/ggml-org/whisper.cpp) | Optional local ASR spike | Multilingual weights, licence, download, CPU/RAM and latency | Add only if tested on judge-like CPU and shell remains independent; never require model download to open main screen |
| [Sarvam STT](https://docs.sarvam.ai/api/api-guides-tutorials/speech-to-text/overview) | Possible future code-mix adapter | Credentials, cost, data handling and retention terms | Not in committed core; evaluate before paid integration |
| [IndicConformer](https://github.com/AI4Bharat/IndicConformerASR), [Bodhan Indic-Transcribe](https://ai4bharat.iitm.ac.in/static-blogs/bodhan-asr/bodhan-asr.html) | Future Indic speech model evaluation | Model/runtime resources, access and licence | Test target tasks before choosing; no training in Round 2 |
| [IndicF5](https://github.com/AI4Bharat/IndicF5) | Future TTS option | Model resources and licence | No worker-voice cloning; select generic reviewed voices |
| BHASHINI / [VoicERA](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2229732&lang=2&reg=3) | Future language/telephony research | Access and provider terms not confirmed | No free-service or integration claims |

Microphone access requires permission and a supported secure context (see [MDN getUserMedia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)); localhost is typically treated as secure, an arbitrary LAN IP is not. A successful Docker startup does not guarantee speech recognition in Firefox or an offline environment. Browser ASR may send audio to a remote service, and the prototype must disclose this before listening. Do not conflate “no developer API key,” “free,” “local inference” and “offline.” Costs for optional hosted adapters depend on actual provider pricing and usage; do not invent quotations. Illustrative future cost formula = sessions × average audio minutes × price per minute + synthesis + storage + support. Measure before forecasting.

## 10. Round 2 scope and release boundaries

### 10.1 Scope contract

| ID | Capability | Round 2 commitment | Finale / later |
|---|---|---|---|
| P0-01 | No-key startup, welcome, help and synthetic seed | **Required working** | Production deployment/operations |
| P0-02 | Live push-to-talk and spoken read-back | **Required working** on validated setup; network/device dependent | Local inference, telephony, additional models |
| P0-03 | Hindi/English and bounded code-mix | **Required target**, tested subset accurately disclosed | More dialects and Tamil–Hindi language pairs |
| P0-04 | One short daily-rate proposal, missing fields and numeric/date/unit clarification | **Required working** | Multi-job, piece-rate, hourly/seasonal work |
| P0-05 | Worker-only record or discard, optional shared review | **Required working** with synthetic data only | Secure personal vault and individual access |
| P0-06 | At least one targeted comprehension check with mismatch repair | **Required working** | Adaptive material-term selection, accessibility validation |
| P0-07 | Field-specific correction, counter-offer and exact-version confirmations | **Required working** | Post-start amendments, effective-date schedules |
| P0-08 | Local persistence, version history, digest and portable export | **Required working** | Authenticated sharing, independently retained timestamps |
| P0-09 | Failure handling, delete/no-save, explicit synthetic and provenance labels | **Required working** | Production threat model, incident response and legal review |
| P0-10 | Automated core tests, live speech evidence, Docker clean-clone, submission assets | **Required working** | Expanded field evaluation |
| P1-01 | Acknowledge completed whole-day work | Optional working extension after P0 | Detailed attendance, amendments and partial days |
| P1-02 | Actual advance/payment reporting, two-role event acknowledgement and partial balance | Optional working extension after P0 | Multi-payment ledger, corrections, cross-device sync |
| P1-03 | One disputed payment kept outside shared projection | Optional working extension after P0 | Dispute chronology and human support handoff |
| F-01 | Settlement closure tied to reconciled ledger and both explicit decisions | Not implemented in committed R2; specification/illustration only | Finale candidate |
| F-02 | Independent remote participation, secure worker storage, real partner onboarding | Not implemented | Finale after safety and adoption validation |
| X-01 | Payment transfer, digital signature, biometric identification, statutory payroll, automated adjudication | **Excluded** | Only separate reviewed future decisions, not promised |

P0 = must ship; P1 = deferred by default; explicit approved reopening only after P0 passes and submission buffer is protected; F = finale proposal; X = out of scope. All statuses describe planned implementation after approval, not work completed today. If any P1 element is omitted, the entire P1 workflow must be represented as a labelled static illustration or excluded from the submitted demo. Do not imply an interactive payment engine exists if only mock data is shown. The actual Round 2 submission can be successful without a full ledger because its one core flow ends in a saved reviewed work record.

### 10.2 What is real, simulated or external?

| Category | Explicit boundary |
|---|---|
| Real product behavior | Live speech on a tested setup, candidate extraction, deterministic dialogue, repair, separate role decisions, saved revisions, actual local export and digest check |
| Simulated scenario | Fictional aliases, job offer and demo dates, two volunteer/team-member roleplays, synthetic payment/work data; any not-built lifecycle screen labelled illustration |
| External runtime dependency | Browser ASR and available TTS voices; browser/OS permissions and network; optional model/provider only if separately configured |
| Not simulated as real | No fake mic waveform or injected transcript portrayed as live; no verified identity, legal signature, verified cash transfer, official record, actual employer or government connection |
| Keyless fallback | App opens, local engine can process labelled text/samples and export; not proof of live voice without network |

### 10.3 Minimum acceptance scenarios before submission

| Scenario | Expected outcome |
|---|---|
| Clean machine, no `.env`, `docker compose up --build` | App shell and seed open without secrets; documented localhost port; no hidden credentials |
| Live code-mixed proposal with missing date | Real transcript and candidate fields, targeted question, correct read-back |
| Rate misheard / per-day vs total confusion | Repair prompt; no unchecked financial commitment |
| Counter-offer deadline only | New revision, unchanged rate and quantity, old approval excluded |
| Second role declines | No mutual label; save personal only if selected; discard also works |
| Old role/turn response, duplicate callback | Rejected or idempotent; no false assent |
| Reload and export | Exact saved revision and role decisions retained; visible provenance; digest verifiable against retained copy |
| Mic denied, unsupported browser, network/TTS failure | Clear error, retry/fallback/exit; no false speech status |
| Shared-device privacy notice and delete | No automatic share/audio retention; explicit no-save; delete local demo records; limitations visible |
| P1 only: partial and disputed payment, duplicate | Correct integer balance; contested amount not subtracted; no transfer claim |

## 11. Datasets and benchmark design

### 11.1 Existing research resources

No public corpus is assumed to contain Zubaan's full work-proposal/counter-offer distribution. Use public resources to understand model capability and language coverage; create a focused synthetic task benchmark. Do not train on or upload actual sensitive work agreements for this hackathon.

| Resource | Purpose | Limitations / intended use |
|---|---|---|
| [MUCS 2021 paper](https://www.isca-archive.org/interspeech_2021/diwan21_interspeech.html), [OpenSLR104](https://www.openslr.org/104/) | Hindi–English and Bengali–English code-switched ASR reference | Historical challenge; access/licence and domain match to verify; not Zubaan accuracy |
| [IndicVoices](https://github.com/AI4Bharat/IndicVoices) | Spontaneous Indic speech and linguistic variety | Released subsets/terms differ; no assumed wage vocabulary |
| [IndicSUPERB](https://ojs.aaai.org/index.php/AAAI/article/view/26521) / [repository](https://github.com/AI4Bharat/indicSUPERB) | Indic ASR and speech understanding benchmarks | General performance does not ensure numeric exactness |
| [IndicCMix](https://huggingface.co/datasets/ai4bharat/IndicCMix) | Code-mixed text/script robustness | Text-only evaluation cannot validate live recognition |
| [IndicVoices-R](https://github.com/AI4Bharat/IndicVoices-R) | TTS research | Future model evaluation, not required to build |
| [Sruti](https://github.com/AI4Bharat/Sruti) | Rural Bhojpuri speech research | Future dialect evaluation; not supported language claim |

Verify each licence and accessibility before incorporating any sample or weight into a public repository. Do not mirror third-party datasets unnecessarily. External benchmark results from papers must retain original conditions and are not comparable to unrun internal tests.

### 11.2 Zubaan benchmark (proposed)

Create a small synthetic domain suite with reviewed expected actions/fields and explicit provenance. No benchmark file has yet been generated or evaluated. Target 60 text fixtures (30 development, 30 held-out), 40 live utterances across at least two consenting speakers and ten dialogue scenario scripts. Use different phrases in held-out data, avoid tuning on held-out errors without reporting a new split. For a real evaluation later, hold out speakers and vary device/noise/dialect; small hackathon tests do not generalize to all Indian speakers.

| Category | Suggested text fixtures | Examples |
|---|---:|---|
| Proposal and required slots | 12 | Hindi, English, Hinglish, missing dates, work type |
| Amounts and units | 12 | `700`, `सात सौ`, `डेढ़ सौ`, per day vs total, unsupported hourly |
| Dates and corrections | 10 | Relative dates, negation, Saturday vs Sunday, ambiguous field |
| Confirm/decline/counter-offer | 10 | Conditional yes, repeated turn, repair answer, refusal |
| Work/payment events | 10 | Proposed vs received advance, duplicate, conflicting reports, if P1 |
| Failure and adversarial inputs | 6 | No speech, irrelevant text, stale callback, HTML/script-like strings |

Fixture fields: scenario ID, split, fictional speaker role, language/locale, input modality (live audio/text/sample), optional consented audio reference, reference transcript, turn context, expected candidate intent, canonical slots and units, missing/ambiguous flags, expected state transition, forbidden transition, expected spoken prompt intent, device/noise metadata, outcome and notes. Save only synthetic or expressly consented benchmark recordings; do not publicly upload volunteer audio by default. For actual mic tests retain non-sensitive aggregate outcomes and transcripts only if volunteers agree. No raw worker speech required.

### 11.3 Metrics and internal gates

| Metric | Definition | Proposed initial target (not result) |
|---|---|---|
| Critical-field first-pass exact match | Correct amount, unit, days, actual/proposed status and date over required gold slots before repair | ≥80% on scoped live suite; report denominators by language |
| Post-repair exact match | Correct critical fields after allowed clarification among completed cases | ≥95%; separately report completion and unresolved cases |
| Silent wrong critical commitment | Incorrect committed amount/unit/date without correction or unresolved warning | 0 in test suite; not statistical guarantee |
| Semantic patch accuracy | Correct target field/value and no change to unrelated fields | 100% on supported deterministic fixture cases |
| Stale/duplicate confirmation safety | Invalid role, revision, turn or replay not advancing acceptance | 100% invariant tests |
| Ledger arithmetic | Expected vs actual projections across duplicate/disputed/advance cases | 100% deterministic fixtures if P1 shipped |
| Live workflow completion | Users reach saved appropriate record or deliberate refusal; report refusal separately | Report actual fraction, no invented target attainment |
| Repair burden | Number of clarification turns and time per task | Median and range; reduce unnecessary turns without relaxing guards |
| ASR WER/CER | Reference vs final transcript, language-aware normalization | Report diagnostic only, not substitute for field accuracy |
| ASR/TTS delay | Speech end to transcript and prompt playback start | Measure median/p95 per tested device; no hard untested SLA |
| Dependency availability | Startup, actual mic/TTS success, degraded path | Keyless shell required, supported voice demonstrated; record environment |
| Safety / comfort | Refusal, private-copy feasibility, adverse experience | Any credible harm or exposure blocks real pilot |

Never discard failed audio cases from denominator without separate reporting. For small samples, show counts and avoid false precision. No percentage accuracy or “99% safe” claims in deck until measured.

### 11.4 Comparative product experiment

Test three conditions using equivalent fictional short work scenarios: A ordinary oral discussion/voice note; B structured voice read-back without targeted teach-back; C Zubaan targeted comprehension repair and versioned review. Counterbalance order to reduce learning bias. Ask roles privately to independently state rate unit, planned total, actual/proposed advance and payment date after review. Measure mismatches, inappropriate assent, elapsed time, turns, willingness to use, refusal and comfort. Test cases in which a party has a legitimate counter-offer, not just ASR failure. Separately compare personal-record entry with manual/ledger baseline. Small volunteer roleplays establish only prototype usability, not lower wage theft. An eventual study with independent worker-support partners must measure actual record access, repeat use, payment accuracy and disputes, with safety monitoring and a credible comparison. If no improvement over simpler read-back or harm increases, remove or redesign the feature.

## 12. Competition and differentiation

### 12.1 Direct and adjacent alternatives

The following is a scoped desk comparison, not an exhaustive product test. Features are based on public descriptions, repository READMEs or research texts; “not established” means insufficient evidence, not that the competitor lacks the capability. The aim is a defensible product contrast, not a worldwide uniqueness claim.

| Alternative | What it already does well | Our proposed wedge / uncertainty |
|---|---|---|
| [Vofa](https://play.google.com/store/apps/details?id=com.vofa.mobile) | Voice agreements, instructions, acknowledgement links, project timeline, export | Close direct prior art; Zubaan targets bounded daily-rate work, material comprehension repair and provenance-aware wage events. Actual comparative advantage untested. |
| [Lexigogo](https://apps.apple.com/in/app/lexigogo-proofs-agreements/id1417939508) | Video agreement and proof workflows | Spoken semantic repair and accessibility for short informal jobs are our proposed focus, not a claim that video agreement tools lack review. |
| [Saakh](https://play.google.com/store/apps/details?hl=en_US&id=com.pourush.saakh) | Worker–contractor ledger, offline operation and verification described by listing | Worker-only ledger and record integrity are not novel. Need to show value before work starts and in repair; listing could not be reopened in final check. |
| [Yojo labour book](https://yojoapp.com/en/labour-book/) / [Powerplay](https://www.getpowerplay.in/labour-management/) | Attendance, advances, deductions, payroll and worksite administration | Strong contractor-side alternatives; no attempt to replace payroll. Worker comprehension and voluntary personal copy are product hypotheses. |
| [KaamPay](https://github.com/KaamPay/KaamPay) / [ShramSetu](https://github.com/srishti0104/ShramSetu) | Public projects describing voice payroll and worker ledgers | Voice payroll is crowded; projects not executed. |
| [KaamSetu](https://github.com/naikgaonkarvineet/Kaam_Setu) / [NaukriSaathi](https://github.com/Privex-chat/NaukriSaathi) | Voice-enabled worker matching / onboarding in public repositories | Do not build marketplace or worker profile ranking. |
| [Juro](https://intercom.help/juro/en/articles/5897857-negotiating-in-juro), Ironclad, DocuSign | Established enterprise contract reviews, revisions, approval and signatures | Versioning is standard; our product is for a different workflow and accessibility constraint, not a new CLM mechanism. |
| [Orbit Shram Shakti](https://www.quantproc.com/construction-workforce-apps.html) / [Houzzdat](https://houzzdat.com/en) | Construction job acceptance/workflow and multilingual voice instructions | Construction-focused voice software and job acceptance already exist. Narrow to material terms and worker access. |
| [MechFlow](https://mechflo.in/) / [EZChangeOrders](https://apps.apple.com/in/app/ezchangeorders/id6795239468) | Voice job cards, customer approval and change-order tools | Reject broad “first voice amendments” claim; Mistri/Badlav are not stronger pivots today. |
| [India Labourline](https://indialabourline.org/) / [Aajeevika](https://aajeevika.org/what-we-do-program/) / [VoiceForJustice](https://github.com/vmit-1911/voiceforjustice-ai) | Human mediation and support; complaint preparation prototype | Actual human help may resolve cases our software cannot. Complement with future consented handoff, no automatic allegations. |
| [Samadhan Didi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2266985&lang=1&reg=1) / [Rozgar Mitra](https://play.google.com/store/apps/details?id=com.gpdyagadoddy.vbgramg) | Voice civic grievances and rural employment information | Kaam Ka Haq requires more than a grievance assistant; separate civic domain. |
| [Eklavvya](https://help.eklavvya.com/a/skill-assessment-overview/index.html) / [Leoki](https://www.leoki.ai/skill-development) | Conversational assessment and vocational learning | HunarCheck requires validated educational differentiation and content. |
| WhatsApp voice notes, paper, witnesses, payment receipts | Familiar, low friction; some offer independent corroboration | Compare against these in real roleplays. Zubaan may be worse on shared devices or unreliable networks. |

### 12.2 Research and patent challenge

Guided oral agreements ([WO2009059198A2](https://patents.google.com/patent/WO2009059198A2/en)), multilingual oral contracting ([EP2218247A2](https://patents.google.com/patent/EP2218247A2/en)), speech-assisted attestation ([US20160254000A1](https://patents.google.com/patent/US20160254000A1/en)), and recorded agreement review ([US10062130B2](https://patents.google.com/patent/US10062130B2/en)) predate Zubaan. [US20240340185A1](https://patents.google.com/patent/US20240340185A1/en), re-opened in this final pass, describes vocal contracts and transcript changes reviewed by multiple parties; it links to a later grant. This is close prior art, not a legal finding that the claims cover our design. [US20020107816A1](https://patents.google.com/patent/US20020107816A1/en) and [US12322378B1](https://patents.google.com/patent/US12322378B1/en) were also identified in the previous audit. Do not infer patentability, legal status in India or freedom to operate from a publication. Commercialisation needs professional jurisdiction-specific claim review.

Dialogue clarification and repair are established research topics, e.g. [Clarification in Spoken Dialogue Systems](https://cdn.aaai.org/Symposia/Spring/2003/SS-03-06/SS03-06-006.pdf). Teach-back is also established. Our application of these techniques to material wage terms is a design contribution and research hypothesis, not a new model or an original algorithmic invention.

### 12.3 Defensible technical/product contribution

| Claim | Approved positioning | Validation required |
|---|---|---|
| Comprehension rather than simple dictation | Checks selected material terms and repairs possible mismatch | Controlled comparison with read-back only |
| Semantic amendments | Changes precisely the requested field and re-reviews the whole revision | Patch correctness and stale decision tests |
| Worker-first optional participation | Provides an unacknowledged personal-record path when sharing is unwanted | Safe-access and willingness testing |
| Financial provenance | Separates agreed plans, recorded completed work, acknowledged transfers and disputes | Deterministic tests and user comprehension |
| Record integrity | Digest comparison against a retained copy | Tamper and replay tests; trusted-copy assumptions |
| Multilingual accessibility | Tested Hindi/English speech and bounded code mixing | Native speaker tests, field-level accuracy and completion |

**Positioning sentence:** A spoken job offer should mean the same thing to both people. Zubaan helps people clarify material work terms in a language they understand, records changes and keeps reported wages separate from unresolved claims.

Do not pitch “first AI contract system,” “legally binding voice signature,” “tamper-proof evidence,” “AI prevents wage theft,” “verified wages,” “safe on every phone,” “works offline in all languages” or “no competitors.” The jury should see a useful interaction and measurable correctness rather than a list of technologies.

## 13. Trust, security, privacy and legal limits

### 13.1 Threat and harm model

Worker safety is a release gate, not a cosmetic disclaimer. Coercion, retaliation, unsafe record exposure and inability to exercise refusal are foreseeable in unequal labour relationships.

| Threat | MVP prevention / response | Residual limitation / production requirement |
|---|---|---|
| Employer pressures worker to agree | Optional review, separate decline and no-save/exit, no worker score, no automated offer | Cannot detect voluntariness; independent facilitation and safeguarding needed |
| Hirer answers for worker or replays another voice | Active role indicator, deliberate review turn, current-version check, reject background/stale assent | No identity/liveness verification; same-device role actions not independent identity evidence |
| Shared device exposes record | Synthetic-only demo, storage warning, explicit save/export, no automatic share, delete/reset | Local browser data is accessible to device users/admins; private mode/PIN alone not sufficient; real use blocked until safe access validated |
| Provider processes speech remotely | Plain spoken and text notice before consent; no audio storage by app, no mandatory account keys | Provider may retain data per terms; review terms and regional processing before real data |
| ASR mishears money or date | Read unit/date/value aloud, targeted question, uncertainty blocks commitment | Both may still confirm wrong terms; no guarantee of comprehension |
| Malicious transcript contains HTML or instructions | Render untrusted text safely, schema validate, reject unrecognized intents | Optional future LLM needs prompt injection controls and typed action boundary |
| Duplicate/stale/concurrent actions | Event IDs, version/role/turn binding, atomic local transactions and conflict review | Cross-device conflicts require robust server concurrency in future |
| Rewritten local history | Canonical digest, retained-copy verification, visible provenance | Attacker may rewrite both digest and data; no trusted timestamp or signature |
| Insecure public link or forwarded copy | HTTPS if deployed, synthetic data only, no record sharing URL by default, explicit export preview | Once exported, user cannot revoke recipient copies |
| Device lost or browser storage cleared | Explain local durability, optional portable copy, user-controlled delete | No production backup/recovery; secure recovery design needed |
| Malicious dependencies / repo secret leak | Pin packages/base images, licence/security review, no `.env` required, scan source, never commit actual audio/records | No production penetration test or certification claimed |
| Unlawful terms or deduction accepted | Never score fairness/legality; distinguish stated terms from statutory rights; no automatic wage-floor decision | Jurisdiction, occupation and factual legal review needed |
| Real dispute, violence or retaliation | No automatic message or complaint; stop unsafe session and prioritize appropriate human support | App cannot protect users from retaliation or enforce payment |

### 13.2 Consent, storage and data handling

Consent to microphone processing, save, shared review and export are distinct choices. Do not bundle these into a single “yes” or infer consent from a counter-offer. Notice should explain who can access local records, that browser speech services may process audio, and that recording is optional. Raw audio is not retained by the app in the committed prototype. If an optional recording-based benchmark is run, obtain specific volunteer consent and set a deletion plan. Use fictional aliases; no real identity information, bank data, phone number or location required. Do not track workers, sell data or include personal information in analytics or GitHub.

IndexedDB is local storage, not a secure vault. The prototype must not tell a worker that a diary on the hirer's phone is private. When access is unsafe, suggest no-save/exit rather than pressure export. Any “private” label in demo must mean not shared by app, not protected from someone controlling the device. Deleting local data does not recall prior exports or guarantee removal from external providers. A public demo accepts synthetic test information only and provides reset; no production onboarding. Use browser-safe rendering and secure context; no analytics trackers required.

Production prerequisites: review device ownership and language comprehension; independent participant access, authorization, revocation and record-scoped sharing; encryption at rest/in transit and key management; data retention and access/delete policy; tested backup and incident procedures; provider terms/DPDP applicability; safe human escalation and consent independent of employer. These are roadmap requirements, not implemented capabilities.

### 13.3 Legal boundaries (India)

The product is a communication and recordkeeping aid, not legal advice, a contract-signing authority or labour adjudicator. The [Indian Contract Act, 1872](https://www.indiacode.nic.in/handle/123456789/12845), including sections 10 and 13–16, concerns conditions for enforceability, consent and undue influence. A recorded yes does not establish all conditions; oral agreements are not automatically invalid either. [IT Act section 10A](https://www.meity.gov.in/static/uploads/2024/02/ITAct_0-1.pdf) concerns electronic formation and does not turn every recording into a legally valid signature. [Bharatiya Sakshya Adhiniyam, 2023](https://www.indiacode.nic.in/indiacode/bitstream/123456789/20063/1/aa202347.pdf), section 63, addresses electronic-record admissibility and certificates; a hash by itself is not sufficient. No legal evidence certificate, legal enforceability opinion or independent identity claim.

The [labour codes notification](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2192463&lang=1&reg=3), [Code on Wages](https://www.indiacode.nic.in/indiacode/handle/123456789/15793?view_type=browse) and [Code on Wages Central Rules 2026 summary](https://prsindia.org/billtrack/code-on-wages-central-rules-2026) provide relevant background. Recorded wage terms do not waive applicable rights. Minimum rates, actual eligibility, due dates, deductions and remedies depend on law, jurisdiction and facts. MVP arithmetic reports stated records, not statutory entitlements. [DPDP Act](https://www.indiacode.nic.in/bitstream/123456789/22037/1/a2023-22.pdf) and [DPDP Rules notification summary](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190655&lang=1&reg=3) establish a phased framework; do not claim all provisions are in force or certify compliance. The legal sources were reviewed at desk-research level in prior stages, not independently interpreted by counsel. Verify current commencement, state rules and applicable obligations before processing real worker records.

## 14. Business, adoption and impact

### 14.1 Value and payer hypotheses

Worker value: understand and remember terms, retain control of whether to share, report work/payments and surface contradictions without needing a written contract. Honest small-hirer value: less ambiguity about agreed rates, dates and additional work, easier reconciliation, fewer accidental disagreements. Facilitator value: future source-labelled chronology rather than disorganized messages, only with participant permission. None has been measured.

Candidate model: free worker core, including access to and export of own records; optional paid contractor productivity tools (multi-job workflow, reporting) later; NGO/CSR sponsorship or partner licence for supported deployments. Never sell worker records, charge for access to own evidence, force employer confirmation or make worker access dependent on subscription. No advertising targeted by wage/claim data or worker scoring. A contractor payer must not gain control of worker-only records or dispute outcomes. No real price, revenue or willingness-to-pay result is available.

### 14.2 Launch strategy

| Stage | Audience/channel | Success evidence / guardrail |
|---|---|---|
| Prototype | Two team members and consenting adults acting fictional roles | Real mic flow, correction, exact record; no actual hiring or real private data |
| Discovery | Independent worker-support facilitator, labour naka or community network; separately recruit willing hirers | Ask about recent actual terms, ambiguity, phone access and refusal without pitching first; no employer-supervised interviews about abuse |
| Small safe pilot | Hypothetical partner worker centres/NGOs and a small group of willing short-job hirers | Partner agreement, safety and legal review first; start with fictional roleplay; real data only after access/consent safeguards pass |
| Repeat-use validation | Same segment with recurring short jobs | Measure repeat use, appropriate refusal, record access and support burden; not raw registrations |
| Expansion | Contractor networks, worker collectives, vocational institutions, opt-in referrals | Native-language review, sector-specific rules, fair access; no default public records |

Aajeevika and India Labourline demonstrate existing human support channels; they are potential discovery references, not signed partnerships. No actual users, endorsements or partner commitments are claimed.

### 14.3 Market sizing and growth discipline

Use e-Shram's dated 31.89 crore registry as broad context, not as TAM or revenue multiplier. Initial segment is the subset of adults in short daily-rate jobs who encounter comprehension/recordkeeping friction, can safely access a supported device, and choose to participate. It cannot be quantified from the cited statistics alone. Use bottom-up capacity planning: partner locations × reachable eligible users per location × voluntary adoption × retention, each measured separately. Illustrative pilot capacity only: 2 willing partner sites × 25 consenting eligible adults/site = 50 potential participants before attrition; this is not confirmed reach. If 20 choose to participate, the denominator is 50, not 31.89 crore. Track cost per successfully completed supported session and partner time. An optional future contractor plan needs separate willingness-to-pay interviews and measured support/inference costs.

Growth may come through repeated work arrangements and explicit sharing of a record with a willing counterpart, but no automatic invitations or recruitment pressure. Scale by validating language pairs and domains sequentially, not by generic translation of all employment types. Domestic recurring jobs, agriculture and piece-rate work may require different wage models and rights safeguards.

### 14.4 Impact evaluation

Near-term outcomes: fewer material term mismatches after conversation, exact version agreement among tested role actions, lower record reconstruction friction, completion/time and voluntary use. Medium-term hypotheses: worker can access a record safely, better completeness of recorded payments, more useful human support intake, repeat use. Long-term questions: differences in actual wage disputes, recovery, time to payment and workplace trust. A longitudinal comparative study with independent evaluators would be needed for causal claims. Report harms/refusal and accessibility gaps, not only completion. Pause on credible exposure, coercion or retaliation; consult trained partners before resuming. Never use a worker's assent or completion rate as an employment qualification.

## 15. Risks, decision gates and roadmap

### 15.1 Risk register

| Risk | Likelihood / consequence (planning judgment) | Mitigation | Decision trigger |
|---|---|---|---|
| Speech fails on target device/network | High / high | Preflight, short guided utterances, test local adapter if feasible, honest fallback | If actual voice loop cannot be demonstrated, do not present sample input as voice; reconsider scope/candidate |
| Hindi/code-mixed amounts incorrect | High / high | Critical-slot benchmark, explicit read-back, no guesses, repair | Any silent wrong critical commitment blocks release |
| Two-party uptake low | High / high | Optional personal path and independent discovery | If widespread unwillingness, reduce mutual flow emphasis or use Apna Hisaab fallback if safe |
| Coercion or shared-device exposure | High impact | Synthetic-only release, refusal/no-save, partner safeguarding | Any credible harm blocks real pilot; no score overrides |
| Direct competitor matches repair | Medium / medium | Honest prior-art disclosure; comparative workflow evidence | If no meaningful improvement, lower novelty and simplify or pivot |
| Version integrity fails | Medium / high | Pure reducer, expected revision, atomic transactions, replay tests | Stale approval or silent mutation blocks release |
| Payment complexity consumes time | High / medium | P1 deferred by default; use bounded arithmetic if reopened | Cut P1 before compromising core |
| Legal overclaim | Medium / high | Label records, no legal conclusion, review deck | Remove any unsupported identity/signature/wage recovery claim |
| Docker clean startup fails | Medium / critical | Single static service, no runtime keys, separate clean-clone test | Mandatory submission blocker |
| Deadline or rubric differs | Medium / high | Verify authenticated account, ready by Nov 29 | Re-evaluate requirements immediately if conflicting |
| Name conflict / intellectual property | Unknown / medium | Working brand, no trademark/first-invention claims | Review before commercial launch |

### 15.2 Validation gates after approval

| Gate | What must be checked | Go / fallback |
|---|---|---|
| G0 requirements | Authenticated evaluation details if available, dates, Flow usage | Resolve conflicts; if unavailable disclose, follow supplied brief |
| G1 real voice | 40 scoped live utterances, target ≥80% critical first pass, ≥95% after repair among completions; zero silent bad commits | Short guided turns, compare adapters, narrow language claims; do not fake voice |
| G2 value and safety | Independent exploratory interviews with 2–3 workers and 1–2 hirers where safely possible; fictional roleplay | Specific willingness/problem evidence; if unavailable disclose; no real-data pilot without safety validation |
| G3 differentiator | Compare ordinary voice note, read-back, targeted repair | Reduced material mismatch without excessive friction is hypothesis; if unsupported, don't claim novelty/value as measured |
| G4 state and privacy | Valid role/version acceptance, refusal, no default share, no legal/identity claim | Block on unsafe state or exposure; synthetic-only release |
| G5 P0 end-to-end | Real mic→repair→counter-offer→same-version role review→save/reload/export | Required; cut optional payment module first |
| G6 submission | Public repo, one-command keyless startup, original code, video, extractable PDF, deadline | Fix blockers; omit optional live link if unreliable |

No gate has been executed in this specification. Approval permits the team to proceed to engineering documentation and validation; it does not certify these checks. If genuine evidence materially changes the decision, reopen scope with explicit user approval. A failed speech adapter affects all voice candidates; changing domain is not by itself a speech fix.

### 15.3 Roadmap by milestone

| Horizon | Intended product outcome | Not promised until validated |
|---|---|---|
| 27–30 November, Round 2 | One working comprehension and reviewed-record vertical slice, local synthetic demonstration, optional bounded events | Full secure platform, all languages, live payment reconciliation if P1 absent |
| Finale (13 Dec, if shortlisted) | Better local speech evaluation; independent device review prototype; full bounded work/payment lifecycle and closure; safe sharing/export | Real identity proof, actual legal enforcement, production security assurance |
| After finale | Neutral partner-assisted discovery and safe pilot; evaluated language pairs, access and support procedures | Broad adoption, wage recovery and revenue |
| Subsequent expansion | Effective-date amendments, sector-specific units, low-network channels, human casework handoff, reviewed rights information | Automated legal decisions, mandated employer participation, universal offline speech |

The finale is a target, not an entitlement to qualify or a deadline promise for an unapproved production rollout. Do not begin broad infrastructure or unrelated integrations before the core is demonstrable.

## 16. Submission and demonstration strategy

### 16.1 Team and timing

Two-person execution plan, conditional on approval. Exact skill allocation is not verified; assign by strengths rather than assume either member's abilities. Aim to finish build artifacts by Nov 29 due to date discrepancy.

| Date | Voice/product owner | Systems/reliability owner | Joint gate |
|---|---|---|---|
| 27 Nov | Language and real speech feasibility, consent copy and user story | Docker shell feasibility, record semantics and test plan | Approve product/engineering specs; run gates before expanding |
| 28 Nov | Voice turns, read-back, repair and responsive UI | Candidate parser, version/role engine, persistence and export | P0 working slice; no optional feature before core |
| 29 Nov | UI/accessibility check, demo video and deck narrative | Test suite, fresh clone on second machine, packaging | Freeze features by midday if possible; P1 deferred by default |
| 30 Nov | Verify public/unlisted video and PDF readability | Verify public repo and optional link | Lead submits once, well before confirmed cutoff; buffer only |

### 16.2 Three-minute video storyboard

| Time | Narrative and observable evidence |
|---|---|
| 0:00–0:20 | Specific fictional painter/contractor example; ordinary voice notes do not ensure matching interpretations |
| 0:20–0:55 | Real mixed-language speech, fields extracted, read-back and clarification |
| 0:55–1:30 | Material misunderstanding detected, explanatory repair, spoken counter-offer |
| 1:30–2:00 | New revision, both separate role decisions, save/reload and portable record |
| 2:00–2:20 | Optional refusal/personal path; one payment example only if P1 actually works; otherwise brief labelled roadmap |
| 2:20–2:40 | Keyless clean startup evidence, actual fallback or documented limitation |
| 2:40–2:55 | Target segment, dated evidence, launch and dependency risks |
| 2:55–3:00 | Zubaan, team, repository and closing statement |

Use real product screens, actual spoken interaction and visibly labelled synthetic scenario. Do not edit footage to imply a failing interaction succeeded or show injected sample transcript as real ASR. If timing is tight, remove payment extension and optional visuals before cutting the comprehension and review demonstration. Public/unlisted, not private; verify signed-out playback and duration.

### 16.3 PDF pitch deck content

All critical points must be actual text extractable from PDF; supporting diagrams do not replace it. Suggested narrative: (1) problem and evidence, (2) user and before/after, (3) complete voice flow and what is new relative to Vofa/ledger substitutes, (4) target segment and dated broad market context, (5) dependency architecture, limitations and cost/failure alternatives, (6) launch and pilot metrics, (7) current prototype scope versus future and risk controls. Match the four required topics explicitly: problem/solution; users/reach; dependencies and what if unavailable/costly; launch/growth. Deck is not produced in this step. Use measured results only after actual tests; label targets and synthetic examples. Include source titles, dates and links.

### 16.4 Final submission checklist

- Public repository anonymously cloneable; meaningful original source written during event; no real personal data, credentials, unlicensed assets or generated/vendor padding for line count.
- Root `docker-compose.yml`, documented one-command startup, clear localhost URL, no required `.env`; health and main screen checked from clean machine with teammate.
- Real voice demonstrated on supported browser; dependencies disclosed; sample/text modes visibly distinct; unsupported mic/no voice handled.
- End-to-end core works with correct revision, role decisions, save and export; no false identity, legal claim or privacy guarantee.
- YouTube duration ≤180 seconds, public/unlisted; PDF selectable text (e.g. `pdftotext` verification later), all four brief topics covered.
- Optional live link HTTPS and synthetic-only; omit if unstable; keep stable through judging if supplied. No reliance on private login or hidden key.
- Confirm actual account cutoff and rubric, lead peer-review and submit once. No submission or external action has been performed by this document.

## 17. Sources and research audit

### 17.1 Consolidated source register

Inline links throughout provide the relevant source and evidence boundaries. The following high-priority source register is deliberately concise rather than repeating the entire previous bibliography. Status R = directly reopened in this finalisation pass; C = carried forward from the prior desk-research dossier (not revalidated in this pass); U = final re-open unavailable. A product's advertised capability is not a verified implementation. Date is the research baseline unless a specific publication date is given.

| Source | Status | Relevance |
|---|---|---|
| [Official hackathon landing page and FAQ](https://hackos.scaler.com/wispr/) | R | Voice-first theme, per-round rubric, older public deadline |
| [Public dashboard](https://hackos.scaler.com/wispr/dashboard.html) | R | Preview/generic state, rubric control; authenticated criteria not exposed |
| Supplied `Round2.pdf` p.1 and `Submission Requirements.png` | Supplied | Most specific Round 2 rules and deadline |
| [PIB e-Shram Aug 2026](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159705&lang=1&reg=6) | R | Dated registry scale, not addressable market |
| [PLFS 2025 release](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2246009&lang=1&reg=1) | C | Casual earnings context; no fresh microdata analysis |
| [Day labour enforcement study](https://www.cambridge.org/core/journals/journal-of-institutional-economics/article/abs/impediments-to-contract-enforcement-in-day-labour-markets-a-perspective-from-india/EE11CAC22D019D96A72650CEE454E762) | R | Local historical evidence, abstract-level |
| [Transparent constructions](https://www.tandfonline.com/doi/full/10.1080/17530350.2022.2087717) | C | Verbal wage arrangements |
| [J-PAL informal labour mediation study](https://www.povertyactionlab.org/initiative-project/soft-skills-mediation-and-labor-market-efficiency-informal-labor-markets?lang=en) | R | Ongoing research, not causal result |
| [Aajeevika field research](https://pmc.ncbi.nlm.nih.gov/articles/PMC7680072/) and [India Labourline](https://indialabourline.org/) | C | Labour rights, human support |
| [Vofa](https://play.google.com/store/apps/details?id=com.vofa.mobile) | R | Direct voice agreement and acknowledgement overlap |
| [Saakh](https://play.google.com/store/apps/details?hl=en_US&id=com.pourush.saakh) | C/U | Prior listing; final plain URL re-open failed |
| [Vocal contracts patent publication](https://patents.google.com/patent/US20240340185A1/en) | R | Close prior art, no FTO conclusion |
| [Oral contract patent publication](https://patents.google.com/patent/WO2009059198A2/en) | C | Guided spoken agreements prior art |
| [AHRQ teach-back](https://www.ahrq.gov/patient-safety/reports/engage/interventions/teachback.html) | C | Communication technique, design analogy |
| [MDN SpeechRecognition](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition) | R | Browser limitations and provider dependency |
| [whisper.cpp](https://github.com/ggml-org/whisper.cpp), [IndicConformer](https://github.com/AI4Bharat/IndicConformerASR), [Bodhan AI](https://github.com/Bodhan-AI/bodhan_genai/) | C | Candidate models, not run |
| [IndicVoices](https://github.com/AI4Bharat/IndicVoices), [MUCS](https://www.isca-archive.org/interspeech_2021/diwan21_interspeech.html), [IndicSUPERB](https://ojs.aaai.org/index.php/AAAI/article/view/26521) | C | Dataset/benchmark candidates, no new accuracy claim |
| [Indian Contract Act](https://www.indiacode.nic.in/handle/123456789/12845), [Code on Wages](https://www.indiacode.nic.in/indiacode/handle/123456789/15793?view_type=browse), [DPDP notification](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190655&lang=1&reg=3) | C | Legal boundaries; counsel and current applicability needed |

### 17.2 Input documents and decision trace

The supplied Round 1 idea/prompt/impact screenshots are the submitted-state evidence. Older draft statuses in Markdown do not supersede them. The following prior files underpin this specification; no external companion is required to understand the selected product.

| Research input | Decision incorporated |
|---|---|
| `About(20261127-031818).pdf`, `Round2.pdf`, `Submission Requirements.png` | Official theme and authenticated submission requirements, latest account deadline |
| `activity-1-submission-pack-kaam-ka-haq.md` and `(1)` variant; `activity-2-prompt-pack-kaam-ka-haq.md` and `(1)` variant; `activity-3-impact-pack-kaam-ka-haq.md` | Round 1 continuity, voice-first read-back, honest evidence and impact limits |
| `handoff-activity1-decision-kaam-ka-haq.md`, `kaam-ka-haq-product-concept-v2.md` | Statutory context, trust provenance and human confirmation principles; no transfer of civic rules into Zubaan |
| Teammate `Pasted text(5).txt`, `Pasted text (2)(1).txt` | Hisaab Bol and subsequent Zubaan selection; two-party counter-offers, keyless dependencies, scoped ledger |
| `ROUND_2_STRATEGIC_IDEA_REASSESSMENT.md`, `ROUND_2_FINAL_COMPARATIVE_DECISION.md` | Acknowledgement gap, initial comparative pivot and shortlist |
| `round2_research/00_README.md` through `06_SOURCE_REGISTER.md` | Competition, industry, evidence, voice technology and source audit |
| `round2_refinement/01_ZUBAAN_PRODUCT_VARIATIONS.md`, `02_INDEPENDENT_ALTERNATIVES.md`, `03_VOICE_TRUST_AND_EVALUATION_RESEARCH.md`, `04_RANKING_AND_DECISION_GATES.md` | Samjhauta/Apna Hisaab/Milaan scope and independent challengers |
| `round2_adversarial/01_COMPETITIVE_INTELLIGENCE_AND_NOVELTY_AUDIT.md`, `02_REFINED_PRODUCT_AND_TRUST.md`, `03_TECHNICAL_FEASIBILITY_AND_VALIDATION.md`, `04_RISK_ADJUSTED_DECISION.md` | Latest novelty correction, worker-first design, feasible architecture and score/sensitivity baseline |

### 17.3 Remaining uncertainties and decisions made here

Exact authenticated judging rubric remains inaccessible; public site and account deadline differ. No field interview, competitor installation, speech benchmark, implemented security, real partner, legal counsel or market conversion has been verified. Some prior sources were indexed extracts or product descriptions rather than complete documents; not every historic link was re-opened. This is not patent advice or a global competitive search. The prior scores are judgment, not probabilities. Diagrams are Mermaid source for rendering on compatible Markdown viewers; no rendered external diagram assets are required. This specification chooses a local-first React/TypeScript architecture instead of the earlier FastAPI option, narrows the initial domain to short daily-rate work, treats same-device role confirmation as self-declared, does not store raw audio, and puts full wage settlement outside required Round 2 scope. These are explicit product decisions made under the two-person and deadline constraints, not user-approved technical implementation decisions. Language and model selection still require real test evidence.

## 18. Approval checkpoint

**Selected final proposed product: Zubaan — worker-first voice comprehension, mutual work-record review and wage reconciliation.**

Track: Livelihoods and small businesses. Mandatory Round 2 outcome: real voice-driven work proposal, structured extraction and read-back, at least one targeted comprehension repair, a spoken counter-offer, separate confirmations on the same revision, a saved/exportable record and a personal-only/decline alternative. Optional: narrowly bounded recorded work/payment events and a disputed-payment example if P0 passes. Finale: complete safe independent access, effective-date amendments, full reconciliation/closure and evaluated language expansion. No payment processing, legal signing, identity attestation, statutory payroll or autonomous adjudication.

This is the definitive product-selection artifact for review. It supersedes earlier candidate scopes where they disagree, but it does not assert that the prototype is built. Product approval has been received and general engineering documentation prepared. The next gate is explicit approval of architecture freeze v1.1 before phase-wise implementation specifications. Do not create repositories, write code, deploy, submit or begin implementation based on this document alone.


## 19. Approved product, proposed architecture freeze v1.1

Product positioning and selection are approved by the user. This revision keeps Zubaan's complete vision while freezing Round 2 around the comprehension-first personal/shared record flow. Payment/settlement remains product roadmap; P1 is deferred by default and can be reopened only by explicit approval after P0 release candidate, acceptance and submission assets are protected. No interactive ledger in baseline. No change to research rankings, no claimed field validation. Reference setup branded Chrome desktop on localhost; Android only if secure and actually tested. Browser speech requires internet/device/provider availability, including possible remote TTS text processing. Local text/sample is genuine deterministic engine execution, not live voice. Same-device participant role actions are not authenticated, independent identities. Personal fork after shared refusal uses fresh worker review and no counterpart history. All accepted revisions bound to exact role/session/turn/digest, explicit check then separate decision. See companion revised general docs and freeze report for detailed v1.1 precedence. Implementation and phase-wise specifications remain gated by user approval of review.
