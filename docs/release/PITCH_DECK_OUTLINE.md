# Zubaan — Round 2 Pitch Deck Content

**Hackathon Track:** Livelihoods & Small Business / Everyday Access (Scaler × Wispr: India Runs on Voice)
**Product:** Zubaan (ज़ुबान) — Review work terms together.
**Format:** Plain-text outline for review and optional pitch deck export.

---

## Slide 1: Title & Core Value Proposition

* **Title:** Zubaan (ज़ुबान)
* **Subtitle:** A local-first, voice-oriented prototype for reviewing fictional work terms.
* **Tagline:** Speak, review, and keep a local copy of the proposal.
* **Team:** Code Blooded (Ramkumar K R)
* **Key Innovation:** Local-first guest workflow, QR transfer of proposal terms with digest integrity checking, vernacular glossary, and an optional user-entered UPI payment intent. Sender identity, consent, payment and legal effect are not verified.

---

## Slide 2: Problem & Solution

### The Problem in India's Informal Economy
Some workers and contractors discuss work terms verbally or informally. This prototype starts from the hypothesis that reviewing rate, days, planned totals, due dates, and proposed advances together may help clarify what each person understood. The scale and prevalence of these problems have not been validated by this project.

### The Solution: Zubaan
* **Voice and typed intake:** Hindi and Indian English voice paths are available where the selected browser or configured provider supports them. Typed and fictional sample paths remain available. Extraction must be reviewed by the user.
* **Understanding prompt:** The interface asks users to distinguish a daily rate from a planned total. This is a review aid, not a validated comprehension test and not acceptance.
* **QR proposal transfer:** A QR URL carries proposal fields and a SHA-256 digest covering the payload. The receiver can detect payload changes, but the digest does not authenticate the sender or establish consent. Anyone receiving the link can read its contents, and opening the route may require network access.
* **Optional UPI Intent:** After the user enters a recipient VPA, the prototype can create a `upi://pay` URI and QR. It does not verify the recipient, initiate a transfer itself, or confirm settlement.

---

## Slide 3: Target Users & Market Size (Who It Is For)

### Target User Personas
1. **Potential worker user:** painters, masons, carpenters, plumbers, loaders, and domestic workers. Device access, language needs, and workflow fit require interviews.
2. **Potential hirer user:** small contractors and service businesses. Their needs, working practices, and willingness to use the prototype require validation.

### Total Addressable Population in India
* **Market size and initial geography:** Not established. Add dated primary sources and interview evidence before making estimates.

---

## Slide 4: How It Works (The Core Product Flow)

1. **Speak or Type:**
   Worker or contractor taps mic and says: *"तीन दिन पेंटिंग, सात सौ रुपये रोज़, पाँच सौ पेशगी।"* (Three days painting, ₹700 daily, ₹500 advance.)
2. **Deterministic Extraction & Clarification:**
   Zubaan's bounded NLP isolates work, schedule, daily rate, unit (`DAY`), advance, and due date. Any ambiguity triggers an explicit voice or visual clarification turn.
3. **Read-back and review:**
   The app displays the current terms and may read them aloud. A user can review the rate unit; this does not eliminate misunderstanding or imply consent.
4. **QR proposal transfer:**
   A pure-SVG QR links to `/app/verify`. The URL fragment contains terms; the receiver can check the payload digest and save a local proposal copy. No acceptance is recorded.
5. **UPI Advance Intent & Local Record:**
   A proposed advance may be used to prepare an optional UPI intent after the recipient VPA is entered. A receiving device can save a local proposal copy; no acceptance or payment event is recorded by the QR flow.

---

## Slide 5: Prototype Capabilities

