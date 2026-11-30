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
      "mock-rev-digest-1234",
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
    expect(decoded.value.termsDigest).toBe(payloadRes.value.termsDigest);
    expect(decoded.value.revisionDigest).toBe("mock-rev-digest-1234");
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
});
