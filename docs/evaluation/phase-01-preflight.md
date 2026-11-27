# Phase 01 physical voice preflight

Status: **NOT_RUN**. No physical microphone, speaker audibility check, or second consenting speaker was available through this coding session. No sample or automated mock is counted as live microphone evidence. Use [the protocol](../../tests/live-protocol.md) on the built Docker origin. Record only case IDs and coarse fact/error outcomes; never commit actual captured transcripts or audio.

Environment: desktop Chrome version **unknown**; OS/browser mic permission **not checked**; provider and actual voices **unknown**. Run ID: `docker-reference` pending. The canonical `localhost:8080` is currently occupied by an unrelated Spark container; free it before the reference run.

| Case | Speaker | Locale | Source | Started | Final | All facts intact | Error | Elapsed ms |
|---|---|---|---|---|---|---|---|---|
| P01-L01 | A | hi-IN | LIVE_ASR | NOT_RUN | NOT_RUN | NOT_RUN | — | unknown |
| P01-L02 | B | hi-IN | LIVE_ASR | NOT_RUN | NOT_RUN | NOT_RUN | — | unknown |
| P01-L03 | A | hi-IN | LIVE_ASR | NOT_RUN | NOT_RUN | NOT_RUN | — | unknown |
| P01-L04 | B | hi-IN | LIVE_ASR | NOT_RUN | NOT_RUN | NOT_RUN | — | unknown |
| P01-L05 | A | en-IN | LIVE_ASR | NOT_RUN | NOT_RUN | NOT_RUN | — | unknown |
| P01-L06 | B | en-IN | LIVE_ASR | NOT_RUN | NOT_RUN | NOT_RUN | — | unknown |
| P01-L07 | A | en-IN | LIVE_ASR | NOT_RUN | NOT_RUN | NOT_RUN | — | unknown |
| P01-L08 | B | en-IN | LIVE_ASR | NOT_RUN | NOT_RUN | NOT_RUN | — | unknown |
| P01-L09 | A | hi-IN | LIVE_ASR | NOT_RUN | NOT_RUN | NOT_RUN | — | unknown |
| P01-L10 | B | hi-IN | LIVE_ASR | NOT_RUN | NOT_RUN | NOT_RUN | — | unknown |
| P01-L11 | A | en-IN | LIVE_ASR | NOT_RUN | NOT_RUN | NOT_RUN | — | unknown |
| P01-L12 | B | hi-IN | LIVE_ASR | NOT_RUN | NOT_RUN | NOT_RUN | — | unknown |

First-pass totals: 0/0 attempted, 0/0 scored. Hindi 0/0, English 0/0, mixed 0/0. These denominators mean **no result**, not 100% or 0% accuracy.

| TTS locale requested | Actual voice/lang/localService | Audible | Understood | Elapsed ms |
|---|---|---|---|---|
| hi-IN | unknown | NOT_RUN | NOT_RUN | unknown |
| en-IN | unknown | NOT_RUN | NOT_RUN | unknown |

Consent, cancellation, denial, hidden tab, no overlap, warm load, and same-origin provider checks also remain **NOT_RUN** on the physical reference environment. The final 40-attempt G1 benchmark remains separate and **NOT_RUN**.
