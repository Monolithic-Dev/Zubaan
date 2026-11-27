import { MAX_TURN_CHARS } from "../app/config";
import type { ErrCode, Result } from "../domain/types";
import type { AsrAdapter, AsrEvent, TurnContext } from "./types";
import type { Recognition, RecognitionEnvironment } from "./webSpeechTypes";

const failure = (code: ErrCode): Result<void> => ({
  ok: false,
  code,
  messageKey: `voice.${code.toLowerCase()}`,
  retryable: code === "NO_SPEECH" || code === "NETWORK",
});
export function mapRecognitionError(value: string): ErrCode {
  if (
    [
      "not-allowed",
      "service-not-allowed",
      "NotAllowedError",
      "SecurityError",
    ].includes(value)
  )
    return "PERMISSION_DENIED";
  if (value === "network") return "NETWORK";
  if (value === "no-speech" || value === "nomatch") return "NO_SPEECH";
  if (value === "aborted") return "ABORTED";
  if (value === "InvalidStateError") return "INVALID_STATE";
  return "UNSUPPORTED";
}

export class BrowserAsrAdapter implements AsrAdapter {
  private active: Recognition | null = null;
  private canceled = false;
  private failed = false;
  private ended = false;
  constructor(private readonly environment: RecognitionEnvironment) {}
  capabilities() {
    const secureContext = this.environment.secure();
    return {
      supported: secureContext && this.environment.create !== null,
      secureContext,
      provider: "browser-web-speech",
      localProcessing: "UNKNOWN" as const,
    };
  }
  start(context: TurnContext, emit: (event: AsrEvent) => void): Result<void> {
    if (context.source !== "LIVE_ASR") return failure("INVALID_INPUT");
    if (this.active) return failure("INVALID_STATE");
    if (!this.capabilities().supported || !this.environment.create)
      return failure("UNSUPPORTED");
    let recognition: Recognition;
    try {
      recognition = this.environment.create();
    } catch {
      return failure("UNSUPPORTED");
    }
    this.active = recognition;
    this.canceled = false;
    this.failed = false;
    this.ended = false;
    const owned = Object.freeze({ ...context });
    const finals = new Map<
      number,
      { text: string; confidence: number | null }
    >();
    const current = () => this.active === recognition && !this.ended;
    const fail = (code: ErrCode) => {
      if (!current() || this.failed || this.canceled) return;
      this.failed = true;
      finals.clear();
      emit({ type: "ERROR", context: owned, code });
    };
    recognition.lang = context.locale;
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.onstart = () => {
      if (current() && !this.canceled)
        emit({ type: "STARTED", context: owned });
    };
    recognition.onspeechstart = () => {
      if (current()) this.environment.onActivity?.();
    };
    recognition.onresult = (event) => {
      if (!current() || this.canceled || this.failed) return;
      let interim = "";
      if (
        !Number.isInteger(event.resultIndex) ||
        event.resultIndex < 0 ||
        event.resultIndex > event.results.length
      ) {
        fail("INVALID_INPUT");
        return;
      }
      for (
        let index = event.resultIndex;
        index < event.results.length;
        index++
      ) {
        const result = event.results[index];
        const raw = result?.[0]?.transcript;
        if (!result || typeof raw !== "string") {
          fail("INVALID_INPUT");
          return;
        }
        const value = raw.trim();
        if (result.isFinal) {
          if (!value) continue;
          const prior = finals.get(index);
          if (prior && prior.text !== value) {
            fail("INVALID_INPUT");
            return;
          }
          const confidence = result[0].confidence;
          if (!prior)
            finals.set(index, {
              text: value,
              confidence:
                typeof confidence === "number" &&
                Number.isFinite(confidence) &&
                confidence >= 0 &&
                confidence <= 1
                  ? confidence
                  : null,
            });
        } else interim = `${interim} ${value}`.trim();
      }
      if (
        Array.from(
          [...finals.entries()]
            .sort((a, b) => a[0] - b[0])
            .map((item) => item[1].text)
            .join(" "),
        ).length > MAX_TURN_CHARS
      ) {
        fail("LIMIT_EXCEEDED");
        return;
      }
      if (interim) this.environment.onActivity?.();
      emit({ type: "INTERIM", context: owned, text: interim });
    };
    recognition.onerror = (event) => fail(mapRecognitionError(event.error));
    recognition.onend = () => {
      if (!current()) return;
      this.ended = true;
      this.active = null;
      if (!this.failed && !this.canceled) {
        const parts = [...finals.entries()]
          .sort((a, b) => a[0] - b[0])
          .map((item) => item[1]);
        const text = parts
          .map((part) => part.text)
          .join(" ")
          .trim();
        if (text)
          emit({
            type: "FINAL",
            input: {
              context: owned,
              text,
              confidence: parts.every((part) => part.confidence !== null)
                ? Math.min(...parts.map((part) => part.confidence!))
                : null,
              isFinal: true,
            },
          });
        else emit({ type: "ERROR", context: owned, code: "NO_SPEECH" });
      }
      finals.clear();
      emit({ type: "ENDED", context: owned });
      recognition.onstart =
        recognition.onresult =
        recognition.onerror =
        recognition.onend =
          null;
      recognition.onspeechstart = null;
    };
    try {
      recognition.start();
      return { ok: true, value: undefined };
    } catch (error) {
      this.active = null;
      recognition.onstart =
        recognition.onresult =
        recognition.onerror =
        recognition.onend =
          null;
      return failure(
        mapRecognitionError(error instanceof Error ? error.name : "unknown"),
      );
    }
  }
  stop(): void {
    try {
      this.active?.stop();
    } catch {
      /* native end watchdog belongs to manager */
    }
  }
  abort(): void {
    this.canceled = true;
    try {
      this.active?.abort();
    } catch {
      /* wait for end or manager quarantine */
    }
  }
}
