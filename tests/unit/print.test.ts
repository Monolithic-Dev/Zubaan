import { expect, it } from "vitest";
import type { ExportSnapshot } from "../../src/export/snapshot";
import { toPrintModel } from "../../src/export/print";

it("builds a disclaimer-bearing print model", () => {
  const snapshot = {
    record: {
      recordId: "r",
      path: "PERSONAL",
      revisions: [
        {
          terms: {
            workerAlias: "a",
            hirerAlias: "b",
            workLabel: "c",
            dailyRatePaise: 100,
            plannedDays: 1,
            proposedAdvancePaise: 0,
            startDate: "2026-01-01",
            paymentDueDate: "2026-01-02",
          },
          source: "TEXT",
        },
      ],
    },
    snapshotDigest: "d",
  } as unknown as ExportSnapshot;
  expect(toPrintModel(snapshot).disclaimer).toContain("not identity proof");
});
