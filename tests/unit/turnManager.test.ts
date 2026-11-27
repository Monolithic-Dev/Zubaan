import { expect, it, vi } from "vitest";
import { createPreflightTurnManager } from "../../src/voice/turnManager";
import type {
  AsrAdapter,
  AsrEvent,
  TtsAdapter,
  TurnContext,
} from "../../src/voice/types";
function fixture() {
  let emit: ((event: AsrEvent) => void) | null = null;
  let context: TurnContext | null = null;
  let n = 0;
  const asr: AsrAdapter = {
    capabilities: () => ({
      supported: true,
      secureContext: true,
      provider: "mock",
      localProcessing: "UNKNOWN",
    }),
    start: vi.fn((ctx, callback) => {
      context = ctx;
      emit = callback;
      return { ok: true as const, value: undefined };
    }),
    stop: vi.fn(),
    abort: vi.fn(),
  };
  const tts: TtsAdapter = {
    voices: () => [],
    speak: vi.fn(async () => ({ ok: true as const, value: undefined })),
    cancel: vi.fn(),
  };
  const manager = createPreflightTurnManager({
    asr,
    tts,
    newId: () => String(++n),
    isSecure: () => true,
    cryptoAvailable: () => true,
    speechIdle: () => true,
    selectedVoice: () => null,
    fixtures: { sample: "fictional" },
    prompts: { "hi-IN": "fixed", "en-IN": "fixed" },
  });
  return {
    manager,
    asr,
    send: (entry: AsrEvent) => emit?.(entry),
    getContext: () => context!,
  };
}
it("requires explicit consent before calling native ASR", () => {
  const f = fixture();
  expect(f.manager.beginMic()).toMatchObject({ ok: false, code: "NO_CONSENT" });
  expect(f.asr.start).not.toHaveBeenCalled();
});
it("ignores a late final after cancellation", () => {
  const f = fixture();
  f.manager.grantMicConsent();
  f.manager.beginMic();
  const ctx = f.getContext();
  f.send({ type: "STARTED", context: ctx });
  f.manager.cancel();
  f.send({
    type: "FINAL",
    input: { context: ctx, text: "late", confidence: null, isFinal: true },
  });
  f.send({ type: "ENDED", context: ctx });
  expect(f.manager.snapshot().final).toBeNull();
});
it("labels typed and sample inputs distinctly", () => {
  const f = fixture();
  expect(f.manager.runSample("sample").ok).toBe(true);
  expect(f.manager.snapshot().source).toBe("SAMPLE");
  expect(f.manager.submitText("fictional text").ok).toBe(true);
  expect(f.manager.snapshot().source).toBe("TEXT");
});
it("quarantines a startup that never reports native end", () => {
  vi.useFakeTimers();
  try {
    const f = fixture();
    f.manager.grantMicConsent();
    expect(f.manager.beginMic().ok).toBe(true);
    vi.advanceTimersByTime(5000);
    expect(f.manager.snapshot().error).toBe("TIMEOUT");
    expect(f.asr.abort).toHaveBeenCalledOnce();
    vi.advanceTimersByTime(3000);
    expect(f.manager.snapshot().asrQuarantined).toBe(true);
    expect(f.manager.snapshot().canStartMic).toBe(false);
  } finally {
    vi.useRealTimers();
  }
});
it("does not overlap turns and clears consent on locale change", () => {
  const f = fixture();
  f.manager.grantMicConsent();
  expect(f.manager.beginMic().ok).toBe(true);
  expect(f.manager.beginMic()).toMatchObject({
    ok: false,
    code: "INVALID_STATE",
  });
  expect(f.asr.start).toHaveBeenCalledOnce();
  f.manager.selectLocale("en-IN");
  expect(f.manager.snapshot().micConsent).toBe(false);
  expect(f.manager.snapshot().final).toBeNull();
});
it("requires separate playback consent", async () => {
  const f = fixture();
  expect(await f.manager.playPrompt()).toMatchObject({
    ok: false,
    code: "NO_CONSENT",
  });
  f.manager.grantTtsConsent();
  expect((await f.manager.playPrompt()).ok).toBe(true);
  expect(f.manager.snapshot().voicePlayed).toBe(true);
});
