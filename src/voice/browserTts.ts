import {
  MAX_TURN_CHARS,
  TTS_TIMEOUT_MS,
  TTS_VOICE_LOAD_TIMEOUT_MS,
} from "../app/config";
import type { Locale, Result } from "../domain/types";
import type { EffectToken, TtsAdapter, VoiceInfo } from "./types";

const unavailable = (): Result<void> => ({
  ok: false,
  code: "TTS_UNAVAILABLE",
  messageKey: "voice.ttsUnavailable",
  retryable: true,
});
const normalized = (value: string) => value.toLowerCase().replaceAll("_", "-");
export function selectVoice(
  voices: readonly VoiceInfo[],
  locale: Locale,
): VoiceInfo | null {
  const language = normalized(locale).split("-")[0];
  return (
    [...voices]
      .filter((voice) => normalized(voice.lang).split("-")[0] === language)
      .sort(
        (a, b) =>
          Number(normalized(b.lang) === normalized(locale)) -
            Number(normalized(a.lang) === normalized(locale)) ||
          Number(b.localService) - Number(a.localService) ||
          Number(b.default) - Number(a.default) ||
          a.voiceURI.localeCompare(b.voiceURI),
      )[0] ?? null
  );
}
export class BrowserTtsAdapter implements TtsAdapter {
  private operation = 0;
  private settle: ((result: Result<void>) => void) | null = null;
  constructor(
    private readonly synthesis: SpeechSynthesis | null,
    private readonly utteranceFactory: (
      text: string,
    ) => SpeechSynthesisUtterance = (text) =>
      new SpeechSynthesisUtterance(text),
  ) {}
  voices(): readonly VoiceInfo[] {
    try {
      return (
        this.synthesis
          ?.getVoices()
          .map(
            ({ voiceURI, name, lang, localService, default: isDefault }) => ({
              voiceURI,
              name,
              lang,
              localService,
              default: isDefault,
            }),
          ) ?? []
      );
    } catch {
      return [];
    }
  }
  idle(): boolean {
    return (
      !this.synthesis || (!this.synthesis.speaking && !this.synthesis.pending)
    );
  }
  async speak(
    text: string,
    locale: Locale,
    token: EffectToken,
  ): Promise<Result<void>> {
    if (token.locale !== locale || token.expected !== "READBACK")
      return unavailable();
    if (!this.synthesis || !this.idle()) return unavailable();
    if (!text.trim() || Array.from(text).length > MAX_TURN_CHARS)
      return {
        ok: false,
        code: "INVALID_INPUT",
        messageKey: "voice.invalidInput",
        retryable: false,
      };
    const id = ++this.operation;
    let voice = selectVoice(this.voices(), locale);
    if (!voice) {
      await new Promise<void>((resolve) => {
        const timer = setTimeout(done, TTS_VOICE_LOAD_TIMEOUT_MS);
        const synthesis = this.synthesis!;
        function done() {
          clearTimeout(timer);
          synthesis.removeEventListener("voiceschanged", done);
          resolve();
        }
        synthesis.addEventListener("voiceschanged", done);
      });
      if (id !== this.operation)
        return {
          ok: false,
          code: "ABORTED",
          messageKey: "voice.aborted",
          retryable: false,
        };
      voice = selectVoice(this.voices(), locale);
    }
    if (!voice) return unavailable();
    const nativeVoice = this.synthesis
      .getVoices()
      .find((item) => item.voiceURI === voice.voiceURI);
    if (!nativeVoice) return unavailable();
    return new Promise<Result<void>>((resolve) => {
      const utterance = this.utteranceFactory(text);
      utterance.voice = nativeVoice;
      utterance.lang = nativeVoice.lang;
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 1;
      let completed = false;
      const finish = (result: Result<void>) => {
        if (completed) return;
        completed = true;
        clearTimeout(timer);
        utterance.onend = utterance.onerror = null;
        this.settle = null;
        resolve(result);
      };
      const timer = setTimeout(() => {
        if (id === this.operation) {
          this.synthesis?.cancel();
          finish({
            ok: false,
            code: "TIMEOUT",
            messageKey: "voice.timeout",
            retryable: true,
          });
        }
      }, TTS_TIMEOUT_MS);
      this.settle = finish;
      utterance.onend = () =>
        finish(
          id === this.operation
            ? { ok: true, value: undefined }
            : {
                ok: false,
                code: "ABORTED",
                messageKey: "voice.aborted",
                retryable: false,
              },
        );
      utterance.onerror = () => finish(unavailable());
      try {
        this.synthesis!.speak(utterance);
      } catch {
        finish(unavailable());
      }
    });
  }
  cancel(): void {
    ++this.operation;
    this.settle?.({
      ok: false,
      code: "ABORTED",
      messageKey: "voice.aborted",
      retryable: false,
    });
    try {
      this.synthesis?.cancel();
    } catch {
      /* state remains unavailable */
    }
  }
}
