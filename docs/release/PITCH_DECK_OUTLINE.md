# Pitch deck content outline

**Status:** Content outline only; no PDF has been generated or reviewed.
**Audience:** Round 2 judges and technical reviewers.
**Format target:** Selectable-text PDF, <=10 MB if that remains the authenticated dashboard limit; verify dashboard before submission. Use screenshots from the exact candidate SHA only.

## 10-slide story

1. **Zubaan — make important terms clear**
   A synthetic prototype for reviewing short daily-rate work terms by voice, with visible terms and a deliberate local record.

2. **The problem**
   In a short work conversation, “₹700 per day” can be confused with “₹700 total”; days, advances and due dates can also be unclear. Present this as a motivating problem hypothesis, not a prevalence statistic.

3. **Who and when**
   A worker and hirer discussing one short informal job. Use fictional names and INR terms. Current agreement language support is Hindi and Indian English; the wider voice studio does not understand agreement terms.

4. **The product flow**
   Speak or type → show source-labelled terms → ask about ambiguity → read back → check amount and unit → revise → separate role decisions → choose whether to save.

5. **The differentiator**
   Show the daily-rate-versus-total misunderstanding and a field-specific repair. Explain that comprehension checking is not consent or acceptance.

6. **Domain safety and versioning**
   Explain bounded deterministic extraction, explicit clarification, immutable material revisions, fresh decisions on the current revision and separate personal/shared paths. Avoid implying unrestricted conversation understanding.

7. **Architecture and dependencies**
   React/TypeScript browser UI, same-origin Node speech gateway, Sarvam Saaras v4 / Deepgram Nova-3 STT routes, Sarvam Bulbul v3 TTS, deterministic domain code, IndexedDB and digest-verified JSON export. Provider keys are optional for keyless startup and stay server-side.

8. **Trust boundaries**
   Fictional demo; records stored in this browser profile; no account, sync, server backup, identity verification, legal signature, proof of work/payment or wage recovery. Provider processing may occur; audio is not persisted by Zubaan.

9. **Evidence and limitations**
   Show exact test counts and environment only from the final verification report. Separate automated tests from unrun live speech, two-person rehearsal, manual accessibility and performance benchmark. State the private repo and pending CI/clone gates if still true at submission.

10. **Validation and next steps**
    Present the independent keyless clone, consented live speech, accessibility, safeguarding and usability research as proposed validation. Authentication, PostgreSQL, multi-device sharing and optional payment events are future proposal only, not current features.

## Required sources and final review

- Link the exact commit SHA and repository URL (public access must be owner-approved).
- Link actual demo video and PDF only after they exist and are checked.
- Verify all text is selectable, dependencies are current, page rendering is legible, file size meets the authenticated dashboard limit and the narrative matches the candidate.
- Do not add market size, accuracy, savings, legal, privacy-certification, partner, adoption, or impact claims without direct, attributable evidence.

No presentation artifact or competition submission is claimed by this outline.
