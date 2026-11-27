import { describe, expect, it, vi } from "vitest";
import { BrowserAsrAdapter } from "../../src/voice/browserAsr";
import type { Recognition } from "../../src/voice/webSpeechTypes";
import type { AsrEvent, TurnContext } from "../../src/voice/types";

const context: TurnContext = {
  sessionId: "s",
  generation: 1,
  turnId: "t",
  role: "WORKER",
  locale: "hi-IN",
  revisionId: null,
  revisionDigest: null,
  expected: "PROPOSAL",
  source: "LIVE_ASR",
  expectedField: null,
  checkKey: null,
  eventId: null,
  eventDigest: null,
  referenceDate: "2026-11-27",
};
function fixture() {
  const native = {
    lang: "",
    continuous: true,
    interimResults: false,
    maxAlternatives: 0,
    onstart: null,
    onresult: null,
    onerror: null,
    onend: null,
    start: vi.fn(),
    stop: vi.fn(),
    abort: vi.fn(),
  } as Recognition;
  const adapter = new BrowserAsrAdapter({
    create: () => native,
    secure: () => true,
  });
  const events: AsrEvent[] = [];
  return {
    native,
    adapter,
    events,
    begin: () => adapter.start(context, (event) => events.push(event)),
  };
}
describe("BrowserAsrAdapter", () => {
  it("does not request capture without support or secure context", () => {
    expect(
      new BrowserAsrAdapter({ create: null, secure: () => true }).start(
        context,
        () => {},
      ).ok,
    ).toBe(false);
    expect(
      new BrowserAsrAdapter({
        create: () => fixture().native,
        secure: () => false,
      }).capabilities().supported,
    ).toBe(false);
  });
  it("requests but only reports STARTED after native callback", () => {
    const f = fixture();
    expect(f.begin().ok).toBe(true);
    expect(f.events).toEqual([]);
    f.native.onstart?.();
    expect(f.events.map((e) => e.type)).toEqual(["STARTED"]);
    expect(f.native.lang).toBe("hi-IN");
  });
  it("buffers indexed finals until end and ignores duplicate end", () => {
    const f = fixture();
    f.begin();
    f.native.onresult?.({
      resultIndex: 0,
      results: [{ isFinal: false, 0: { transcript: "temporary" } }],
    });
    expect(f.events.some((e) => e.type === "FINAL")).toBe(false);
    f.native.onresult?.({
      resultIndex: 0,
      results: [
        { isFinal: true, 0: { transcript: "three", confidence: 0.8 } },
        { isFinal: true, 0: { transcript: "days", confidence: 0.7 } },
      ],
    });
    f.native.onend?.();
    expect(f.events.filter((e) => e.type === "FINAL")).toHaveLength(1);
    expect(f.events.find((e) => e.type === "FINAL")).toMatchObject({
      input: { text: "three days", confidence: 0.7 },
    });
  });
  it("fails closed on contradictory final", () => {
    const f = fixture();
    f.begin();
    f.native.onresult?.({
      resultIndex: 0,
      results: [{ isFinal: true, 0: { transcript: "three" } }],
    });
    f.native.onresult?.({
      resultIndex: 0,
      results: [{ isFinal: true, 0: { transcript: "four" } }],
    });
    f.native.onend?.();
    expect(f.events.map((e) => e.type)).toContain("ERROR");
    expect(f.events.map((e) => e.type)).not.toContain("FINAL");
  });
  it("keeps stop distinct from cancellation and discards late finals", () => {
    const f = fixture();
    f.begin();
    f.adapter.stop();
    expect(f.native.stop).toHaveBeenCalledOnce();
    const late = f.native.onresult;
    f.adapter.abort();
    late?.({
      resultIndex: 0,
      results: [{ isFinal: true, 0: { transcript: "late" } }],
    });
    f.native.onend?.();
    expect(f.events.some((e) => e.type === "FINAL")).toBe(false);
  });
  it("rejects overlong results", () => {
    const f = fixture();
    f.begin();
    f.native.onresult?.({
      resultIndex: 0,
      results: [{ isFinal: true, 0: { transcript: "अ".repeat(501) } }],
    });
    f.native.onend?.();
    expect(f.events).toContainEqual({
      type: "ERROR",
      context,
      code: "LIMIT_EXCEEDED",
    });
  });
});
