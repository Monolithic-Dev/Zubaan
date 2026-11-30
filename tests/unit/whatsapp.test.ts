import { describe, expect, it } from "vitest";
import {
  formatWhatsAppAgreementMessage,
  buildWhatsAppShareUrl,
} from "../../src/domain/whatsapp";
import type { Terms } from "../../src/domain/types";

describe("WhatsApp Agreement Dispatcher", () => {
  const sampleTerms: Terms = {
    workerAlias: "Ramesh",
    hirerAlias: "Suresh",
    workLabel: "Painting",
    startDate: "2026-12-01",
    plannedDays: 4,
    dailyRatePaise: 70000,
    rateUnit: "DAY",
    proposedAdvancePaise: 50000,
    paymentDueDate: "2026-12-05",
    currency: "INR",
  };

  it("formats bilingual agreement message with breakdown and security hash", () => {
    const text = formatWhatsAppAgreementMessage({
      terms: sampleTerms,
      workerName: "Ramesh Kumar",
      contractorName: "Suresh Sharma",
      revisionDigest:
        "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
      verificationUrl: "https://zubaan.app/app/verify#w=payload",
    });

    expect(text).toContain("Zubaan work-terms proposal");
    expect(text).toContain("Ramesh Kumar");
    expect(text).toContain("Suresh Sharma");
    expect(text).toContain("4 दिन");
    expect(text).toContain("₹700/दिन");
    expect(text).toContain("₹2800"); // 700 * 4
    expect(text).toContain("₹500"); // Advance
    expect(text).toContain("Proposed advance (not confirmed as paid)");
    expect(text).toContain("Proposal only. This message records no acceptance");
    expect(text).not.toContain("Advance Paid");
    expect(text).not.toContain("Balance Due");
    expect(text).toContain("does not authenticate the sender");
    expect(text).toContain("e3b0c44298fc");
    expect(text).toContain("https://zubaan.app/app/verify#w=payload");
  });

  it("builds correct WhatsApp intent URLs with encoded parameters", () => {
    const url = buildWhatsAppShareUrl(
      {
        terms: sampleTerms,
        workerName: "Ramesh",
      },
      "+91 98765 43210",
    );

    expect(url).toContain("https://api.whatsapp.com/send?");
    expect(url).toContain("phone=%2B919876543210");
    expect(url).toContain("text=");
    expect(decodeURIComponent(url)).toContain("Zubaan work-terms proposal");
  });

  it("handles missing advance gracefully", () => {
    const termsWithoutAdvance: Terms = {
      ...sampleTerms,
      proposedAdvancePaise: 0,
    };

    const text = formatWhatsAppAgreementMessage({
      terms: termsWithoutAdvance,
    });

    expect(text).not.toContain("Proposed advance");
    expect(text).toContain("₹2800");
  });
});
