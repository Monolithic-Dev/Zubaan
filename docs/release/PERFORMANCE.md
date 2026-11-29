# Performance verification

Status: **NOT MEASURED — TARGETS ARE NOT RESULTS**

The architecture freeze defines two internal targets: a warm main workflow usable within 3 seconds on a documented reference laptop, and p95 local persistence operations within 250 ms for up to 100 synthetic records. These are prototype acceptance targets, not production service-level objectives.

No qualifying timing dataset, reference-device record, 100-record run, or repeatable p95 measurement is available in the repository as of `main` commit `920d063` (2026-11-29). Docker build completion and container health are not UI startup or persistence latency measurements. Provider latency is external to the application and was not measured here.

## Required measurement protocol

1. Use only controlled synthetic fixtures; do not use worker or participant data.
2. Record exact commit, OS, CPU/RAM, browser version, Docker/Compose versions, display scale, network state, fixture count, and cold/warm condition.
3. Measure image pull and clean build separately from warm browser startup. Report median and p95, sample count, measurement method, and failures; do not mix provider wait time into local persistence latency.
4. Measure the main flow after static assets are available and local save/reload operations at 1 and 100 bounded records. Verify record caps reject excess input without corrupting prior data.
5. Keep raw traces free of actual speech and personal data. Link the sanitized output and reviewer in `RTM_EVIDENCE.md` only after the run exists.

Until this protocol is executed, NFR-02 remains **NOT RUN**. No latency, throughput, concurrency, or scale claim is authorized.
