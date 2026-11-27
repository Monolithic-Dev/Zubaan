import { expect, it } from "vitest";
import { diffTerms } from "../../src/domain/revision";
import { canonical } from "../../src/export/canonical";
const a = {
  workerAlias: "Raju",
  hirerAlias: "Suresh ji",
  workLabel: "painting",
  startDate: "2026-12-07",
  plannedDays: 3,
  dailyRatePaise: 70000,
  rateUnit: "DAY",
  proposedAdvancePaise: 50000,
  paymentDueDate: "2026-12-13",
  currency: "INR",
} as const;
it("finds one material date change and stable canonical order", () => {
  expect(diffTerms(a, { ...a, paymentDueDate: "2026-12-12" })).toEqual([
    "paymentDueDate",
  ]);
  expect(canonical({ b: 1, a: 2 })).toMatchObject({
    ok: true,
    value: '{"a":2,"b":1}',
  });
});
