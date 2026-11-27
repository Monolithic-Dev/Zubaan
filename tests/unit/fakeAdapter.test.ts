import { expect, it } from "vitest";
import { FakeAsrAdapter } from "../../src/voice/fakeAdapter";
import type { TurnContext } from "../../src/voice/types";
it("keeps sample provenance and rejects a fake live turn", async () => {
  const context = {
    sessionId: "s",
    generation: 1,
    turnId: "t",
    role: "WORKER",
    locale: "hi-IN",
    revisionId: null,
    revisionDigest: null,
    expected: "PROPOSAL",
    source: "SAMPLE",
    expectedField: null,
    checkKey: null,
    eventId: null,
    eventDigest: null,
    referenceDate: "2026-11-27",
  } as TurnContext;
  const fake = new FakeAsrAdapter("synthetic");
  const events: string[] = [];
  expect(fake.start({ ...context, source: "LIVE_ASR" }, () => {}).ok).toBe(
    false,
  );
  expect(
    fake.start(context, (event) => {
      if (event.type === "FINAL") events.push(event.input.context.source);
    }),
  ).toMatchObject({ ok: true });
  await Promise.resolve();
  expect(events).toEqual(["SAMPLE"]);
});
