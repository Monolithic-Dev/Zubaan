import { expect, it } from "vitest";
import { normalize } from "../../src/nlp/normalize";
import {
  numberGroups,
  parseMoney,
  parseWholeDays,
} from "../../src/nlp/numbers";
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
it("parses Hindi and Hinglish compound hundreds without mixing adjacent fields", () => {
  expect(parseMoney(tokens("सात सौ रुपये रोज़"), "RUPEES")).toMatchObject({
    status: "MATCH",
    value: 70000,
  });
  expect(parseMoney(tokens("paanch sau rupees"), "RUPEES")).toMatchObject({
    status: "MATCH",
    value: 50000,
  });
  expect(parseWholeDays(tokens("teen"))).toMatchObject({
    status: "MATCH",
    value: 3,
  });
});

it("rejects absent, multiple, and malformed money groups", () => {
  expect(parseMoney(tokens("rupees"), "RUPEES")).toMatchObject({
    status: "MISSING",
    reason: "money.missing",
  });
  expect(parseMoney(tokens("700 and 800 rupees"), "RUPEES")).toMatchObject({
    status: "MISSING",
    reason: "money.missing",
  });
  expect(numberGroups(tokens("1.5 2"))).toEqual([]);
});

it("converts decimal rupees to paise and rejects unsafe amounts", () => {
  expect(parseMoney(tokens("1.25 rupees"), "RUPEES")).toMatchObject({
    status: "MATCH",
    value: 125,
  });
  expect(
    parseMoney(tokens("999999999999999999999 rupees"), "RUPEES"),
  ).toMatchObject({ status: "UNSUPPORTED", reason: "money.range" });
});

it("accepts zero as a money value but rejects zero, fractional, and excessive work days", () => {
  expect(parseMoney(tokens("zero rupees"), "RUPEES")).toMatchObject({
    status: "MATCH",
    value: 0,
  });
  for (const input of ["0", "1.5", "31"]) {
    expect(parseWholeDays(tokens(input))).toMatchObject({
      status: "MISSING",
      reason: "days.missing",
    });
  }
});

it("bounds contiguous number groups to five tokens", () => {
  expect(numberGroups(tokens("one two three four five six"))).toHaveLength(2);
});
