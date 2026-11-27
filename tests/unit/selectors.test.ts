import { expect, it } from "vitest";
import { plannedTotal, lastWorkDate } from "../../src/domain/selectors";
it("derives planned total and contiguous last work date", () => {
  const terms = {
    workerAlias: "a",
    hirerAlias: "b",
    workLabel: "x",
    startDate: "2026-12-07",
    plannedDays: 3,
    dailyRatePaise: 70000,
    rateUnit: "DAY",
    proposedAdvancePaise: 0,
    paymentDueDate: "2026-12-13",
    currency: "INR",
  } as const;
  expect(plannedTotal(terms)).toBe(210000);
  expect(lastWorkDate(terms)).toBe("2026-12-09");
});
