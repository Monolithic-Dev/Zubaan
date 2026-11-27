import { expect, it } from "vitest";
import { nextPrompt } from "../../src/dialogue/policy";
it("asks one missing field at a time and uses readback stage", () => {
  expect(nextPrompt("DRAFT", "en-IN", {})).toMatchObject({
    key: "slot.workerAlias",
    expected: "SLOT",
  });
  expect(nextPrompt("READBACK", "hi-IN", {})).toMatchObject({
    key: "readback",
    locale: "hi-IN",
  });
});
