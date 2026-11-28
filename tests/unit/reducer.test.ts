import { expect, it } from "vitest";
import { createSession, reduce } from "../../src/domain/reducer";
it("requires explicit consent before leaving consent stage", () => {
  const s = createSession({
    sessionId: "s",
    recordId: "r",
    locale: "en-IN",
    referenceDate: "2026-11-27",
  });
  const next = reduce(s, {
    type: "GRANT_CONSENT",
    scope: "SAVE",
    at: "2026-11-27T00:00:00.000Z",
    source: "MANUAL",
  });
  expect(next.stage).toBe("DRAFT");
  expect(next.consents).toHaveLength(1);
});
it("invalidates generation on shared handover and decline", () => {
  let s = createSession({
    sessionId: "s",
    recordId: "r",
    locale: "en-IN",
    referenceDate: "2026-11-27",
  });
  s = reduce(s, {
    type: "GRANT_CONSENT",
    scope: "SHARED_REVIEW",
    at: "x",
    source: "MANUAL",
  });
  s = reduce(s, { type: "OPEN_SHARED" });
  expect(s.generation).toBe(1);
  s = reduce(s, { type: "HANDOVER", role: "HIRER" });
  expect(s.role).toBe("HIRER");
  expect(s.generation).toBe(2);
  s = reduce(s, { type: "DECIDE", outcome: "DECLINE", decision: {} });
  expect(s.stage).toBe("DECLINED");
  expect(s.generation).toBe(3);
});
