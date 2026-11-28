import { describe, expect, it } from "vitest";
import {
  currentDecisions,
  lastWorkDate,
  plannedTotal,
  sourceSummary,
} from "../../src/domain/selectors";
import type { RecordCandidate, Source } from "../../src/domain/types";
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

describe("record selectors", () => {
  const record = (
    fieldSources: Record<string, Source> | undefined,
    decisions: { revisionId: string; outcome: "ACCEPT" | "DECLINE" }[] = [],
  ) =>
    ({
      currentRevisionId: "revision-current",
      revisions: fieldSources === undefined ? [] : [{ fieldSources }],
      decisions,
    }) as unknown as RecordCandidate;

  it("uses the manual fallback when a record has no revision sources", () => {
    expect(sourceSummary(record(undefined))).toBe("MANUAL");
  });

  it("returns the single source shared by every field", () => {
    expect(
      sourceSummary(record({ plannedDays: "TEXT", dailyRatePaise: "TEXT" })),
    ).toBe("TEXT");
  });

  it("marks records with different field sources as mixed", () => {
    expect(
      sourceSummary(
        record({ plannedDays: "TEXT", dailyRatePaise: "LIVE_ASR" }),
      ),
    ).toBe("MIXED");
  });

  it("returns only decisions attached to the current revision", () => {
    const current = {
      revisionId: "revision-current",
      outcome: "ACCEPT",
    } as const;
    const stale = { revisionId: "revision-old", outcome: "DECLINE" } as const;
    expect(currentDecisions(record(undefined, [stale, current]))).toEqual([
      current,
    ]);
  });
});
