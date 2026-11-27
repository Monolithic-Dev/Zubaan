# Phase 04 threat review

Status: `IN_PROGRESS` — implementation evidence is partial and requires review.

| Threat | Control implemented or retained | Residual risk |
|---|---|---|
| Stale voice/provider callback | Phase 01 generation and turn fencing; Phase 03 input context check | Live dialogue integration still needs physical smoke |
| Tampered local record/export | Phase 02 revision digests; Phase 04 canonical snapshot verification | A device owner can rewrite records and recompute hashes |
| XSS/hostile record text | React text rendering, bounded validation, CSP, no HTML rendering | Dependency vulnerabilities remain supply-chain risk |
| Shared-device exposure | Explicit consent, self-declared roles, personal/discard path | No secure vault, identity proof, or coercion protection |
| Storage loss/race | IndexedDB epoch/version boundary and typed errors | Browser eviction and device loss remain possible |
| Provider leakage | Consent notice covers microphone audio and TTS text; no app retention | External provider retention is outside app control |
| DoS/resource exhaustion | Input, record, revision, and export byte bounds | Browser/provider outage remains possible |

No API, auth, ledger, raw audio, real worker data, telemetry, or remote sharing is introduced. This is an engineering review, not a production security certification.
