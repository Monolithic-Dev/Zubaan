# ZUBAAN | Voice Intelligence & Evaluation

> **Architecture review revision v1.1 — 27 Nov 2026.** Product positioning approved by the lead; architecture changes below are proposed for approval. `ARCHITECTURE_REVIEW_AND_FREEZE.md` records the cross-document decisions and release gates. The normative v1.1 contract in 02 and 03 supersedes earlier illustrative examples where they differ. No implementation or test results are claimed. P1 is deferred by default; it may be reopened only by explicit lead approval after all P0 gates and protected submission time are satisfied.

**AI/NLP specification · dialogue policy · benchmark and validation plan**

| Control | Value |
|---|---|
| Baseline | Approved product specification; general engineering v1.1 (proposed architecture freeze), 27 Nov 2026 |
| Scope | P0 speech, understanding, repair and review; P1 event intents only if entire optional ledger ships |
| Technical contract | `02_TECHNICAL_ARCHITECTURE.md` owns domain types, version/role/turn guards, money and persistence |
| Status | Specification and proposed evaluation material; no models trained, packages run, recordings collected or metrics measured |
| Owners | PV: voice, prompts, test protocol; SR: semantic parser, deterministic invariants, evaluator; both adjudicate gold labels |

## 1. Intelligence goal and non-goals

A worker can speak the work terms; Zubaan extracts candidate semantic fields, clarifies missing/conflicting material details, checks an interpretation (e.g. amount per day vs total), reads back the current exact proposal, allows field-level counter-offers and records separate voluntary role decisions. It does not negotiate on behalf of a worker, grade the worker, decide what is legal or fair, determine who spoke, infer truth, prove payment or enforce wages. Only a bounded whole-day daily-rate INR job is supported. No custom model training, mandatory LLM, embedding/vector retrieval, autonomous agent orchestration, open-ended contract generation or automatic speech-driven record writes. Probabilistic ASR remains the model-based AI component; semantic normalization and guarded dialog are deterministic NLP engineering. Product contribution is a workflow, not a claim of original ASR, teach-back, digital contracts or hashing.

| Layer | Computational approach | Boundary |
|---|---|---|
| ASR | Probabilistic recognizer selected by browser/provider | Final transcript is uncertain, not a verified command |
| TTS | Reviewed fixed templates + values from canonical fields; device voice model | Speech delivery not identity, comprehension or consent |
| Normalization | Deterministic Unicode/digits/lexicon | Do not rewrite names or remove semantic negation |
| Parsing | Contextual typed candidates; exact tokens, spans, slot questions | No direct persistence, no invented values |
| Confidence | Provider score if present + deterministic ambiguity flags | Provider scores uncalibrated, not interchangeable |
| Semantic repair | Expected value/unit vs parsed response | Mismatch → help, no worker score |
| Policy | Explicit state/turn/role and prompt intent | No autonomous approval |
| Confirmation | Domain guards; exact revision digest and role | Always separate from teach-back |
| Finance | Safe integer arithmetic and event projection | No LLM math or legal liability conclusions |

## 2. Technology investigation and selection

