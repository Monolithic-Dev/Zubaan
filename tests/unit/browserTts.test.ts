import { describe, expect, it } from "vitest";
import { BrowserTtsAdapter, selectVoice } from "../../src/voice/browserTts";
import type { EffectToken } from "../../src/voice/types";
const voices = [
  {
    voiceURI: "remote-hi",
    name: "Hindi remote",
    lang: "hi-IN",
    localService: false,
    default: true,
  },
  {
    voiceURI: "local-hi",
    name: "Hindi local",
    lang: "hi-IN",
    localService: true,
    default: false,
  },
  {
    voiceURI: "en",
    name: "English",
    lang: "en-US",
    localService: true,
    default: true,
  },
];
describe("selectVoice", () => {
  it("prefers exact local voice", () =>
    expect(selectVoice(voices, "hi-IN")?.voiceURI).toBe("local-hi"));
  it("allows same language but never substitutes English for Hindi", () => {
    expect(selectVoice(voices, "en-IN")?.voiceURI).toBe("en");
    expect(selectVoice([voices[2]!], "hi-IN")).toBeNull();
  });
});
const token: EffectToken = {
  sessionId: "s",
  generation: 1,
  turnId: "t",
  expected: "READBACK",
  role: "WORKER",
  locale: "hi-IN",
  revisionId: null,
  revisionDigest: null,
  eventId: null,
  eventDigest: null,
};
it("reports completion only after native onend", async () => {
  const nativeVoice = { ...voices[1]! } as SpeechSynthesisVoice;
  let utterance: SpeechSynthesisUtterance | null = null;
  const synthesis = {
    getVoices: () => [nativeVoice],
    speaking: false,
    pending: false,
    speak: (item: SpeechSynthesisUtterance) => {
      utterance = item;
    },
    cancel: () => {},
  } as unknown as SpeechSynthesis;
  const adapter = new BrowserTtsAdapter(
    synthesis,
    (text) =>
      ({
        text,
        onend: null,
        onerror: null,
      }) as unknown as SpeechSynthesisUtterance,
  );
  let settled = false;
  const result = adapter.speak("fixed prompt", "hi-IN", token).then((value) => {
    settled = true;
    return value;
  });
  await Promise.resolve();
  expect(settled).toBe(false);
  (utterance as SpeechSynthesisUtterance | null)?.onend?.(
    {} as SpeechSynthesisEvent,
  );
  expect((await result).ok).toBe(true);
});
it("cannot claim delivery for a canceled utterance", async () => {
  const nativeVoice = { ...voices[1]! } as SpeechSynthesisVoice;
  const synthesis = {
    getVoices: () => [nativeVoice],
    speaking: false,
    pending: false,
    speak: () => {},
    cancel: () => {},
  } as unknown as SpeechSynthesis;
  const adapter = new BrowserTtsAdapter(
    synthesis,
    (text) =>
      ({
        text,
        onend: null,
        onerror: null,
      }) as unknown as SpeechSynthesisUtterance,
  );
  const result = adapter.speak("fixed prompt", "hi-IN", token);
  await Promise.resolve();
  adapter.cancel();
  expect(await result).toMatchObject({ ok: false, code: "ABORTED" });
});
