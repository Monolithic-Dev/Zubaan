# Summary

Phase 02 establishes the deterministic core domain and the IndexedDB v1 persistence boundary on top of the merged Phase 01 foundation. It adds strict work-term validation, canonical serialization and hashing, immutable revision helpers, selectors, schema migration, and a typed record repository.

# Scope and traceability

This PR covers the Phase 02 foundations for T-06, T-07, T-07a, T-12, and T-13, with unit evidence for P02-01, P02-02, P02-03, and P02-14. The Phase 01 browser preflight, static HTTP surface, and existing tests remain unchanged in behavior. No live NLP, ledger, backend, export UI, or payment flow is added.

# Technical changes

- Extended `src/domain/types.ts` with revision, decision, personal review, consent, and schema-v1 aggregate types.
- Added `src/domain/validate.ts` for strict plain-object, key, text, date, range, paise, rate-unit, currency, and candidate validation.
- Added `src/domain/revision.ts` for sorted material diffs, immutable revision body construction, and SHA-256 preparation.
- Added `src/domain/selectors.ts` for planned totals, schedule end, source summary, and current decisions.
- Added `src/export/canonical.ts` for deterministic NFC-normalized canonical JSON and injected hash ports.
- Added `src/persistence/migrations.ts`, `db.ts`, and `recordRepository.ts` for IndexedDB `zubaan-demo` v1 stores and typed storage operations.
- Added focused unit tests and updated the Phase 02 handoff.

# Verification

Passed on the Phase 02 branch:

- `npm run typecheck`
- `npm run lint`
- `npm run test` — 10 files, 24 tests
- `npm run build`

The merged Phase 01 CI had already passed on `main` before this branch. Docker and browser persistence E2E are still pending for this branch because the controller/UI vertical slice has not yet been implemented.

# Security and privacy

No audio, raw transcript, PII, API key, backend, payment integration, or ledger behavior was added. Domain inputs reject unknown keys and non-plain objects. Storage has schema versioning, epoch checks, version checks, and typed failure results. The repository command digest/idempotency implementation needs reviewer validation before approval.

# Known limitations / approval checkpoint

This PR is intentionally a foundation checkpoint and is not yet Phase 02 complete. The following required work remains before merge approval: pure reducer and session controller; explicit structured SAMPLE/MANUAL conversation UI; personal and shared readback/check/decision guards; patch preview and revision invalidation; explicit save consent; real IndexedDB save/reload E2E; persistence race/error tests; final Docker/CI smoke and complete P02-01–17 traceability. The handoff records these gaps as `IMPLEMENTATION_REVIEW_REQUIRED`.

# Rollback

Revert the Phase 02 commits through a reviewed PR. No existing Phase 01 persisted database is migrated in this code path until the application opens the new v1 database. Do not reset or force-push `main`.

# Reviewer checklist

- [ ] Confirm Phase 01 predecessor SHA `26840af42715677718d1241a246e5ce0b8e0d97b`.
- [ ] Review canonical types against Phase 02 Appendix A.
- [ ] Review date/range/currency validation and canonical serialization.
- [ ] Review IndexedDB migration and repository transaction boundaries.
- [ ] Run CI and add the missing reducer/controller/UI/persistence E2E work before merge.
- [ ] Keep Phase 03 blocked until this phase’s approval checkpoint is complete.