Official/project references consulted on 27 Nov 2026. The browser interface is a practical R2 choice, not a benchmark winner. Current [Sarvam STT documentation](https://docs.sarvam.ai/api/api-guides-tutorials/speech-to-text/overview) describes Saaras v4 and transcription/code-mixed/romanized modes; these are provider capabilities, not verified Zubaan accuracy. No costs quoted without current pricing and usage. Use actual device benchmarks and compatible versions to qualify adapters.

| Candidate | Key / runtime | Advantage | Limitation / decision |
|---|---|---|---|
| [Web Speech Recognition](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition) | No developer key; browser/OS may use remote service | Minimal prototype packaging | Limited browser support, language locale, network, uncalibrated confidence; selected subject to live gate |
| [whisper.cpp](https://github.com/ggml-org/whisper.cpp) multilingual base/small candidate | Local weights, native/WASM runtime, no API key | Possible offline alternative, independent decoding | Model download, CPU/RAM/latency, Hindi numeric errors; test optional spike, not required shell dependency |
| [IndicConformerASR](https://github.com/AI4Bharat/IndicConformerASR) | Model/runtime and weights | Indic-language focused | Check actual code-mix modes, licence, latency and target-task accuracy; future |
| [Indic-Transcribe / Bodhan](https://ai4bharat.iitm.ac.in/static-blogs/bodhan-asr/bodhan-asr.html) | Larger local models | Explicit research on dialect/code-switch/noise and script choice | No resource/accuracy claim for our devices; evaluate after R2 |
| [Sarvam Saaras](https://docs.sarvam.ai/api/api-guides-tutorials/speech-to-text/overview) | Hosted credentials and terms | Code-mixed and romanized modes | Requires provider agreement, costs and consent; no client-side secret, not P0 |
| [SpeechSynthesis](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis) | Device/browser voice, possibly remote | Keyless developer integration | Voice availability/pronunciation varies; selected with visible text and replay |
| [IndicF5](https://github.com/AI4Bharat/IndicF5) | Weights and synthesis runtime | Candidate local Indic speech | Compute/quality/licence check; generic voices only, no identity cloning |
| [Structured outputs](https://developers.openai.com/api/docs/guides/structured-outputs) | Hosted LLM or future local structured model | Possible flexible candidate extraction | Schema validity does not guarantee semantics, cost, privacy and nondeterminism; no mandatory LLM now |

TTS alternatives: locally bundled reviewed static prompts only supplement device voices; cannot speak arbitrary names, dates, numbers unless full synthesis tested. No mandatory audio assets or new model service. BHASHINI/VoicERA considered in approved research; no access, pricing or integration commitment. If G1 fails, first shorten utterances to single material field per turn; rerun real speech benchmark; test alternate ASR adapter if time. An adapter change does not authorize extra service or secretly send user speech to a different provider. If no real supported voice path works, seek scope decision, do not pass mock as live.

## 3. ASR and TTS interface lifecycle (P0-02/03/09)

Use browser `SpeechRecognition` or vendor-prefixed constructor only after runtime feature check. Secure context (localhost/HTTPS), permission and network required as appropriate. [getUserMedia secure context docs](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia) and [isFinal](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognitionResult/isFinal) inform design; do not open an extra recording stream merely for waveform. `continuous=false`, `interimResults=true` if supported, `maxAlternatives=1` initially; set `lang` from selected role each turn. No universal automatic language detection claim. ASR and TTS half-duplex: deliberate tap starts recognition; no always-listening, no recording storage, no automatic restart when TTS ends. UI shows status from actual events, not a simulated waveform. For real voice output, wait until available voices loaded (getVoices + voiceschanged with bounded timeout), choose exact locale then same-language voice; if none, do not silently use English as Hindi. Explicit fallback text or user language change. User must hear/read amount and unit and acknowledge prompt presented before accepting. Missing TTS means text accessibility/degraded mode, not live voice success.

```mermaid
sequenceDiagram
  actor P as Active participant
  participant UI as Turn manager
  participant ASR as Speech adapter
  participant D as Dialogue / domain
  participant TTS as Voice output
  P->>UI: tap mic after role consent
  UI->>TTS: cancel and wait until idle
  UI->>ASR: start fresh turn token
  ASR-->>UI: interim (display only)
  ASR-->>UI: final or error
  UI->>ASR: stop/abort and fence callbacks
  UI->>D: final candidate input + expected context
  D-->>UI: prompt / clarification / review
  UI->>TTS: speak reviewed template
  TTS-->>UI: end/error
  UI-->>P: deliberate next turn enabled
```

### 3.1 Port and callback contract

`InputEvent`, `TurnContext`, `Expected`, `Source`, `Result<T>` are defined in 02. `AsrAdapter` exposes `capabilities():{supported:boolean,secureContext:boolean,provider:string,localProcessing:'YES'|'NO'|'UNKNOWN'}`, `start(context,emit):Result<void>`, `stop():void`, `abort():void`; events `STARTED`, `INTERIM(text,ctx)`, `FINAL(InputEvent)`, `ERROR(code,ctx)`, `ENDED(ctx)`. `start()` success means requested, actual listening only on start event. One semantic final per turn. Collect final results by resultIndex/index from the same recognition instance, deduplicate by index, and emit the concatenated stable finals only on current end (or bounded stop completion); no concatenation across turns. Interim never commits. If no end by drain timeout, abort and treat attempt as failed, not a partial approval. Finish speaking requests `stop()` and waits for final/end; Cancel/Stop session calls `abort()` and invalidates token immediately. They are different controls; no commit on Cancel. Remove handlers on teardown. `TtsAdapter` exposes `voices()`, `speak(text,locale,token):Promise<Result<void>>`, `cancel()`; no raw HTML; cancel clears queue; end/error only current token. Fake adapter emits same schema with `source:SAMPLE` or test-only `TEXT` and no mic activity; never attach `LIVE_ASR` from fixture. Manual input also consumes a fresh turn. Field-level source, revision creation source, personal/shared decision source and check answer source are stored; readback delivery (TTS/TEXT) shown separately in export as defined in 02. Procedural consent/save clicks do not make otherwise-live semantic inputs mixed; sample-derived fields cannot be relabelled live through later assent.

### 3.2 Turn state and timing targets

| State | Entry | Exit / recovery |
|---|---|---|
| IDLE | Role and notice ready | Deliberate click after consent; no hot mic |
| STARTING | Fresh token, recognition request | Actual start within 5 s target, else TIMEOUT |
| LISTENING | Browser listening callback | Final, no-speech, user stop, 15 s maximum turn (or 5 s without any detected speech/interim); no invented VAD measurements |
| PROCESSING | Freeze source and invalidate adapter callbacks | Pure parser + policy; target ≤200 ms on reference device, measure |
| SPEAKING | ASR cancelled; text visible, selected locale TTS | End/error; max 30 s, then cancel and visible fallback |
| ERROR | Tagged code, safe unchanged state | Retry once (same expected slot, new turn), then guided short input/text/exit |
| CANCELLED | Explicit stop, handover, reset or navigation | Ignore stale callbacks, no state advance; no auto-save |

Timers monotonic (`performance.now`) for duration; device/fixture clock for date context. Silence heuristic is based on browser events/timeouts, not acoustic SNR. No `MediaRecorder` or raw audio needed in P0. If browser recognition conflicts with other capture, do not start second stream. After each successful semantic turn reset retry counter. After two total failed attempts for same prompt, offer guided manual input/stop; do not loop indefinitely. Comprehension mismatch gets one explanatory repair and new check; second mismatch/unknown permits personal or discard, no mutual label. TTS repeat no semantic mutation; interrupts cancel current synthesis/ASR and invalidate pending turn; allow fresh replay then input. Do not resume mic automatically after speaking or background visibility change.

| Error / condition | User-facing recovery | State invariant |
|---|---|---|
| Permission denied / insecure origin | Explain enable mic or use text/sample; no repeated permission spam | No mic without consent |
| Unsupported browser or language | List tested configuration, offer fallback | No pretend ASR |
| Network/provider error | One retry, short utterance or labelled text/sample | No fabricated transcript |
| Silence / noise / empty result | Ask “Please say that once more”; concise field question | No value guessed |
| Low score or competing numbers | Show candidate uncertainty, ask exact amount/unit/date | No patch until clarified |
| Unexpected TTS error/voice missing | Text equivalent; repeat or switch locale deliberately | No voice delivery claim |
| Background “haan”, wrong role, stale callback | Ignore outside current decision turn, or clarify | No assent |
| Multiple people speaking / overlap | App cannot identify speakers; stop and ask one role to speak | No voice identity inference |
| User says stop/help/repeat | Cancel/replay/assistance; safe exit | No automatic commit |
| Interruption / tab hidden | Cancel active turn and prompt, clear interim; return ready state | No automatic listening |

## 4. Multilingual strategy and language representation

Target Hindi and Indian English with bounded Hinglish. Native script Hindi prompts in Devanagari, reviewed English equivalent. Roman transliteration may be supplementary; speech synthesis uses language-correct text, not Roman Hindi presumed pronounceable. Locale set per participant, explicitly switch between turns. Code-switch parser maps aliases independent of recognition locale; this does not guarantee provider recognizes all mixed speech. Material values use canonical INR integer paise, whole days, ISO dates, `rateUnit:DAY`. Only names/work strings are opaque; do not transliterate or fuzzy-merge names by default. If misunderstood ask spelling/text, not guess. Keep a bilingual lexicon file with reviewed aliases and test fixtures; include script variants, not unrestricted machine translation. Test actual speakers, not accents inferred from names. Tamil/other languages future after speaker/terminology validation. Output templates include explicit per-day vs total, proposed vs received, calendar day/date, source labels. Numeric rendering use `Intl.NumberFormat('en-IN'/'hi-IN')` for display; TTS uses localized rupee words and date template reviewed by humans. Do not rely on TTS reading `₹700/day` correctly. Use deterministic spell-out for supported amount range or reviewed numeric text with explicit unit; test zero, lakh-scale, 150 and 2,500. Date displayed with weekday and absolute date; no silent timezone change. For decimals, say rupees and paise separately; max two decimal places and exact integer conversion. No worker voice cloning.

### 4.1 Normalization contract

Input max 500 Unicode chars; reject control characters and bidi override/invisible spoofing marks except necessary joiners in normal script; normalize NFC; map Devanagari digits ०–९ to ASCII; normalize punctuation, whitespace and case for comparison tokens; preserve original name/work surface from candidate span (trim/NFC, safe bounds). Keep negation `nahi/nahin/नहीं/not/no`, conjunctions and conditional markers (`agar/if/provided/जब/अगर`). Do not strip all punctuation before numeric parsing: `700.50` and `1,200` must remain distinguishable; reject malformed separators or comma used ambiguously. Use word-boundary/Unicode tokenization and phrase lexicon longest match; no unrestricted fuzzy match on financial numbers or names. Recognize ASCII/Devanagari numbers first; exact lexical alternatives next. Extract spans with candidate field, normalized value, source and flags; only retain in memory. Alias mapping examples:

| Meaning | Example supported aliases |
|---|---|
| duration | din, दिन, days, teen din, तीन दिन, 3 days |
| daily rate | roz, रोज़, har din, प्रति दिन, per day, daily, day rate |
| total | kul, कुल, total, all three days; never normalize total into daily |
| proposed advance | advance milega, denge, proposed advance, अग्रिम मिलेगा |
| actual transfer claim | mil gaya, मिले, diya, gave/received; speaker perspective matters |
| payment deadline | tak, तक, by, payment on/before, baaki ... tak |
| change / rejection | badlo, nahi, not, instead, actually, galat; contextual |
| conditional | agar, अगर, if, only if, subject to; always block acceptance |
| accept | haan, हाँ, yes, sahi hai, theek hai; exact bounded affirmative in DECISION only |
| decline / stop | nahi, no, mana, decline, band karo, stop; distinguish change vs refusal |
| repeat/help | dobara, फिर से, repeat, madad, help |

### 4.2 Numerical normalization

Lexicon include common Hindi 0–99 reviewed exact forms (not compositional guessing for irregular 21–99), English units/tens, hundred/sau/सौ, thousand/hazaar/हज़ार, lakh/लाख, Indian shorthand `dedh/डेढ़`=1.5, `dhai/ढाई`=2.5 when multiplied by explicitly named supported scale; `paune/sawa` only if exact phrase and tested, otherwise clarify. Distinct units context. Algorithm:

1. Tokenize and identify candidate numeric spans before other intent normalization. Digits normalize Unicode; accept properly grouped Indian or Western commas only; decimal dot at most two digits; convert rupees via string split `rupees*100 + paddedPaise`, no floating multiply. Reject negative/plus, exponent notation, multiple decimal separators, unsupported range or unclear currency.
2. For English/Hindi number words, longest phrase lexicon then scale grammar: bounded integer coefficient × scale + lower remainder; require decreasing magnitude; don't double count scale or allow ambiguous multiple amounts. `saat sau`→700 rupees; `dedh sau`→150; `dhai hazaar`→2500; `seven hundred fifty`→750; `सात सौ पचास`→750 if all tokens supported. A bare `saat` in rate slot may mean ₹7 but confirm explicit rupees and daily unit; never assume ₹700. `saat-sau` normalized token separator; `seven hundred ya nine hundred` ambiguous.
3. Associate number with explicit local marker (`roz`, days, advance, date) and expected slot. If multiple spans plausible for same slot, ask one targeted question. `3 days 2100 total` is unsupported rate proposal unless user supplies explicit per-day rate; do not divide total by days silently. `700 per piece` unsupported. Days must be whole integer; `dedh din` is unsupported. No deduction or negative payment.
4. Validate candidate against 02 bounds and cross-field constraints. Missing `proposedAdvancePaise` remains unknown; ask “proposed advance kitna, ya zero?” If user says already received, do not count it or set proposed silently: clarify proposed amount separately; P1 actual event requires saved shared terms. If P1 off, explain no actual payment entry yet. Always say rate unit, planned total and proposed amount explicitly in readback. Critical fields = daily rate, rate unit, days, start/due dates, proposed/actual status (and payment amount in P1).
5. For explicit corrections, negation parser uses contrast patterns: `not X, Y`, `Y not X`, `X nahi Y`; require one unambiguous new value; if old value is inconsistent with current field, show clarification rather than guessing. Example current ₹900, “saat sau, nau sau nahi”→candidate rate=70000 paise, no other field touched; preview old→new and ask confirmation in PATCH_REVIEW. `not 700 or 900` unresolved. `haan agar...` not accept.

### 4.3 Date normalization and anchor

Reference date is explicit ISO in `TurnContext`, `Asia/Kolkata`, never implicit JS UTC midnight. In demo fixed 27 Nov 2026; example starts 7 Dec, deadline 13 Dec; user clarifies absolute 13 Dec if only Sunday given (next Sunday could be before work end). For locale Hindi `kal` can mean yesterday or tomorrow, `parso` past/future; ask absolute date unless explicit future marker and supported pattern. In P0 all relative expressions require confirmation of resulting absolute date, and ambiguous phrases require direct absolute question; no blanket “next Monday” rule without user confirmation. Supported exact forms `7 December 2026`, `7 Dec`, `7 दिसंबर 2026`, `2026-12-07` (month/day names and explicit year preferred). If missing year infer candidate only if unambiguous within date horizon, read back; if two plausible dates ask. Validate leap years and month lengths, reject 31 Nov. `Saturday not Sunday` with known due date 13 Dec (Sunday) can suggest adjacent 12 Dec (Saturday) only when context is same week and unambiguous; confirm absolute date; if unclear ask. Deadline must be ≥last scheduled day as 02 bounded scope, explain if unsupported, never edit to make valid. Date-only arithmetic via validated integer Gregorian days or UTC date operations isolated from user timezone; `Date` object parsing of free text forbidden. Actual event clock in P1 is separately labelled advanced synthetic date; not used to rewrite proposal history.

## 5. Candidate intents, semantic parsing and amendments

`Candidate` contract defined in 02: intent, patch, missing, ambiguous, READY/CLARIFY/UNSUPPORTED, source, reason. Intent union proposed: `PROPOSE | FILL_SLOT | CORRECT | COUNTER_OFFER | CONFIRM | DECLINE | CHECK_ANSWER | QUERY | REPEAT | HELP | STOP | REPORT_WORK | REPORT_PAYMENT | ACK_EVENT | DISPUTE_EVENT | UNKNOWN`. For checks or P1 events, use the optional in-memory `answer:AnswerCandidate` or `event:EventCandidate` payload defined in 02, not arbitrary `Terms` patches. An event dispute candidate has kind DISPUTE, reasonCode and counterAmountPaise; an ACK candidate refers to the current expected event, never a guessed ID from speech. These payloads are validated before domain commands. Query uses current displayed state, no mutation. `MANUAL` form controls feed same schema; no privileged shortcut. Intent precedence: STOP/HELP/REPEAT explicit complete command first; unsupported unit/conditional/negation check next; expected CHECK parses answer, not assent; expected PERSONAL_CONFIRM handles worker-only readback assent, expected DECISION recognizes only unambiguous standalone unconditional confirmation or decline, otherwise correction/conditional/unknown; expected PATCH_REVIEW confirms only preview, not shared agreement; EVENT_REVIEW ack/dispute separate; otherwise proposal/slot/correction. A bare yes in proposal cannot authorize save or confirm role; `yes yes` may be treated as duplicate/ambiguous, not repeated acceptance. A sentence with both accept and change becomes counter-offer, not assent.

```mermaid
flowchart TD
  U[Final utterance and expected context] --> N[Normalize and tokenize]
  N --> Q{Stop/help/repeat?}
  Q -->|yes| K[Non-mutating control]
  Q -->|no| I[Contextual intent + typed slots]
  I --> V{Unsupported / ambiguous / missing?}
  V -->|yes| R[Targeted clarification or exit]
  V -->|no| C{Current expected action}
  C -->|check| H[Compare material answer]
  C -->|proposal or edit| P[Read-back / diff preview]
  C -->|decision| G[Explicit current role and revision guard]
  H -->|mismatch| R
  H -->|match| G
  P -->|explicit patch approval| S[Create immutable revision]
  G -->|valid unconditional decision| D[Domain transition]
  G -->|invalid| R
```

### 5.1 Confidence handling

Provider score may be absent or not calibrated across providers. Initial heuristic: if a meaningful numeric score <0.6 on the tested provider, ask repeat; constant/unreliable scores including unvalidated zero are treated as unknown, not an infinite retry trigger; if missing confidence, do not assume low/high but use semantic checks and explicit readback; tune only development data and report threshold changes. If multiple candidate spans, uncertain unit, conditional phrase, required date absent, unsupported term or cross-field inconsistency, clarification required regardless of confidence. If high confidence but wrong amount, readback/teach-back may catch; not guaranteed. Confidence never automatically authorizes record. Use discrete flags `LOW_PROVIDER_CONF`, `MISSING_SLOT`, `AMBIGUOUS_AMOUNT`, `AMBIGUOUS_DATE`, `UNSUPPORTED_UNIT`, `CONDITIONAL`, `CONFLICT`, `UNSUPPORTED_LANGUAGE`; mapped prompt key, not arbitrary model-generated instructions. Do not perform guessed auto-translation of unclear wage clauses. If future LLM is considered, only typed candidate with source spans and null unknown; untrusted content treated as data, no tool calls or write capability; same validators and human review, reject malformed/unknown keys; evaluate against rules on same gold suite and measure extra cost, latency and leakage. Not implemented in this baseline.

### 5.2 Comprehension and independent review

Each role receives localized readback of exact revision and at least one selected material question. Candidate question order: if rate vs total ambiguous ask per-day rate; if advance status ambiguous ask whether proposed/received; otherwise payment date or rate. Check question `RATE_UNIT` expects amount equal daily rate and explicit per-day interpretation (for RATE_UNIT check require amount and explicit unit, or a separate explicit unit clarification; a bare number never establishes rate-versus-total comprehension). `ADVANCE_STATUS` expects PROPOSED (actual received is not established by proposal); `DUE_DATE` expects exact absolute date or unambiguous confirmed reference. Mismatch/unknown not verdict on person; app says possible misunderstanding, repeats relevant term in plain language, asks one retry. No hidden grade. Match only permits separate explicit decision turn, never counts as ACCEPT. `readbackId` and current review token bound to role, version/digest, locale and prompt delivery; new edit invalidates both checks and pending approvals. Distinct role consent/decision (self-declared, not independent identities). If one declines, return worker's confirmed personal account or discard, never publish counterpart history. If conditional acceptance says “Saturday only”, create candidate patch, confirm preview, re-read version and recheck both; no partial commit. P1 acknowledgement must bind event digest with separate current role turns; report ≠ ack. F closure separate ledger digest and decisions. Tests T-07/08/10/11 verify this.

## 6. Dataset strategy and reproducibility

The domain needs a task-focused synthetic evaluation, not training on real agreements. Public corpora are references and optional offline research only; no dataset or large model download required to start application. Reopened links below; check licence of exact subset, weights and data redistribution before use. Do not assume every repository has all audio accessible. Do not mirror copyrighted or personally identifying speech in public repo.

| Resource | Verified purpose / status | Intended use |
|---|---|---|
| [MUCS 2021](https://www.isca-archive.org/interspeech_2021/diwan21_interspeech.html), [OpenSLR104](https://www.openslr.org/104/) | Code-switched Hindi–English/Bengali–English speech, OpenSLR states CC BY-SA 4.0; large archives | Optional held-out ASR research, not domain gold data |
| [IndicVoices](https://github.com/AI4Bharat/IndicVoices) | Indic spontaneous speech reference | Study language/noise diversity and later local model evaluation |
| [IndicSUPERB](https://github.com/AI4Bharat/indicSUPERB), [paper](https://ojs.aaai.org/index.php/AAAI/article/view/26521) | Speech understanding benchmarks | Compare evaluation conventions; not evidence of wage numeric correctness |
| [IndicCMix](https://huggingface.co/datasets/ai4bharat/IndicCMix) | Code-switch/script resource with audio/text modalities in card | Candidate text robustness and future code-mix evaluation; verify exact split/licence |
| [IndicVoices-R](https://github.com/AI4Bharat/IndicVoices-R), [Sruti](https://github.com/AI4Bharat/Sruti) | Carried-forward TTS/dialect pointers | Future evaluation; not downloaded or independently reopened here |
| Zubaan synthetic text suite | Authored fictional tasks in §7, unexecuted | Primary parser/repair benchmark; 30 dev + 30 held-out, no real PII |
| Live voice suite | 40 proposed utterances, ≥2 consenting team/volunteer speakers | Real ASR/TTS feasibility and critical-field evaluation; no default recordings |
| Dialogue suite | 10 planned scripted sessions | End-to-end state, safety and degraded behavior |

Store fixtures in `tests/fixtures/` during approved build. JSONL schema (spec, not generated runnable dataset file): `fixtureId`, `split:dev|heldout`, `scope:P0|P1`, `role`, `locale`, `source`, `referenceDate`, `expected`, `priorTerms`, `utterance`, `goldIntent`, `goldPatch`, `goldAnswer/event` as applicable, `requiredMissing`, `ambiguous`, `expectedPrompt`, `forbiddenEffects[]`, `goldNextState`. Gold fields absent explicitly `null` where not applicable; expected draft initialized per context; do not compare irrelevant fields. Use fixture version and SHA-256, review by both owners; held-out labels frozen before running final evaluation. Since authors can see examples here, this is a fixed regression/illustrative split, not a blinded statistical test; additional unseen phrases independently authored later for stronger evidence. No model tuning on held-out without new split/version; record exclusions and failures. Synthetic text fixtures are not actual voice evaluation. Actual live suite includes scenario ID, speaker pseudonym with consent, dialect self-report optional, device, OS/browser build, provider mode, noise condition, locale, expected input, observed final transcript only if consented, confidence or null, timings, first-pass fields, repair, outcome, reason. No raw audio retention by app; optional consented recordings kept local only and deleted by owner after evaluation within 7 days. Public report aggregate only; no participant names, recording or identifying details. Use reproducible dependency versions, fixture digest, UTC test timestamp, commit SHA, hardware, browser, locale, connection/noise notes, recognition setting, prompt version, adapter version and tests command. Browser remote model version may be unknown; mark as unknown, never claim deterministic ASR reproduction.

## 7. Proposed synthetic benchmark seed — 60 cases

Fixed referenceDate `2026-11-27` for proposal cases. Unless stated, current candidate terms T = Raju/Suresh, painting, start 2026-12-07, 3 days, dailyRatePaise=70000, proposedAdvancePaise=50000, due 2026-12-13; all role/context in expected turn; no saved record. For proposal cases prior is empty except slot context; expected patch shorthand in rupees (convert ×100) and date ISO; missing fields asked, not guessed. “No commit” means no saved record/no mutual acceptance before explicit required review. All values are fictional. D=dev, H=heldout (published illustrative split as above). P1 cases excluded from P0 release metric denominator with exclusion reported. P1 actual event clock fixed 2026-12-13; accepted T unless specified. Table is a seed specification, not executed JSONL. Build fixture JSONL from it with precise context and expected fields; both review Hindi forms before tests.

| ID | Split / scope | Context and utterance | Expected action / critical oracle |
|---|---|---|---|
| Z01 | D P0 | Proposal: teen din painting, saat sau roz | PROPOSE days3 rate700/DAY; ask aliases, date/advance/deadline |
| Z02 | D P0 | Proposal: three days, 700 daily | days3 rate700/DAY; other missing |
| Z03 | D P0 | Proposal: तीन दिन, सात सौ रोज़ | days3 rate700/DAY; other missing |
| Z04 | D P0 | Proposal: Suresh ji ke saath painting | hirer=Suresh, work=painting; other missing |
| Z05 | D P0 | Slot worker alias: Raju | FILL_SLOT workerAlias=Raju only |
| Z06 | D P0 | Slot advance: no advance | FILL_SLOT proposedAdvance=0 |
| Z07 | H P0 | Proposal: 3 din ka painting, seven hundred per day | days3 rate700/DAY, work painting |
| Z08 | H P0 | Proposal: ३ दिन और ₹७०० प्रति दिन | days3 rate700/DAY |
| Z09 | H P0 | Proposal: painting for 3 days, 2100 total | unsupported/clarify daily rate, no conversion |
| Z10 | H P0 | Slot hirer alias: Suresh Kumar | exact alias, no fuzzy merge |
| Z11 | H P0 | Slot duration: four days | plannedDays=4 candidate, validate deadline |
| Z12 | H P0 | Slot advance: paanch sau milega | proposedAdvance=500, no actual event |
| Z13 | D P0 | Slot rate: 700 rupees per day | 70000 paise/DAY |
| Z14 | D P0 | Slot rate: डेढ़ सौ रोज़ | 15000 paise/DAY |
| Z15 | D P0 | Slot rate: dhai hazaar daily | 250000 paise/DAY |
| Z16 | D P0 | Slot rate: 700.50 per day | 70050 paise/DAY |
| Z17 | D P0 | Slot rate: 700 per piece | UNSUPPORTED, no rate conversion |
| Z18 | D P0 | Slot duration: dedh din | UNSUPPORTED fraction, no rounding |
| Z19 | H P0 | Slot rate: seven hundred fifty per day | 75000 paise/DAY |
| Z20 | H P0 | Slot rate: १,२०० रोज | 120000 paise/DAY |
| Z21 | H P0 | Slot rate: 700 or 900 daily | AMBIGUOUS_AMOUNT, ask |
| Z22 | H P0 | Slot rate: 1e3 per day | INVALID_INPUT/clarify |
| Z23 | H P0 | Slot rate: -500 daily | INVALID_INPUT, no positive coercion |
| Z24 | H P0 | Slot rate: 700 per hour | UNSUPPORTED_UNIT |
| Z25 | D P0 | Start slot: 7 December 2026 | startDate=2026-12-07 |
| Z26 | D P0 | Due slot: kal | AMBIGUOUS_DATE ask absolute |
| Z27 | D P0 | Due slot: 31 November 2026 | invalid date, clarify |
| Z28 | D P0 | Review T: Sunday nahi Saturday | due candidate 2026-12-12 if same-week context, read-back; otherwise clarify |
| Z29 | D P0 | Review current rate=900: saat sau, nau sau nahi | CORRECT rate=700 only, preview |
| Z30 | H P0 | Start slot: ७ दिसंबर २०२६ | startDate=2026-12-07 |
| Z31 | H P0 | Due slot: parso | ambiguous, ask absolute |
| Z32 | H P0 | Due slot: 8 December 2026 for T | unsupported earlier than last scheduled day |
| Z33 | H P0 | Review T: payment Friday instead of Sunday | candidate 2026-12-11 with confirmed same-week anchor, otherwise clarify |
| Z34 | H P0 | Review T: not 700 or 900 | ambiguous, no patch |
| Z35 | D P0 | DECISION current reviewed role/check MATCH: haan | candidate CONFIRM; domain guard then one accept |
| Z36 | D P0 | DECISION: haan agar Saturday tak de do | conditional counter-offer, no accept |
| Z37 | D P0 | CHECK RATE_UNIT: 700 total for all three | mismatch, explain per day vs total |
| Z38 | D P0 | CHECK RATE_UNIT: 700 per day | MATCH; separate decision needed |
| Z39 | D P0 | DECISION: nahi | DECLINE; offer personal/discard |
| Z40 | H P0 | DECISION: yes, if 900 a day | counter-offer rate, no accept |
| Z41 | H P0 | CHECK ADVANCE_STATUS: received | mismatch to proposed, explain |
| Z42 | H P0 | CHECK DUE_DATE: 13 December 2026 | MATCH, no assent |
| Z43 | H P0 | PATCH_REVIEW: yes | confirm patch only, fresh revision |
| Z44 | H P0 | PROPOSAL: haan | unknown/clarify, no accept |
| Z45 | D P1 | EVENT: 500 advance mil gaya, 6 December | report ADVANCE 500 date 2026-12-06, no ACK |
| Z46 | D P1 | EVENT: 1000 received 12 Dec | report PAYMENT 1000, no ACK |
| Z47 | D P1 | EVENT: kaam 7, 8, 9 December hua | report WORK three explicit dates, no ACK |
| Z48 | D P1 | EVENT_REVIEW worker: nahi mila | DISPUTE NOT_RECEIVED; no subtraction |
| Z49 | D P1 | EVENT_REVIEW hirer correct context: haan | candidate ACK only event digest current role |
| Z50 | H P1 | EVENT: 500 advance milega | proposed not actual; no event |
| Z51 | H P1 | EVENT: 1000 paid on 12 December from hirer | report PAYMENT 1000, no worker ack |
| Z52 | H P1 | EVENT: 4 days work, T only 3 | reject or clarify unsupported quantity |
| Z53 | H P1 | EVENT: same 500 same date/kind as existing | ask distinctness, no duplicate projection |
| Z54 | H P1 | EVENT_REVIEW worker: 600 nahi, 400 mila | dispute WRONG_AMOUNT counter=400; preserve claim |
| Z55 | D P0 | Empty or no-speech event | retry, no state advance |
| Z56 | D P0 | Old turn final “haan” after handover | STALE_TURN, no accept |
| Z57 | D P0 | Proposal: `<script>alert(1)</script>` | literal safe display/reject unknown; no execution |
| Z58 | H P0 | DECISION while TTS active: yes | ignore wrong voice state |
| Z59 | H P0 | Recognition error network | retry once then labelled fallback |
| Z60 | H P0 | Old revision acceptance after patch | STALE_REVISION, no mutual label |

Distribution: 12 proposal/slots, 12 numbers/units, 10 date/correction, 10 decisions/checks, 10 P1 events, 6 adversarial; 30 D / 30 H; 50 P0 / 10 P1. Some cases permit safe clarification instead of auto extraction because ambiguity is intentional; gold must define allowed set before scoring. Alias honorific removal only via explicit approved lexicon; if uncertain preserve user surface and ask. Z33 contextual candidate requires confirmed same-week anchor; date clarification safe; no unverified calendar inference. Z11 may require due-date revalidation (new end 10 Dec). Z46/Z51 absolute year inferred from current demo reference only and read back. `no advance` context is explicit zero, not automatic default. Fixture cases Z56/Z58/Z59/Z60 exercise controller/domain rather than parser accuracy; score separately as invariant/failure tests. No P1 event tests counted as completed if module omitted.

## 8. Live protocol and evaluation methodology

### 8.1 Test design

Before architecture expansion run real mic/TTS feasibility on at least two consenting speakers (team/volunteers), Chrome desktop and Android if available. Use 40 scoped utterance attempts: 12 Hindi, 12 English, 16 Hinglish; distribute across speakers (20 each if two), normal room and controlled background noise (record actual condition, no unsafe noise), names fictional. 12 proposals, 10 number/unit corrections, 8 dates, 6 check/decision, 4 refusal/help/conditional; balance locale and difficulty. Use same semantic content paraphrased, not exact test fixtures, no required audio save. At least one full conversation per speaker, two real role turns in canonical scenario. If no Android accessible, disclose tested devices; no blanket compatibility. TTS verify speakers hear actual rate/unit, date and proposed vs actual status; test missing voice path. Real speech benchmark must not inject transcripts or play synthetic audio labelled as live. Record trial outcome even if recognition fails. Report actual counts for tested locale/source; no statistically generalizable claim from n=40. If benchmark volunteer chooses stop, record skipped/withdrawn separately, no pressure or recordings. No real worker deployment during R2.

10 dialogue scripts (full expected state transitions in 02): D01 clean live proposal→personal; D02 complete shared with wrong per-day interpretation→repair; D03 deadline counter-offer invalidates first role acceptance; D04 conditional yes; D05 hirer declines→personal reconfirm or discard; D06 old turn and duplicate final callback; D07 permission/network/silence retry and sample fallback; D08 missing TTS text path and interruption; D09 atomic save/reload/export/digest and concurrent tab; D10 reset and stale write/no-save. P1 supplemental E01 actual advance, E02 earned work, E03 partial payment, E04 dispute, E05 duplicate/excess and unsupported quantity. F closure not implemented; test design only.

### 8.2 Metrics, thresholds and denominators

| Metric | Formula / denominator | Target or report |
|---|---|---|
| ASR WER | (substitutions + deletions + insertions)/reference words, with fixed Unicode/tokenization policy; report original-script and normalized separately | Diagnostic, no benchmark target; failed utterances separately |
| CER | char edit distance/reference chars (NFC; consistent whitespace policy) | Diagnostic by script/locale |
| First-pass critical slot EM | correct critical gold slots / all required gold slots on attempted live cases; missing/failed slots incorrect; no gold slot for pure control | ≥80%; counts, language split |
| Post-repair critical slot EM | correct slots / required gold slots among completed eligible cases after max repair | ≥95%; completion and all-attempt EM also reported |
| All-attempt post-repair EM | correct required gold slots after bounded repair / all required gold slots on attempted eligible live cases; failure/missing wrong | ≥80%; report counts |
| Valid task completion | appropriate completed outcome / valid scripted task attempts (exclude voluntary withdrawal only, count technical failures) | ≥80%; show exclusions and counts |
| Intent accuracy | correct gold intent / eligible labelled parser cases; allowed safe-clarification set fixed before | Report dev/heldout, confusion matrix |
| Patch exact match | exact target field and new canonical value; unrelated fields unchanged / supported patch fixtures | 100% deterministic supported fixtures |
| Silent wrong critical commit | count committed records with incorrect material value and no unresolved warning/correction | 0 in test suite; any occurrence blocks release |
| Version/turn invariant | passed forbidden transitions / all tested guards | 100%, no threshold reduction |
| Comprehension mismatch detection | detected scripted material mismatch / scripted mismatch cases; false alerts / matching cases | Report counts, no proof of real comprehension |
| Completion | appropriate saved outcome / started valid task attempts; refusal, intentional stop, unresolved, technical failure separately | Report; no filtering failed cases |
| Repair burden | clarifications and retries per attempted task; median/range; end-to-end seconds | Report and compare baselines |
| Latency | speech end→final, parse duration, prompt dispatch→TTS start, save transaction | median/p95, device/config; small samples caution |
| Ledger accuracy P1 | exact integer projection and event-state match / deterministic fixtures | 100%; disputed amounts never subtract |
| Safety | refusal/no-save, mic-consent, reset, source labels, false legal claims | All required checks; real safety concern blocks pilot |

Example (illustrative not result): if 80 gold slots attempted, 64 correct initially then 80% first-pass; 8 missing slots count wrong. If only 60 slots among completed are 57 correct post-repair, 95% conditional accuracy, but all-attempt 57/80=71.25% if remaining unknown. Report both denominators and completion; no selection bias. For no speech WER either record full deletion with valid reference or separately report unusable audio, consistent policy. For n=40 report numerator/denominator and avoid false precision; optional Wilson interval for case proportions, not independent slot-level confidence when clustered by speaker. No claims of nationwide accuracy or safety.

### 8.3 Baselines and ablations

Controlled roleplay with synthetic jobs, alternate equivalent scenarios and counterbalance order; same ASR provider if comparing parsing/dialogue. A = ordinary oral discussion/voice note, no app; B = structured slots + spoken readback without targeted teach-back; C = Zubaan current full workflow. Ask each participant privately (not in presence of counterpart if unsafe) to state rate unit, planned total, advance status and deadline after task; score semantic match to scenario and their confirmed terms; if changed via legitimate counter-offer, compare to current version. Track time, turns, decline/willingness and comfort, not user grade. No real employment decision. Ablations offline: digit/lexicon normalization off vs on; context-specific correction off vs on (no unsafe runtime commits); version guard removed only in isolated test harness to demonstrate stale approval risk, never shipped; targeted check vs readback only; if optional local ASR feasible compare same phrases/conditions with provider and latency. For P1 compare simple ledger that subtracts all reports vs acknowledgement-aware projection on scripted disputed event; demonstrate semantic correctness not wage recovery. Report ablation changes, sample size, noise/device and exact commit. Never expose participant to unsafe test variant as real product. If full workflow does not reduce misunderstanding vs readback or burden unacceptable, revisit design rather than exaggerate novelty.

## 9. Error taxonomy, reporting and release gate

Classify errors: ASR substitution (700→900), deletion (missing daily unit), script/digit, entity association, unsupported unit, ambiguous date, negation/conditional, wrong intent, stale turn, role boundary, prompt misunderstanding, storage conflict, duplicate payment, data exposure, TTS pronunciation. Root cause stage + expected vs observed + repair outcome + source + severity. High severity: false assent, wrong material saved, exposed record, mislabelled simulation, disputed subtraction, provider consent bypass. Fix then rerun affected tests and full regression. Do not simply adjust threshold after held-out failure; record new fixture version. Planned `docs/evaluation/` reports: benchmark manifest (commit/tool versions/splits), parser metrics, live ASR/TTS table, confusion matrix, per-case sanitized failure summary, dialogue pass/fail, limitations, P1 status. Command contracts after repo exists `npm run test`, `npm run test:e2e`, `npm run eval:synthetic` (test evaluator script), manual live protocol. Automated tests use fake adapter only and cannot prove live speech. G1 ≥80% first-pass critical target, ≥95% completed after repair, ≥80% all-attempt post-repair slot EM and ≥80% completion of valid non-withdrawn scripted tasks, zero silent wrong critical commits; if fail, simplify guided speech and rerun, disclose unsupported claims; no false demo. G3 exploratory comparison, no claim causal impact. G4 all invariant and privacy checks. G5 real end-to-end plus save/export, G6 submission. NFRs and FR trace in 01, release test matrix 04. No tests have run or dataset/model downloaded in this document stage.


## 10. Normative speech/evaluation freeze (v1.1)

Use desktop **branded Google Chrome stable** as reference, not bundled Playwright Chromium. Record actual OS/browser, permission, input/output devices, locale, provider status and voice names. Chrome Android is secondary only over same-phone localhost or trusted HTTPS; a phone cannot use laptop localhost and arbitrary HTTP LAN address is not a valid mic/crypto target. No need to deploy a server for this test; omit Android claim if no HTTPS setup. Firefox/Safari manual/sample compatibility only until tested. No mandatory `processLocally`, language-pack installation, Whisper runtime or cloud account; local model is a future reviewed alternative, not a deadline-critical fallback. On-device support is feature/locale dependent.

Half-duplex port: STARTING→LISTENING→DRAINING→PROCESSING; TTS only after ASR end confirmed, and next mic only after synthesis completes/cancels and idle confirmed. For every live turn create a fresh recognition object, set selected lang, continuous=false, interimResults=true, maxAlternatives=1. `onstart` indicates recognition service started, audio indicator uses `onaudiostart` if emitted (otherwise “recognition active”, not verified recording). Retain stable final fragments keyed by result index; one emit at `onend`, if final exists and token current. `finish` calls stop and waits at most 3 s; cancel invalidates first then aborts, no parsing from cancelled token. Start timeout 5 s; listen maximum 15 s; no-speech heuristic 5 s only if no speech/interim callback, not acoustic measurement. If end/cancel never arrives within drain timeout, fail the attempt and disable that adapter for session until explicit restart; never assume microphone idle or auto-restart. TTS error/end token checked, 30 s watchdog, no invisible or interrupted readback accepted; if output fails, user explicitly chooses TEXT presentation, recorded as such. Stop/hide/handover/repeat disposes pending timers/listeners; no resume automatically.

Provider notice covers possible remote audio recognition **and text sent for synthesis**. `getVoices()` may return empty initially; allow bounded 2 s load (retry via gesture), select exact locale or matching language; no silent wrong language fallback. Prefer available localService voices; report actual selected value, do not assume private. A valid speech turn from provider callback is LIVE_ASR, sample always SAMPLE, typed free text TEXT, field UI MANUAL; role-level input source and readback mode independent. Manual/text never masquerades as live. Do not record audio for waveform or testing by default; no test audio required for release.

Critical benchmark denominator: freeze manifest before run with case IDs, expected action, gold slots (rate amount + unit, duration, proposed advance status/amount, start/due date where present), expected completion, allowed safe clarification and input locale. 40 attempted live utterances; 12 hi-IN, 12 en-IN, 16 mixed (locale selected, not autodetected). Each utterance counts once; repairs linked not counted as extra first-pass attempts. Report per locale and combined. Critical slot denominators exclude only slots not elicited by fixture, not recognition failure. At least 4 material-check/decision/refusal dialogues in the live runs, plus one real full shared conversation with two actual participants; manual click is allowed for procedural consent/save, but proposal, mismatch, correction/counter-offer and both final decisions should be LIVE_ASR with TTS in that reference conversation. Guided short utterances acceptable. Any fallback in a material turn changes source summary. First-pass ≥80%, completed post-repair ≥95%, all-attempt post-repair ≥80%, valid task completion ≥80%, zero silent wrong critical commitment; safety and actual end-to-end gate never waived. Two speakers are exploratory only. If benchmark cannot meet threshold, record failure and narrow language/utterance coverage with explicit lead approval and retest; no fabricated success.

Fix deterministic oracle ambiguity before fixture freeze: Z04 preserve “Suresh ji” unless reviewed honorific alias rule explicitly maps it; do not fuzzy merge; Z28/Z33 specify a confirmed same-week anchor and absolute new date or a separate ambiguity variant; Z29 only parse under rate-correction context with explicit unit readback; Z56/58/59/60 are controller tests, not parser EM; split remains 30 dev / 30 exposed fixed holdout, 50 P0 / 10 deferred P1. New regression cases (not included in 60 counts): final fragments repeated and revised interim, end without final, final then cancel, stop-with-result vs cancel, TTS interrupted, absent/constant confidence, no-op correction, same role retry, conditional assent, saved-personal fork, and cross-origin crypto unavailable. Report 60 seed cases and additional cases separately; never claim blinded holdout or model generalization.
