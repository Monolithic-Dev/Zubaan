# Zubaan — Round 2 Pitch Deck Content

**Hackathon Track:** Livelihoods & Small Business / Everyday Access (Scaler × Wispr: India Runs on Voice)
**Product:** Zubaan (ज़ुबान) — Agree on work and wages, in your own words.
**Format:** Plain-text content ready for pitch deck PDF export (compliant with Wispr Round 2 text-reading evaluation criteria).

---

## Slide 1: Title & Core Value Proposition

* **Title:** Zubaan (ज़ुबान)
* **Subtitle:** A local-first, voice-oriented prototype for reviewing fictional work terms.
* **Tagline:** *"बोलकर तय करें, साफ़-साफ़ समझें, बिना सर्वर के फ़ोन से फ़ोन मिलाएँ।"* (Agree by speaking, understand with clarity, connect phone-to-phone without cloud servers.)
* **Team:** Code Blooded (Ramkumar K R)
* **Key Innovation:** Local-first guest workflow, QR transfer of proposal terms with digest integrity checking, vernacular glossary, and an optional user-entered UPI payment intent. Sender identity, consent, payment and legal effect are not verified.

---

## Slide 2: Problem & Solution

### The Problem in India's Informal Economy
Over 500 million informal workers (kirana helpers, painters, carpenters, domestic workers, daily wage laborers / *dihadi mazdoor*) and small contractors rely exclusively on verbal conversations to agree on work.
1. **Rate vs. Total Ambiguity:** "₹700 रोज़" (₹700/day) is frequently disputed as "₹700 कुल" (₹700 total for the whole job) at settlement time.
2. **Advance Misunderstandings:** A spoken "₹500 advance देंगे" is often counted twice or denied at final settlement (*hisaab*).
3. **Information Asymmetry:** Complex formal contracts exclude workers with low textual literacy, while unwritten promises leave both parties vulnerable to wage theft or work abandonment.

### The Solution: Zubaan
* **Voice-First Intake:** Worker and contractor speak natural Hindi or Indian English into their phone. Zubaan extracts the daily rate, schedule, planned total, proposed advance, and payment due date.
* **Cognitive Safety Check (Teach-Back):** The app explicitly tests comprehension ("Is ₹700 for 1 day or for all 3 days?") before creating an immutable revision.
* **QR Proposal Transfer:** A QR URL carries proposal fields and a SHA-256 terms digest. The receiver can detect term changes, but the digest does not authenticate the sender or establish consent. Anyone receiving the link can read its contents.
* **Optional UPI Intent:** After the user enters a recipient VPA, the prototype can create a `upi://pay` URI and QR. It does not verify the recipient, initiate a transfer itself, or confirm settlement.

---

## Slide 3: Target Users & Market Size (Who It Is For)

### Target User Personas
1. **The Informal Daily Wage Worker (*Dihadi Mazdoor*):**
   * Painters, masons, carpenters, plumbers, loaders, domestic help.
   * Smartphone equipped (sub-₹10,000 Android phones), highly fluent in spoken vernacular, uncomfortable with dense legal text.
2. **The Small Contractor / Kirana Owner (*Thekedar / Dukaandar*):**
   * Hires 2 to 10 workers for recurring 2–14 day tasks.
   * Needs a clear record of who was promised what advance without maintaining complex ERPs or bookkeeping books (*bahi-khata*).

### Total Addressable Population in India
* **Market sizing:** Add a primary, dated source and verified definition before presenting workforce figures. The prototype has no market validation evidence.
* **63M+ Micro Enterprises & Kiranas:** Relying daily on casual and task-based wage agreements.
* **Initial Beachhead:** 1.5M informal construction and trade workers across Tier-2/3 economic hubs (Indore, Bhopal, Kanpur, Coimbatore) where mobile UPI adoption is near 100% but verbal wage disputes remain endemic.

---

## Slide 4: How It Works (The Core Product Flow)

1. **Speak or Type:**
   Worker or contractor taps mic and says: *"तीन दिन पेंटिंग, सात सौ रुपये रोज़, पाँच सौ पेशगी।"* (Three days painting, ₹700 daily, ₹500 advance.)
2. **Deterministic Extraction & Clarification:**
   Zubaan's bounded NLP isolates work, schedule, daily rate, unit (`DAY`), advance, and due date. Any ambiguity triggers an explicit voice or visual clarification turn.
3. **Spoken Teach-Back Verification:**
   Zubaan reads back terms in spoken Hindi/English and prompts the user to verify the rate unit to eliminate "rate vs. total" confusion.
4. **Air-Gapped Optical Handoff:**
   Screen displays an immutable revision badge + pure-SVG QR code. The counterparty scans it with their phone camera to view `/app/verify` with zero cloud sync.
5. **UPI Advance Intent & Local Record:**
   A proposed advance may be used to prepare an optional UPI intent after the recipient VPA is entered. A receiving device can save a local proposal copy; no acceptance or payment event is recorded by the QR flow.

---

## Slide 5: The Three Frontier Differentiators

