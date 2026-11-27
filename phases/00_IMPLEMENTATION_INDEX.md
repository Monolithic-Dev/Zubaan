# Zubaan — Round 2 implementation pack (approved architecture v1.1)

All seven phase specifications are included separately. Start with Phase 01, then use each next Markdown independently with Claude Code after previous merge and real gate evidence. These are **implementation instructions, not application code or executed tests**. Phase 01 is the original delivered document, byte-for-byte unchanged. Phases 02–07 add phase-level bindings and reproduce relevant frozen contracts in appendices. The seven original approved architecture documents are bundled separately under `APPROVED_ARCHITECTURE_V1.1/` for traceability. No product/architecture change or optional ledger activation is authorized.

## Execution order

| Phase | File | Primary outcome |
|---|---|---|
| 01 | [PHASE_01_FOUNDATION_AND_VOICE_FEASIBILITY.md](PHASE_01_FOUNDATION_AND_VOICE_FEASIBILITY.md) | Foundation and real speech feasibility |
| 02 | [PHASE_02_CORE_DOMAIN_AND_VERTICAL_SLICE.md](PHASE_02_CORE_DOMAIN_AND_VERTICAL_SLICE.md) | Deterministic persisted agreement vertical slice |
| 03 | [PHASE_03_MULTILINGUAL_VOICE_INTELLIGENCE.md](PHASE_03_MULTILINGUAL_VOICE_INTELLIGENCE.md) | Live multilingual voice and comprehension repair |
| 04 | [PHASE_04_TRUST_SECURITY_AND_PERSISTENCE_ASSURANCE.md](PHASE_04_TRUST_SECURITY_AND_PERSISTENCE_ASSURANCE.md) | Export, integrity, consent and persistence assurance |
| 05 | [PHASE_05_EVALUATION_AND_BENCHMARKING.md](PHASE_05_EVALUATION_AND_BENCHMARKING.md) | Synthetic and real speech evaluation |
| 06 | [PHASE_06_PRODUCT_EXPERIENCE_AND_UI_UX_POLISH.md](PHASE_06_PRODUCT_EXPERIENCE_AND_UI_UX_POLISH.md) | UI/UX, accessibility, rehearsal |
| 07 | [PHASE_07_INTEGRATION_DOCKER_AND_RELEASE_READINESS.md](PHASE_07_INTEGRATION_DOCKER_AND_RELEASE_READINESS.md) | Integration, clean clone and release assets |

## How to use

1. Unzip, retain the approved baseline. Place the seven reference docs in repository `docs/architecture/` after a public-safety review; put phase specs in `docs/implementation/`. Do not mix v1.0 general docs.
2. Give Claude Code the current phase file and direct it to follow its embedded prompt. Ask it to execute only that phase, report actual test evidence and stop. Review and merge before next phase.
3. Keep the actual real microphone/TTS feasibility gate early; deterministic sample and text use the same validation and never prove live speech.
4. Feature freeze Nov 29 noon or earlier, target internal readiness Nov 29 evening; account screenshot cutoff Nov 30 23:59 IST, verify authenticated dashboard. Protect final 6–8 working hours. The prior 38–50 person-hour estimate is tight and not a promise. Phase estimates overlap and should not be interpreted as extra sequential work; replan against actual remaining hours.
5. Optional payment ledger (FR-15–17), settlement and independent device access remain deferred as approved. Preserve types only, no interactive feature or fake demo. Full P1 design in baseline. No implementation or submissions were performed to create this pack.

## Validation limits

The Markdown files were checked for expected names, balanced code fences, embedded prompts, and ZIP integrity. The code snippets are contracts/instructions, not an executed application; no TypeScript compilation, speech test, Docker run, CI, legal review, renderer test or actual release has been performed. Exact dependency pins and runtime feasibility remain implementation gates. The authenticated detailed judging rubric is still unavailable.

## File integrity

SHA-256 values below are for the shipped phase documents.

- `f9e9374126e94431729e41398a37ddd2d29cea3303d26557936d10e7f76836b4` — `PHASE_01_FOUNDATION_AND_VOICE_FEASIBILITY.md`
- `6be989fd203f62e26e64941ac37f20560e3520dd0598921042db0c6981ca1646` — `PHASE_02_CORE_DOMAIN_AND_VERTICAL_SLICE.md`
- `9237fa15ccd050bd12383d4367f1d567124e83831b0914fbb99e388e50c835fc` — `PHASE_03_MULTILINGUAL_VOICE_INTELLIGENCE.md`
- `7a723db86c85e5e44ca499fe025e94c00ce0b2cbeed8ca0e6e56acd18dc5fd4e` — `PHASE_04_TRUST_SECURITY_AND_PERSISTENCE_ASSURANCE.md`
- `34ff35774bc2dac34105f6f82e8d1bc4b59598734acbda01afa620c7d9301ab8` — `PHASE_05_EVALUATION_AND_BENCHMARKING.md`
- `9fb9a44e9a5516fcbfc3bc1c398681a2eb039cbafe1f66dc371707b39b71f0f7` — `PHASE_06_PRODUCT_EXPERIENCE_AND_UI_UX_POLISH.md`
- `68917f7db6c9cb712791fecedf7461d67a47bbac46f7020daef34ce8df105b2d` — `PHASE_07_INTEGRATION_DOCKER_AND_RELEASE_READINESS.md`
