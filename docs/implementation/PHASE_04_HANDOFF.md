# Phase 04 — Trust, Security, and Persistence Assurance Handoff

Status: IMPLEMENTATION_REVIEW_REQUIRED

This follow-up branch adds canonical export snapshots, bounded verification, a print-safe projection, and an initial threat review. It is based on merged Phase 03 at `ced5dc5`.

## Delivered

- `makeExport`, `verifyExport`, and canonical download text in `src/export/snapshot.ts`.
- Text-only print projection with explicit synthetic-evidence disclaimer in `src/export/print.ts`.
- Snapshot and print unit coverage, including malformed and over-limit input.
- Threat review covering stale callbacks, tampering, XSS, shared-device exposure, storage races, provider leakage, and denial of service.

## Verification contract

Exports are capped at 512 KiB UTF-8, require the strict synthetic record envelope, validate the aggregate, and recompute the canonical SHA-256 digest. A digest proves only self-consistency; it is not identity, payment, legal-signature, or remote-vault proof.

## Review limits

This phase does not add authentication, remote sharing, ledger semantics, schema migration, raw-audio persistence, or a claim of live ASR/TTS completion. The Phase 03 handoff remains authoritative for pending browser/live-speech evidence and must be resolved before release sign-off.

## Checks

Run `npm run format`, `npm run typecheck`, `npm run lint`, `npm run test`, and `npm run build` before approval.
