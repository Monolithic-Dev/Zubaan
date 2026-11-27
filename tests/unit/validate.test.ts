import { expect, it } from "vitest";
import {
  addCalendarDays,
  plannedTotal,
  validateTerms,
} from "../../src/domain/validate";
const terms = {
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
it("validates canonical fixture and derives totals/dates", () => {
  const result = validateTerms(terms, "2026-11-27");
  expect(result.ok).toBe(true);
  if (result.ok) {
    expect(plannedTotal(result.value)).toBe(210000);
    expect(addCalendarDays(result.value.startDate, 2)).toMatchObject({
      ok: true,
      value: "2026-12-09",
    });
  }
});
it("rejects unknown keys, invalid dates, and unsafe ranges", () => {
  expect(validateTerms({ ...terms, unknown: true }, "2026-11-27").ok).toBe(
    false,
  );
  expect(
    validateTerms({ ...terms, startDate: "2026-11-31" }, "2026-11-27").ok,
  ).toBe(false);
  expect(validateTerms({ ...terms, plannedDays: 0 }, "2026-11-27").ok).toBe(
    false,
  );
});