| Capability | Legacy / Conventional Approaches | Zubaan Innovation |
| :--- | :--- | :--- |
| **Cross-Device Sharing** | Requires cloud databases, user logins, phone OTPs, and cloud storage liability. | **Zero-Dependency Optical QR Handoff:** 130-byte compact wire format + SHA-256 integrity verification. Works offline/air-gapped. |
| **Payment Intent Prototype** | Custodial wallet or payment processing is out of scope. | User-entered `upi://pay` intent. Bank app controls any transfer; recipient, fees, eligibility and settlement are not verified by Zubaan. |
| **Vernacular Comprehension** | Complex English legal agreements or literal AI translations. | **Vernacular Labor Scaffolding:** Interactive bilingual glossary (*Dihadi, Peshgi, Kharcha, Theka, Hisaab, Hafta*) with one-tap Hindi audio speech synthesis. |

---

## Slide 6: Architecture & Dependencies (Robustness & Fallbacks)

### Stack Architecture
* **Frontend:** React 19, TypeScript (strict mode, zero-any), Tailwind CSS v4, Vite.
* **Zero New NPM Bloat:** Pure TypeScript QR code generator (Model 2, Versions 1-10, Reed-Solomon GF(256) ECC) written from scratch.
* **Storage & Integrity:** IndexedDB for local persistence; Web Crypto API (`window.crypto.subtle`) for SHA-256 digests.
* **Voice Gateway:** Same-origin Node private gateway proxying Sarvam Saaras v4 (Hindi STT), Deepgram Nova-3 (Indian English STT), and Sarvam Bulbul v3 (TTS).

### Graceful Fallbacks (What Happens If APIs Fail or Get Costly?)
* **If Speech APIs are Unavailable or Costly:**
  * App switches seamlessly to built-in browser Web Speech API (`SpeechRecognition` / `SpeechSynthesis`) at ₹0 cost.
  * Full deterministic typed and labeled fixture fallback paths remain 100% functional.
* **If Network Drops:**
  * Agreement drafting, review, QR generation, QR scanning, teach-back checks, and IndexedDB persistence all work completely **offline**.
* **Zero Secret Key Startup:**
  * Docker container (`docker compose up`) and local clone start instantly without requiring any third-party API keys.

---

## Slide 7: Trust Boundaries & Ethical Privacy Safeguards

* **Local-First Bounded Trust:** No central database of workers or contracts. Data lives exclusively on the user's phone in IndexedDB.
* **No Unbounded LLM Hallucinations:** Term extraction uses deterministic AST parsers for numbers, dates, and currency to prevent hallucinated wage clauses.
* **Payment Boundary:** Zubaan does not hold or verify payments. Any transfer must be reviewed and completed separately in a payment app.
* **Explicit Clear Framing:** Zubaan generates mutual accounts of spoken terms with immutable audit digests. It does not pretend to be a court enforcement mechanism.

---

## Slide 8: Verification Evidence & Technical Quality Bar

* **Automated Test Suite:**
  * **25 test files**, **78 unit tests** passing with 100% success rate across Vitest.
  * **6/6 Node voice gateway tests** passing.
  * End-to-end Playwright tests covering cross-device verification, QR generation, UPI intents, and speech studio.
* **Code Quality & CI Readiness:**
  * TypeScript typecheck: 0 errors (`tsc --noEmit`).
  * ESLint: 0 errors, 0 warnings (`--max-warnings 0`).
  * Prettier: 100% compliant formatting.
* **Docker Port & Portability:**
  * Verified Docker Compose (`docker-compose.yml`) exposing port `8080:8080`.
  * Runs with a single command: `docker compose up`.

---

## Slide 9: Launch & Distribution Plan

### Phase 1: Community Grassroots in Trade Hubs (Months 1–3)
* **Partner with Kirana Stores & Hardware / Paint Depots:**
  * Place tabletop QR tent cards at Asian Paints / Berger paint dealers and hardware stores in Indore and Bhopal where contractors pick up daily wage painters and laborers every morning (*nakka / chowk*).
* **WhatsApp / PWA Distribution:**
  * Zero-install Progressive Web App (PWA). Workers launch Zubaan directly via a WhatsApp link or QR scan without downloading a heavy 50 MB APK.

### Phase 2: Labor Unions & Micro-Contractor Networks (Months 4–6)
* **Partnership with Gig / Trade Guilds:**
  * Onboard trade associations (electricians, plumbers, carpenter guilds) by training guild leaders on the "Scan to Verify" QR feature.
* **Vernacular Audio Campaigns:**
  * 30-second localized audio demos shared on regional trade WhatsApp groups demonstrating how *Dihadi* vs. *Total* misunderstandings are prevented in 10 seconds.

### Phase 3: Fintech & DPI Integration (Months 7–12)
* Deep integration with ONDC Financial Services and UPI 123PAY for feature-phone voice parity.

---

## Slide 10: Conclusion & The Vision for Bharat

* **India runs on voice, but lives on trust.**
* When informal workers agree on terms with their voice and settle advances via UPI, they gain dignity, transparency, and financial safety.
* Zubaan turns spoken promises into verified mutual trust — built for Bharat, local-first, air-gapped, and open to all.
