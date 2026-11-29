# Security and dependency review

Review snapshot: `main` at `920d063` (2026-11-29). **This is a bounded repository review, not a penetration test, image certification, or production security assessment.**

## Automated dependency checks

| Command | Observed result | Date / scope |
|---|---|---|
| `npm audit --omit=dev` | 0 vulnerabilities reported | 2026-11-28; production dependency graph |
| `npm audit` | 0 vulnerabilities reported | 2026-11-28; complete lockfile dependency graph |
| Docker clean build | Production build completed; 205 packages audited with 0 vulnerabilities reported by npm during `npm ci` | 2026-11-28; pinned Node 24 container, local keyless clone |

These are registry snapshots for the recorded date, not a guarantee against later advisories. No Trivy/Grype image scan, external penetration test, formal threat-model sign-off, or GitHub secret-scanning result is attached. GitHub Actions did not execute job steps on PRs #17–#20; those runs are not security evidence.

## Configuration and data-boundary review

- The app is delivered as static browser assets behind Nginx; no application API, account system, or server-side record store is declared in this phase.
- Compose binds the app to loopback by default. The web image is configured to run unprivileged, with static health behavior, content/security headers, restricted browser permissions, and no broad API/asset fallback. Local Compose health was observed as `200` / `ok`; health does not verify speech, persistence, or user-device security.
- Provider keys are optional for keyless startup. Browser speech providers may process audio or text remotely; provider processing is outside the app's local persistence boundary and is disclosed in the UI. No provider key or `.env` content is included in this report.
- The app does not claim audio retention, identity verification, legal signature, payment verification, encrypted vault, secure deletion, or backup/recovery guarantees.
- `.env`, build output, dependencies, and local test artifacts are excluded from version control by repository ignore rules; this is a configuration review, not proof that every historical commit or external system contains no secret.

## Findings and outstanding review

No dependency advisories were reported by the two `npm audit` commands above. This does not establish absence of exploitable code defects. A reviewer must still inspect new dependency changes, verify the final public repository history before publication, and confirm secret-scanning and repository review policy. The private repository's branch-protection API could not be verified under the current plan. No human security reviewer sign-off is recorded.

## Reproduction

Use the repository-supported Node range (`>=24.13.0 <25`) and the checked-in lockfile:

```sh
npm ci
npm audit --omit=dev
npm audit
```

For image scanning, select an approved scanner and pinned database/image reference, record tool/database versions and exact image digest, review applicability, and attach output before claiming an image scan. Do not suppress findings or upgrade frozen dependencies without review and regression tests.

## Current branch update (2026-11-29)

On the release-evidence branch, both `npm audit --omit=dev` and full `npm audit` were rerun in the pinned Node 24.13.0 / npm 11.6.2 environment and reported zero vulnerabilities. This is a point-in-time dependency advisory result only. A rebuilt Compose image and keyless clone passed route, health, header, and Playwright checks; no image vulnerability scanner, penetration test, or human security sign-off was performed. At the last remote check on PR SHA `070be12`, GitHub Actions jobs failed before steps due to the account billing/spending-limit annotation.
