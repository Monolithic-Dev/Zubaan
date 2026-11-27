import { expect, it } from "vitest";
import { evaluateCheck } from "../../src/dialogue/comprehension";
const terms = {
  workerAlias: "R",
  hirerAlias: "H",
  workLabel: "x",
  startDate: "2026-12-07",
  plannedDays: 3,
  dailyRatePaise: 70000,
  rateUnit: "DAY",
  proposedAdvancePaise: 0,
  paymentDueDate: "2026-12-13",
  currency: "INR",
} as const;
it("requires amount and DAY for the rate check", () => {
  expect(
    evaluateCheck(
      "RATE_UNIT",
      { amountPaise: 70000, unit: "DAY", source: "MANUAL" },
      terms,
    ),
  ).toBe("MATCH");
  expect(
    evaluateCheck(
      "RATE_UNIT",
      { amountPaise: 70000, unit: "TOTAL", source: "MANUAL" },
      terms,
    ),
  ).toBe("MISMATCH");
  expect(evaluateCheck("RATE_UNIT", undefined, terms)).toBe("UNKNOWN");
});
