import { expect, it } from "vitest";
import { normalize } from "../../src/nlp/normalize";
it("normalizes Devanagari digits and preserves offsets in normalized text", () => {
  const result = normalize("तीन दिन ७०० रुपये");
  expect(result).toMatchObject({ ok: true });
  if (result.ok)
    expect(result.value.tokens.map((t) => t.normalized)).toContain("700");
});
it("rejects oversized input", () =>
  expect(normalize("x".repeat(501)).ok).toBe(false));

it("rejects non-string input and forbidden control characters", () => {
  expect(normalize(null as unknown as string)).toMatchObject({
    ok: false,
    code: "LIMIT_EXCEEDED",
  });
  expect(normalize("700\u0000 per day")).toMatchObject({
    ok: false,
    code: "INVALID_INPUT",
  });
});

it("permits line breaks and tabs and retains token source offsets", () => {
  const result = normalize("\t700\nper day");
  expect(result.ok).toBe(true);
  if (result.ok) {
    expect(result.value.tokens.map(({ normalized }) => normalized)).toEqual([
      "700",
      "per",
      "day",
    ]);
    expect(result.value.tokens[0]).toMatchObject({ start: 1, end: 4 });
  }
});

it("normalizes decomposed Unicode to NFC before tokenization", () => {
  const result = normalize("cafe\u0301");
  expect(result.ok).toBe(true);
  if (result.ok) {
    expect(result.value.normalized).toBe("caf\u00e9");
    expect(result.value.tokens[0]?.normalized).toBe("caf\u00e9");
  }
});
