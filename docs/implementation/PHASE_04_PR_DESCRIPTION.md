## Summary

Phase 04 adds trust-oriented export and verification primitives for the synthetic record flow.

## Changes

- Added bounded, schema-checked canonical snapshots with SHA-256 self-consistency verification.
- Added deterministic download serialization and a text-only print model.
- Added unit tests for valid, malformed, and oversized exports.
- Added a threat review documenting mitigations and residual risks.

## Validation

- `npm run format`
- `npm run typecheck`
- `npm run lint`
- `npm run test`
- `npm run build`

## Review notes

The digest is self-consistency evidence only; it is not proof of identity, payment, legal signature, or secure remote storage. This PR intentionally does not add auth, remote sharing, ledger semantics, migrations, or raw audio persistence. The Phase 03 live browser speech evidence remains a release prerequisite.
