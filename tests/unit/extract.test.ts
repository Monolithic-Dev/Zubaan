import { expect, it } from "vitest";
import { extract } from "../../src/nlp/extract";
import { extractAnswer } from "../../src/nlp/answer";
import type { Terms } from "../../src/domain/types";
import type { InputEvent, TurnContext } from "../../src/voice/types";

function proposal(
  text: string,
  source: "TEXT" | "SAMPLE" = "SAMPLE",
  options: { isFinal?: boolean; draft?: Partial<Terms> } = {},
) {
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
  const input: InputEvent = {
    context,
    text,
    confidence: null,
    isFinal: options.isFinal ?? true,
  };
  return extract(input, options.draft ?? {}, context);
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

it("keeps malformed or ambiguous teach-back amounts unknown", () => {
  expect(extractAnswer("700\u0000 per day", "TEXT")).toEqual({
    amountPaise: null,
    unit: null,
    source: "TEXT",
  });
  expect(extractAnswer("700 and 800 per day", "TEXT")).toEqual({
    amountPaise: null,
    unit: "DAY",
    source: "TEXT",
  });
  expect(extractAnswer("9007199254740991 rupees", "TEXT")).toEqual({
    amountPaise: null,
    unit: null,
    source: "TEXT",
  });
  expect(extractAnswer("", "TEXT")).toEqual({
    amountPaise: null,
    unit: null,
    source: "TEXT",
  });
});

it("does not interpret interim, invalid, or empty proposal input", () => {
  expect(
    proposal("700 rupees per day", "TEXT", { isFinal: false }),
  ).toMatchObject({
    intent: "UNKNOWN",
    status: "CLARIFY",
    reason: "interim",
    patch: {},
  });
  expect(proposal("700\u0000 per day", "TEXT")).toMatchObject({
    intent: "UNKNOWN",
    status: "UNSUPPORTED",
    reason: "nlp.control",
  });
  expect(proposal("")).toMatchObject({
    intent: "PROPOSE",
    status: "CLARIFY",
    patch: {},
    missing: expect.arrayContaining(["workerAlias", "paymentDueDate"]),
  });
});

it("keeps zero or repeated day counts unresolved", () => {
  expect(proposal("0 days", "TEXT")).toMatchObject({
    patch: {},
    missing: expect.arrayContaining(["plannedDays"]),
  });
  expect(proposal("3 days and 4 days", "TEXT")).toMatchObject({
    ambiguous: ["plannedDays"],
    missing: expect.arrayContaining(["plannedDays"]),
  });
});

it("keeps repeated rates and advances ambiguous and does not infer a zero rate", () => {
  expect(
    proposal("700 rupees per day and 800 rupees per day", "TEXT"),
  ).toMatchObject({ ambiguous: ["dailyRatePaise"] });
  expect(proposal("500 advance and 600 advance", "TEXT")).toMatchObject({
    ambiguous: ["proposedAdvancePaise"],
  });
  expect(proposal("0 rupees per day", "TEXT")).toMatchObject({
    patch: {},
    missing: expect.arrayContaining(["dailyRatePaise", "rateUnit"]),
  });
});

it("classifies one explicit date but leaves purpose and multiple dates unresolved", () => {
  const start = proposal("start 7 Dec 2026", "TEXT");
  expect(start.patch.startDate).toBe("2026-12-07");
  expect(start.fieldSources.startDate).toBe("TEXT");

  const due = proposal("payment due 13 Dec 2026", "TEXT");
  expect(due.patch.paymentDueDate).toBe("2026-12-13");

  expect(proposal("7 Dec 2026", "TEXT").ambiguous).toContain("datePurpose");
  expect(proposal("7 Nov and 13 Dec", "TEXT").ambiguous).toContain("dates");
  expect(proposal("payment Dec 2026", "TEXT").ambiguous).toContain(
    "datePurpose",
  );
});

it("returns READY only when the bounded patch and existing draft cover all required fields", () => {
  const candidate = proposal(
    "3 days, 700 rupees per day, 500 advance, start 7 Dec 2026",
    "TEXT",
    {
      draft: {
        workerAlias: "Worker A",
        hirerAlias: "Hirer B",
        workLabel: "painting",
        paymentDueDate: "2026-12-13",
      },
    },
  );
  expect(candidate.status).toBe("READY");
  expect(candidate.missing).toEqual([]);
  expect(candidate.ambiguous).toEqual([]);
  expect(candidate.patch).toMatchObject({
    startDate: "2026-12-07",
    plannedDays: 3,
    dailyRatePaise: 70000,
    rateUnit: "DAY",
    proposedAdvancePaise: 50000,
    currency: "INR",
  });
});
