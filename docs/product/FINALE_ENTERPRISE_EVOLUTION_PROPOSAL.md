# Finale enterprise evolution proposal

**Status:** Proposal only; not approved for implementation
**Applies after:** Round 2 / product-owner scope review
**Architecture principle:** Evolve the current bounded product as a modular monolith. Do not create Phase 08 in the approved seven-phase plan.

## Executive recommendation

The current product is a synthetic, local-first browser prototype. Before enterprise features, validate the worker/hirer need, supported device access, safe participation, language quality, and willingness to keep records on shared devices. If evidence supports moving beyond the prototype, introduce an authenticated server-owned workspace as a separate product evolution. Preserve guest access for demonstration and low-risk trial. Never describe login as identity verification or a local record as a secure vault.

This proposal does not authorize collecting real work data, changing repository visibility, contacting users, or deploying a service.

## Proposed capabilities

| Capability | Proposed direction | Decisions required before implementation |
|---|---|---|
| Authentication and recovery | OIDC identity provider, secure server-managed session, account recovery, session/device revocation; evaluate passkeys and email/phone options with target users | Threat model for shared phones, recovery abuse, account takeover and identity claims; authentication proves account access only |
| Guest to account migration | Optional, explicit import from IndexedDB to a selected account, with preview, conflict handling, cancel and post-import local-copy choice | Data minimization, consent, duplicate handling, deletion behavior, migration audit and recovery on partial failure |
| Server-owned records | PostgreSQL with migrations, constraints, transactions, encryption and backup/restore; modular application API | Schema and retention, tenant boundaries, region/provider contracts, RPO/RTO and restore drills |
| Workspace and authorization | Worker-owned workspace; explicit memberships and resource-level policies; no hirer administrator over worker records by default | Role matrix, least privilege, coercion and shared-device abuse cases, revocation semantics |
| Invitations and cross-device review | One-time, expiring, hashed invitation token; narrow scope to one record/revision; explicit recipient consent; revoke/expire; exact-revision decisions | Delivery channel, enumeration and brute-force protections, lost-link behavior, no open-ended share URLs |
| Audit and consent | Append-only application events for access, revision, decision, export, consent and revocation; minimize sensitive fields | Which events are necessary, retention, user-visible history, tamper evidence and lawful basis |
| Data rights | Export, deletion, correction, consent withdrawal, retention expiry and account closure | Backup deletion windows, legal holds, effect on other participants, data-subject request process |
| Backup and restore | Encrypted backups, separate credentials, documented retention, periodic restore exercises | RPO/RTO targets, regional resilience, operational owner and restore access controls |
| Optional wage event ledger | Separate opt-in proposal for work-day, reported/acknowledged payment, dispute and correction events; no transfers | Explicit product approval, accounting semantics, safety/legal review, participant controls and independent testing |
| Operations | Structured sanitized logs, metrics, tracing without raw audio/transcript by default, alerts, deployment gates and incident runbooks | SLOs, support, on-call, cost ceiling, data residency, abuse response and rollback |

## Target architecture (conceptual)

```mermaid
flowchart LR
  Client[Web/PWA and guest mode] --> Session[OIDC session boundary]
  Session --> API[Modular application API]
  API --> Identity[Identity and recovery]
  API --> Workspace[Workspace and authorization]
  API --> Agreement[Agreement and revision module]
  API --> Evidence[Consent, audit and export module]
  Agreement --> DB[(PostgreSQL)]
  Evidence --> DB
  Client --> Local[Optional local draft store]
  Client --> Gateway[Speech gateway]
  Gateway --> Sarvam[Sarvam adapter]
  Gateway --> Deepgram[Deepgram adapter]
  API --> Ops[Monitoring, backups and incident controls]
```

Keep modules in one deployable application until measured operational or team constraints justify separation. Avoid microservices, Kafka, Kubernetes and distributed workflow machinery without a specific requirement. Keep speech provider adapters isolated from domain decisions. No LLM decides a material term, identity, consent, acceptance, payment status or dispute outcome.

## Domain and data principles

- Preserve immutable agreement revisions and bind each decision to one revision digest, actor, session, timestamp source, locale and consent context.
- Use integer paise for all INR arithmetic; reject unsafe values. Keep planned total, proposed advance, acknowledged advance received, earned amount, payment acknowledged, disputed amount and reversed/corrected event distinct.
- A user-reported payment acknowledgement is not bank verification. No payment execution or proof claim is implied.
- Store no raw audio by default. Do not retain transcripts beyond the explicit product need and consent; never put them in ordinary logs or analytics.
- Encrypt in transit and at rest using managed keys. Rotate provider credentials and restrict them to server-side adapters.
- Make deletion behavior honest, including the retention interval of encrypted backups and legal/operational exceptions.
- Keep an export that users can understand and a verifiable snapshot format; a hash is not a digital signature or independent proof of authorship.

## Threat, privacy, legal and safeguarding review

Before real data or shared accounts, review account takeover, coercion by a hirer, shared-device exposure, invitation-link forwarding, role impersonation, account recovery, enumeration, replay, stale revision acceptance, malicious exports, provider compromise, deletion from backups, insider access, and denial of service. Conduct privacy impact and data-flow reviews, provider terms/retention review, accessibility research, and jurisdiction-specific legal review with qualified counsel. Define safe exit and no-save behavior. Do not claim legal enforceability, identity verification, wage recovery, or guaranteed worker protection.

## Operational readiness proposal

Establish deployment environments and secret management, build provenance, dependency/container scanning, database migration review, automated and manual release gates, rate limits, abuse monitoring, sanitized observability, incident response, backups, restore drills, data deletion verification, cost budgets, and rollback. Set measurable availability, latency, restore and support goals only after observing pilot needs. Do not introduce production-scale claims before measurements.

## Evidence and approval gates

1. Conduct voluntary, safeguarded worker/hirer discovery and document findings without collecting unnecessary identifiers.
2. Approve revised PRD, threat model, privacy/data map, role/permission matrix and retention schedule.
3. Prototype authentication and guest-to-account migration with synthetic data; test recovery, revoke and failed migration paths.
4. Review schema, transaction boundaries and migration/restore strategy; test deletion and backup retention.
5. Complete security, privacy, accessibility and legal reviews before any real-data pilot.
6. Run an explicitly approved, limited pilot with incident handling and informed consent.
7. Consider the optional wage event ledger only as a separate approval after core product evidence; do not activate it by default.

Every gate requires a named owner, evidence and product-owner approval. Until approved, the implementation remains the existing guest, browser-local, synthetic prototype.
