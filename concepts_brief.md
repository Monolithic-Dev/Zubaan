# Zubaan: Frontier Concept Brief
## Zero-Dependency Cross-Device QR Handoff, UPI Advance Payment Intent Generator, and Expanded Vernacular Terms Explainer

* **Author:** im-rk (krramkumar2006g@gmail.com)
* **Date:** 2026-11-30
* **Strategic Alignment:** BUILD 2036 Frontier 06 (The Rise of New India) & Frontier 01 (Applied AI)

---

## Overview

Zubaan is a bounded, local-first browser application for informal wage agreement review in Hindi and Indian English. To compete and win in BUILD 2036 (TiE Global Summit 2026), this design introduces three production-grade, zero-dependency capabilities:

1. **Zero-Dependency Cross-Device QR Handoff:** Enables a worker and hirer on separate smartphones to share and inspect an exact immutable agreement revision without a server database or cloud account. The agreement revision and SHA-256 digest are serialized into a high-density, pure-SVG QR code and URL fragment, verified cryptographically on the receiving device.
2. **UPI Advance Payment Intent Generator:** Connects agreed wage terms to India's Digital Public Infrastructure (UPI rail). When an advance is agreed (`proposedAdvancePaise > 0`), Zubaan generates an NPCI-compliant `upi://pay` deep link and scan-to-pay QR code for settlement via standard UPI apps (BHIM, PhonePe, Google Pay, Paytm) with strict non-custodial boundaries.
3. **Expanded Vernacular Terms Explainer:** Directly addresses informal labor information asymmetry through bilingual (Hindi/Indian English) contextual term explainers (*Dihadi*, *Peshgi*, *Kharcha*, *Theka*, *Hisaab*, *Hafta*) with optional Sarvam Bulbul TTS audio read-back.

---

## Analysis

### Synthesis across Goldfish Review Lenses

1. **UX & Ergonomics (`egm-design`)**:
   - Field labor in Tier 2/3 India (e.g., Indore/MP) relies on separate sub-₹10,000 Android phones.
   - The QR handoff must render a high-contrast SVG readable by budget camera sensors.
   - The recipient view must be a dedicated read-only verification view displaying the verified revision hash badge, role verification, and direct teach-back access.
   - The UPI flow must support both on-device deep links (`upi://pay`) and an on-screen QR code for second-device scanning.

2. **Codebase Details & Precision (`egm-codebase-details`)**:
   - Zero new npm packages. No heavy QR libraries or external crypto dependencies added to `package.json`.
   - Pure TypeScript QR Code generator (Model 2, Version 4-6, ECC Level L/M) rendered via standard SVG paths.
   - NPCI UPI URI specification adherence: `upi://pay?pa={pa}&pn={pn}&am={am}&cu=INR&tn={tn}` using integer paise conversions to prevent floating-point rounding errors.
   - Recipient verification calculates SHA-256 using `window.crypto.subtle.digest` and halts with `INTEGRITY_FAILED` if mismatched.

3. **Strategic Alignment (`egm-zoom-out`)**:
   - Directly targets BUILD 2036 **Frontier 06: The Rise of New India** (empowering the 500M+ informal workforce in regional hubs like Indore and MP through DPI integration) and **Frontier 01: Applied AI** (bounded speech AI and vernacular cognitive scaffolding).
   - Retains strict local-first, zero-backend trust principles: eliminates server surveillance and data liability.

4. **Cognitive & Vernacular Comprehension (`egm-comprehension`)**:
   - Curated vernacular glossary for core wage terminology:
     - *Dihadi* (दिहाड़ी / Daily Rate)
     - *Peshgi / Bayana* (पेशगी / बयाना / Advance Payment)
     - *Kharcha* (खर्चा / Daily Allowance)
     - *Theka* (ठेका / Lump-sum Task Contract)
     - *Hisaab* (हिसाब / Final Balance)
     - *Hafta* (हफ़्ता / Weekly Settlement)
   - Every term features one-tap audio read-back via Sarvam Bulbul Hindi TTS or browser SpeechSynthesis fallback.

5. **Implementation Feasibility (`egm-implementation-readiness`)**:
   - Compact wire format with 1-letter keys keeps total handoff payload under 130 bytes, comfortably fitting into standard QR codes.
   - Modular slices: (1) Pure-TS QR engine & handoff route, (2) UPI Intent generator & card, (3) Vernacular glossary & modal, (4) Verification and test suite.

6. **Architecture & Invariant Integrity (`egm-structural`)**:
   - Invariant: A handoff URL cannot bypass term validation or digest checking.
   - Invariant: UPI parameter injection guards via strict VPA regex (`/^[a-zA-Z0-9.\-_]{2,64}@[a-zA-Z]{2,32}$/`) and alphanumeric work label sanitization.

7. **Inventive Catalyst & Contradiction Resolution (`egm-inventive-catalyst`)**:
   - *Contradiction: Multi-device sync vs. Zero-backend local privacy.* Resolved via Optical Channel (QR Code is the air-gapped bus).
   - *Contradiction: Payment enablement vs. Non-custodial regulatory liability.* Resolved via Intent Decoupling (Zubaan generates unexecuted intent; NPCI banking apps execute).
   - *Contradiction: Legal precision vs. Informal colloquial communication.* Resolved via Dual-Layer Semantic Bridge (deterministic mathematical terms under the hood, colloquial vernacular terms and audio explanation on the surface).

---

## Goals vs. Non-Goals

### In-Scope Goals:
* Pure TypeScript zero-dependency QR code generator rendering inline SVG.
* Compact URL serialization and deserialization for agreement revision handoff.
* Cross-device verification route displaying verified terms, revision digest, and dual-party acceptance.
* NPCI-compliant UPI URI generator and interactive UPI action card for agreed advance payments.
* Vernacular informal labor glossary (Hindi/English) with definitions, examples, and audio read-back.
* 100% test pass rate across Vitest and Playwright test suites.
* Direct commit and push to remote `main`.

### Out-of-Scope Non-Goals:
* Server-side database or user account registration.
* Custodial wallet or payment gateway integration (no handling of banking secrets or payment processing).
* Unbounded LLM contract drafting or generative hallucinations.

---

## Alternatives Weighed

1. **Adding `qrcode` or `jsqr` npm packages:**
   - *Rejected:* Adds external runtime bundle weight and potential supply-chain audit failures in restricted environments. A compact pure-TS QR generator (<180 lines) satisfies the exact needs with zero dependencies.
2. **WebSockets / Cloud Relay for Multi-Device Sync:**
   - *Rejected:* Violates Zubaan's fundamental local-first, zero-cloud-storage privacy guarantee for daily wage workers. Optical QR handoff provides true air-gapped cross-device transfer.
3. **Automated UPI Payment Webhooks:**
   - *Rejected:* Requires merchant banking licenses, server infrastructure, and custodial liabilities. Standard `upi://pay` deep links leverage India's open DPI rails cleanly.

---

## Key Decisions & Staging for Next Steps

* **Stage 1**: Pure-TS QR Code generator and compact handoff codec (`src/utils/qrEncoder.ts`, `src/domain/handoff.ts`).
* **Stage 2**: UPI intent builder and UI component (`src/domain/upi.ts`, `src/ui/UpiIntentCard.tsx`).
* **Stage 3**: Vernacular glossary data and modal component (`src/domain/vernacularGlossary.ts`, `src/ui/VernacularExplainerModal.tsx`).
* **Stage 4**: Integration into existing Agreement and Record views (`src/ui/Product.tsx`), test coverage, and remote push.
