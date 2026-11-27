import { expect, it } from "vitest";
import { canonical } from "../../src/export/canonical";
it("normalizes NFC and sorts object keys deterministically", () => {
  expect(canonical({ z: "é", a: 1 })).toMatchObject({
    ok: true,
    value: '{"a":1,"z":"é"}',
  });
  expect(canonical({ a: undefined }).ok).toBe(true);
});
