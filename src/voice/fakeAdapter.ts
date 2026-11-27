import type { Result } from "../domain/types";
import type {
  AsrAdapter,
  AsrCapabilities,
  AsrEvent,
  TurnContext,
} from "./types";

export class FakeAsrAdapter implements AsrAdapter {
  private canceled = false;
  constructor(private readonly text: string) {}
  capabilities(): AsrCapabilities {
    return {
      supported: true,
      secureContext: true,
      provider: "synthetic-sample",
      localProcessing: "YES",
    };
  }
  start(context: TurnContext, emit: (event: AsrEvent) => void): Result<void> {
    if (context.source !== "SAMPLE" && context.source !== "TEXT")
      return {
        ok: false,
        code: "INVALID_INPUT",
        messageKey: "voice.invalidInput",
        retryable: false,
      };
    this.canceled = false;
    queueMicrotask(() => {
      if (this.canceled) return;
      emit({ type: "STARTED", context });
      emit({
        type: "FINAL",
        input: { context, text: this.text, confidence: null, isFinal: true },
      });
      emit({ type: "ENDED", context });
    });
    return { ok: true, value: undefined };
  }
  stop(): void {}
  abort(): void {
    this.canceled = true;
  }
}
