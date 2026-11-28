import { describe, expect, it } from "vitest";
import { parseDateCandidate } from "../../src/nlp/dates";
import { normalize } from "../../src/nlp/normalize";

function tokens(text: string) {
  const result = normalize(text);
  if (!result.ok) throw new Error("Expected test phrase to normalize");
  return result.value.tokens;
}

describe("bounded month and day parsing", () => {
  it("reports a missing date when no supported month is present", () => {
    expect(parseDateCandidate(tokens("pay on 7"), "2026-11-27", null)).toEqual({
      status: "MISSING",
      reason: "date.missing",
    });
  });

  it("requires a numeric day next to a supported month", () => {
    expect(
      parseDateCandidate(tokens("december 2026"), "2026-11-27", null),
    ).toEqual({ status: "MISSING", reason: "date.dayMissing" });
  });

  it("accepts the day before a month and defaults to the reference year", () => {
    const input = "7 dec";
    const dayStart = input.indexOf("7");
    const result = parseDateCandidate(
      tokens(input),
      "2026-11-27",
      "2030-01-01",
    );
    expect(result).toEqual({
      status: "MATCH",
      value: "2026-12-07",
      span: { value: "2026-12-07", start: dayStart, end: dayStart + 1 },
    });
  });

  it("accepts the day after a month and an explicit year", () => {
    const input = "november 30 2027";
    const dayStart = input.indexOf("30");
    expect(parseDateCandidate(tokens(input), "2026-11-27", null)).toEqual({
      status: "MATCH",
      value: "2027-11-30",
      span: { value: "2027-11-30", start: dayStart, end: dayStart + 2 },
    });
  });

  it("rejects impossible calendar dates instead of normalizing them", () => {
    expect(
      parseDateCandidate(tokens("november 31 2026"), "2026-11-27", null),
    ).toEqual({ status: "UNSUPPORTED", reason: "date.invalid" });
  });
});
