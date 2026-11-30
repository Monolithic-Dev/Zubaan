# Three-minute demo script (rehearsal plan only)

**Status:** Draft; no recording or successful live-voice rehearsal is claimed.
**Target:** <=180 seconds.
**Data:** Fictional names and terms only.
**Setup:** Exact candidate build in branded desktop Chrome, two consenting participants, mic and speaker checked before recording.

| Time | Show and say | Evidence shown |
|---|---|---|
| 0:00–0:20 | “Zubaan helps informal workers and contractors agree on work and wages using voice. Built local-first for Bharat with zero cloud database dependency.” | Landing page, vernacular branding, keyless startup |
| 0:20–0:45 | Worker speaks in Hindi: “तीन दिन पेंटिंग, सात सौ रुपये रोज़, पाँच सौ पेशगी।” Show live transcript and bounded deterministic parsing. Tap “📚 शब्दावली” to hear Hindi audio explainer for *Dihadi* and *Peshgi*. | Real speech recognition, bounded parser, vernacular cognitive scaffolding with audio TTS |
| 0:45–1:15 | Review extracted terms: daily rate ₹700/day, planned total ₹2,100, proposed advance ₹500. Demonstrate the rate-vs-total teach-back check preventing misunderstandings. | Explicit clarification, amount & unit comprehension repair |
| 1:15–1:55 | Tap “📱 Show QR to Hirer” — pure SVG QR code appears. Second participant points their phone camera, opening `/app/verify` directly with cryptographic SHA-256 digest check and offline verification. | Zero-dependency pure-TS QR handoff, air-gapped cross-device verification |
| 1:55–2:30 | Show the ₹500 advance as proposed, enter a recipient VPA only after independently confirming it, and demonstrate the optional `upi://pay` intent without claiming that a transfer occurred. | User-entered UPI intent only; recipient and payment are not verified |
| 2:30–3:00 | Confirm terms, save to local IndexedDB, and verify snapshot export digest. Emphasize: no cloud tracking, local-first privacy, completely free for Bharat’s workforce. | Digest verification, local persistence, closing summary |

## Stop conditions

Stop if the product does not show a genuine live transcript/source, a term is silently wrong, either person declines, or the actual flow cannot finish in time. Do not substitute a sample in the live segment, splice a transcript, or script participant decisions. If live speech fails, the recording must either show that failure transparently or be rescheduled; a separate typed/sample demo must label that input mode clearly. Rehearse until the measured duration is <=180 seconds and compare the recording against the exact final candidate SHA.
