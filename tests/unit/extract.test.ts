import { expect, it } from "vitest";
import { extract } from "../../src/nlp/extract";
import { extractAnswer } from "../../src/nlp/answer";
import type { InputEvent, TurnContext } from "../../src/voice/types";

function proposal(text: string, source: "TEXT" | "SAMPLE" = "SAMPLE") {
  const context: TurnContext = {
    sessionId: "session",
    generation: 0,
    turnId: "turn",
    role: "WORKER",
    locale: "hi-IN",
    revisionId: null,
    revisionDigest: null,
    expected: "PROPOSAL",
    source,
    expectedField: null,
    checkKey: null,
    eventId: null,
    eventDigest: null,
    referenceDate: "2026-11-27",
  };
  const input: InputEvent = { context, text, confidence: null, isFinal: true };
  return extract(input, {}, context);
}

it("extracts the day count, per-day rate, and proposed advance from a mixed-language offer", () => {
  const candidate = proposal(
    "Teen din painting, saat sau rupaye roz, paanch sau advance.",
  );
  expect(candidate.patch).toMatchObject({
    plannedDays: 3,
    dailyRatePaise: 70000,
    rateUnit: "DAY",
    proposedAdvancePaise: 50000,
  });
  expect(candidate.fieldSources).toMatchObject({
    plannedDays: "SAMPLE",
    dailyRatePaise: "SAMPLE",
    proposedAdvancePaise: "SAMPLE",
  });
  expect(candidate.missing).toContain("paymentDueDate");
  expect(candidate.status).toBe("CLARIFY");
});

it("extracts Devanagari numbers and leaves multiple dates for clarification", () => {
  const candidate = proposal(
    "तीन दिन काम, सात सौ रुपये प्रति दिन, पाँच सौ अग्रिम, शुरू 7 Dec 2026 और भुगतान 13 Dec 2026",
  );
  expect(candidate.patch).toMatchObject({
    plannedDays: 3,
    dailyRatePaise: 70000,
    proposedAdvancePaise: 50000,
  });
  expect(candidate.patch.startDate).toBeUndefined();
  expect(candidate.ambiguous).toContain("dates");
});

it("parses Hindi and English rate-unit teach-back without treating amount alone as comprehension", () => {
  expect(extractAnswer("सात सौ रुपये रोज़", "LIVE_ASR")).toEqual({
    amountPaise: 70000,
    unit: "DAY",
    source: "LIVE_ASR",
  });
  expect(extractAnswer("2100 total", "TEXT")).toEqual({
    amountPaise: 210000,
    unit: "TOTAL",
    source: "TEXT",
  });
  expect(extractAnswer("700", "TEXT")).toEqual({
    amountPaise: 70000,
    unit: null,
    source: "TEXT",
  });
});
