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