| Capability | Current prototype behavior | Limit |
| :--- | :--- | :--- |
| **QR proposal transfer** | Carries terms in a URL fragment with a SHA-256 payload integrity check. | Anyone with the link can read its contents. Sender authentication and consent are not provided. |
| **Payment intent** | Creates a user-initiated `upi://pay` intent after a VPA is entered. | Recipient, fees, eligibility and settlement are not verified by Zubaan. |
| **Bilingual glossary** | Provides Hindi/English term explanations and browser speech synthesis where available. | Translation quality and comprehension outcomes have not been independently validated. |

---

## Slide 6: Architecture & Dependencies (Robustness & Fallbacks)

### Stack Architecture
* **Frontend:** React 19, TypeScript (strict mode, zero-any), Tailwind CSS v4, Vite.
* **Zero New NPM Bloat:** Pure TypeScript QR code generator (Model 2, Versions 1-10, Reed-Solomon GF(256) ECC) written from scratch.
* **Storage & Integrity:** IndexedDB for local persistence; Web Crypto API (`window.crypto.subtle`) for SHA-256 digests.
* **Voice Gateway:** Same-origin Node private gateway proxying Sarvam Saaras v4 (Hindi STT), Deepgram Nova-3 (Indian English STT), and Sarvam Bulbul v3 (TTS).

### Graceful Fallbacks (What Happens If APIs Fail or Get Costly?)
* **If Speech APIs are Unavailable or Costly:**
  * Browser speech APIs are used only where the browser exposes them and may fail; they are not guaranteed to work on every device.
  * Typed and explicitly labeled fictional sample paths are the keyless alternatives.
* **If Network Drops:**
  * Already-loaded local drafting and IndexedDB persistence can work offline. Opening a QR link to the web app or using a speech provider may require network access.
* **Guest startup:**
  * Guest workflows do not require speech-provider keys. Provider-backed speech requires server-side configuration; browser speech is device-dependent.

---

## Slide 7: Trust Boundaries & Ethical Privacy Safeguards

* **Local-first prototype:** Guest records are stored in the browser's IndexedDB. QR links can be copied or forwarded; no remote authentication is provided.
* **Bounded extraction:** Term extraction uses deterministic rules for supported values. Unsupported or ambiguous input can still be missed or misread and requires user review.
* **Payment Boundary:** Zubaan does not hold or verify payments. Any transfer must be reviewed and completed separately in a payment app.
* **Explicit limits:** A stored proposal and digest are not a legal signature, verified identity, authenticated sender, or proof of payment.

---

## Slide 8: Verification Evidence & Technical Quality Bar

* **Automated Test Suite:**
  * **27 Vitest files / 86 unit tests** passed locally on 30 Nov 2026.
  * **6/6 Node voice gateway tests** passing.
  * **27 Playwright tests** passed locally, including QR proposal review, speech studio, and the unavailable-gateway fallback.
  * GitHub Actions checks currently fail before running any steps; CI is not verified green. Live human voice and field validation remain pending.
* **Code Quality & CI Readiness:**
  * TypeScript typecheck: 0 errors (`tsc --noEmit`).
  * ESLint: 0 errors, 0 warnings (`--max-warnings 0`).
  * Prettier: 100% compliant formatting.
* **Docker Port & Portability:**
  * Compose startup and health behavior are documented in the README; this report does not claim independent deployment or field readiness.

---

## Slide 9: Research Before Distribution

### Research before distribution
* Interview intended users in a selected locality and test whether the proposal workflow is understandable, safe, and useful.
* Validate device access, supported language quality, privacy expectations, and whether sharing links creates unwanted disclosure.

### Possible next steps after validation
* Review accessibility and safety with workers, contractors, and relevant local support organizations.
* Do not claim dispute prevention, payment integration, or market fit without measured evidence.

### Out of current scope
* Financial-system integrations and feature-phone parity require separate product, security, legal, and partner review.

---

## Slide 10: Conclusion & The Vision for Bharat

* **India runs on voice, but lives on trust.**
* Zubaan is an early prototype for making fictional work terms easier to inspect and discuss.
* It does not verify identity, consent, legal effect, payment, dispute outcomes, or field impact.
