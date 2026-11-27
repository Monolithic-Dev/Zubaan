import { expect, it } from "vitest";
import {
  DEFAULT_LOCALE,
  ENABLE_LEDGER,
  MAX_TURN_CHARS,
  SYNTHETIC_ONLY,
} from "../../src/app/config";
it("keeps Phase 01 synthetic and bounded", () => {
  expect(SYNTHETIC_ONLY).toBe(true);
  expect(ENABLE_LEDGER).toBe(false);
  expect(DEFAULT_LOCALE).toBe("hi-IN");
  expect(MAX_TURN_CHARS).toBe(500);
});
