# Pitch deck outline

Status: **CONTENT OUTLINE ONLY — no PDF has been generated or reviewed**

The final deck must contain selectable text, match the released application, avoid unsupported market or performance claims, and explain dependencies and failure modes. Validate the exported PDF by extracting its text and inspecting every page at presentation size.

1. **Title and scope** — Zubaan; a voice-assisted way to review short fictional daily-rate work terms. Identify this as a prototype.
2. **Problem** — Misunderstanding a daily rate, total, proposed advance, or due date can create confusion. Describe the problem without inventing prevalence statistics.
3. **Users and context** — Worker and hirer in a short informal-work conversation. Explain the fictional INR/day use case and Hindi/English focus without claiming broad field validation.
4. **Product walkthrough** — Speak or type a proposal; show explicit readback; ask the person to explain a material term; clarify; optionally invite a second role; revise; gather separate decisions; save/export locally.
5. **Differentiation and safety** — Comprehension repair and exact-revision decisions. Role labels are self-selected, not identity proof. A record is not a legal signature, payment confirmation, secure vault, or wage-recovery service.
6. **Architecture and data boundaries** — Browser UI, local persistence/export, static Docker/Nginx delivery, and optional speech providers. Explain that browser speech services may process audio/text remotely; provider keys are optional for keyless startup; no application account/server sync is offered.
7. **Reliability and failure behavior** — Show typed/sample fallback and disclose that keyless mode does not provide live speech. Explain browser/OS/locale/network dependence and lack of guaranteed offline recognition.
8. **Evaluation status** — Separate automated deterministic tests from unrun live benchmarks. Include actual denominators only after the 40-attempt protocol is completed; label current live results as not run.
9. **Reach and launch plan** — Proposed next validation: independent keyless clone, consented two-person rehearsal, accessibility review, and safe partner discovery. Do not state a market size or adoption result without a source.
10. **Dependencies, failure, and cost** — List the exact runtime/build stack from the release manifest, optional provider costs/terms only when verified, and risks from provider availability, microphone permission, language support, local device loss, and browser processing.
11. **Roadmap and ask** — Keep P1 payment lifecycle, authentication, independent-device sharing, and future scale out of this frozen prototype unless separately approved and tested.
12. **Sources and limitations** — Cite verified primary sources and disclose synthetic-only examples, pending release gates, and the actual candidate SHA.

No market-size estimate, accuracy percentage, savings claim, legal conclusion, privacy certification, or live-provider success claim should be added without direct evidence and review.
