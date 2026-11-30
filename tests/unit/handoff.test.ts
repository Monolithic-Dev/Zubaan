import { describe, expect, it } from "vitest";
import {
  createHandoffPayload,
  decodeHandoffUrl,
  encodeHandoffUrl,
} from "../../src/domain/handoff";
import type { Terms } from "../../src/domain/types";

describe("handoff codec and verification", () => {
  const sampleTerms: Terms = {
    workerAlias: "Raju",
    hirerAlias: "Suresh",
    workLabel: "painting",
    startDate: "2026-12-07",
    plannedDays: 3,
    dailyRatePaise: 70000,
    rateUnit: "DAY",
    proposedAdvancePaise: 50000,
    paymentDueDate: "2026-12-13",
    currency: "INR",
  };
  const refDate = "2026-11-30";

  it("encodes and decodes agreement terms without loss", async () => {
    const payloadRes = await createHandoffPayload(
      sampleTerms,
      1,
      "HIRER",
      "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    );
    expect(payloadRes.ok).toBe(true);
    if (!payloadRes.ok) return;

    const url = encodeHandoffUrl(
      "http://localhost:8080/app/verify",
      payloadRes.value,
    );
    expect(url).toContain("http://localhost:8080/app/verify#");
    expect(url).toContain("w=Raju");
    expect(url).toContain("h=Suresh");

    const decoded = await decodeHandoffUrl(url, refDate);
    expect(decoded.ok).toBe(true);
    if (!decoded.ok) return;

    expect(decoded.value.terms.workerAlias).toBe("Raju");
    expect(decoded.value.terms.dailyRatePaise).toBe(70000);
    expect(decoded.value.revisionNo).toBe(1);
    expect(decoded.value.proposedBy).toBe("HIRER");
    expect(decoded.value.payloadDigest).toBe(payloadRes.value.payloadDigest);
    expect(decoded.value.revisionDigest).toBe(
      "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    );
  });

  it("fails verification with INTEGRITY_FAILED when payload has been tampered with", async () => {
    const payloadRes = await createHandoffPayload(sampleTerms, 1, "HIRER");
    expect(payloadRes.ok).toBe(true);
    if (!payloadRes.ok) return;

    const url = encodeHandoffUrl(
      "http://localhost:8080/app/verify",
      payloadRes.value,
    );
    // Tamper with daily rate in the URL fragment from 70000 to 90000
    const tampered = url.replace("r=70000", "r=90000");

    const decoded = await decodeHandoffUrl(tampered, refDate);
    expect(decoded.ok).toBe(false);
    if (decoded.ok) return;
    expect(decoded.code).toBe("INTEGRITY_FAILED");
  });

  it("rejects incomplete or malformed URLs", async () => {
    const decoded = await decodeHandoffUrl(
      "http://localhost:8080/app/verify#w=Raju",
      refDate,
    );
    expect(decoded.ok).toBe(false);
    if (decoded.ok) return;
    expect(decoded.code).toBe("INVALID_INPUT");
  });

  it("rejects invalid revision and proposer metadata instead of defaulting", async () => {
    const payloadRes = await createHandoffPayload(sampleTerms, 1, "HIRER");
    expect(payloadRes.ok).toBe(true);
    if (!payloadRes.ok) return;

    const url = encodeHandoffUrl(
      "http://localhost:8080/app/verify",
      payloadRes.value,
    );
    const invalidRevision = url.replace("v=1", "v=0");
    const revisionResult = await decodeHandoffUrl(invalidRevision, refDate);
    expect(revisionResult.ok).toBe(false);
    if (!revisionResult.ok) expect(revisionResult.code).toBe("INVALID_INPUT");

    const invalidProposer = url.replace("b=HIRER", "b=UNKNOWN");
    const proposerResult = await decodeHandoffUrl(invalidProposer, refDate);
    expect(proposerResult.ok).toBe(false);
    if (!proposerResult.ok) expect(proposerResult.code).toBe("INVALID_INPUT");
  });

  it("detects changes to valid proposer or revision metadata", async () => {
    const payloadRes = await createHandoffPayload(sampleTerms, 1, "HIRER");
    expect(payloadRes.ok).toBe(true);
    if (!payloadRes.ok) return;

    const url = encodeHandoffUrl(
      "http://localhost:8080/app/verify",
      payloadRes.value,
    );
    for (const tampered of [
      url.replace("v=1", "v=2"),
      url.replace("b=HIRER", "b=WORKER"),
    ]) {
      const result = await decodeHandoffUrl(tampered, refDate);
      expect(result.ok).toBe(false);
      if (!result.ok) expect(result.code).toBe("INTEGRITY_FAILED");
    }
  });

  it("rejects creating payloads with invalid metadata", async () => {
    const zeroRevision = await createHandoffPayload(sampleTerms, 0, "HIRER");
    const invalidRole = await createHandoffPayload(
      sampleTerms,
      1,
      "OTHER" as "HIRER",
    );
    expect(zeroRevision.ok).toBe(false);
    expect(invalidRole.ok).toBe(false);
  });
});
