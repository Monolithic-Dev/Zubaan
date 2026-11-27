import { expect, it } from "vitest";
import { normalize } from "../../src/nlp/normalize";
import { parseMoney, parseWholeDays } from "../../src/nlp/numbers";
const tokens = (text: string) => {
  const result = normalize(text);
  if (!result.ok) throw new Error("invalid");
  return result.value.tokens;
};
it("parses exact rupee and day values", () => {
  expect(parseMoney(tokens("700 rupees"), "RUPEES")).toMatchObject({
    status: "MATCH",
    value: 70000,
  });
  expect(parseWholeDays(tokens("three days"))).toMatchObject({
    status: "MATCH",
    value: 3,
  });
});
