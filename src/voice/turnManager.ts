import {
  ASR_DRAIN_TIMEOUT_MS,
  ASR_START_TIMEOUT_MS,
  DEFAULT_LOCALE,
  DEMO_REFERENCE_DATE,
  LISTEN_TIMEOUT_MS,
  MAX_FAILED_ATTEMPTS,
  MAX_TURN_CHARS,
  SILENCE_TIMEOUT_MS,
} from "../app/config";
import type { ErrCode, Locale, Result, Source, UUID } from "../domain/types";
import type {
  AsrAdapter,
  AsrEvent,
  EffectToken,
  TurnContext,
  TtsAdapter,
  VoiceInfo,
} from "./types";

export type PreflightStatus =
  | "IDLE"
  | "STARTING"
  | "LISTENING"
  | "DRAINING"
  | "PROCESSING"
  | "SPEAKING"
  | "ERROR"
  | "CANCELLED";
export type PreflightSnapshot = Readonly<{
  status: PreflightStatus;
  locale: Locale;
  micConsent: boolean;
  ttsConsent: boolean;
  source: Source | null;
  interim: string;
  final: string | null;
  confidence: number | null;
  error: ErrCode | null;
  attempts: number;
  asrQuarantined: boolean;
  ttsQuarantined: boolean;
  canStartMic: boolean;
  canPlayPrompt: boolean;
  canSubmitFallback: boolean;
  voicePlayed: boolean;
  chosenVoice: VoiceInfo | null;
}>;
export type PreflightDependencies = {
  asr: AsrAdapter;
  tts: TtsAdapter;
  newId: () => UUID;
  isSecure: () => boolean;
  cryptoAvailable: () => boolean;
  speechIdle: () => boolean;
  selectedVoice: (locale: Locale) => VoiceInfo | null;
  fixtures: Readonly<Record<string, string>>;
  prompts: Readonly<Record<Locale, string>>;
  setTimer?: typeof setTimeout;
  clearTimer?: typeof clearTimeout;
};
const fail = (code: ErrCode): Result<void> => ({
  ok: false,
  code,
  messageKey: `voice.${code.toLowerCase()}`,
  retryable: code === "NO_SPEECH" || code === "NETWORK",
});
const same = (a: TurnContext, b: TurnContext) =>
  Object.keys(a).every(
    (key) => a[key as keyof TurnContext] === b[key as keyof TurnContext],
  );
export function createPreflightTurnManager(deps: PreflightDependencies) {
  let sessionId = deps.newId();
  let generation = 0;
  let active: TurnContext | null = null;
  let resource: TurnContext | null = null;
  let pendingFinal: { text: string; confidence: number | null } | null = null;
  let status: PreflightStatus = "IDLE",
    locale: Locale = DEFAULT_LOCALE,
    micConsent = false,
    ttsConsent = false;
  let source: Source | null = null,
    interim = "",
    final: string | null = null,
    confidence: number | null = null,
    error: ErrCode | null = null;
  let attempts = 0,
    asrQuarantined = false,
    ttsQuarantined = false,
    voicePlayed = false,
    disposed = false;
  let listenStarted = 0;
  const listeners = new Set<() => void>();
  const timers = new Set<ReturnType<typeof setTimeout>>();
  const schedule = (fn: () => void, ms: number) => {
    const handle = (deps.setTimer ?? setTimeout)(() => {
      timers.delete(handle);
      fn();
    }, ms);
    timers.add(handle);
    return handle;
  };
  const clearTimers = () => {
    for (const timer of timers) (deps.clearTimer ?? clearTimeout)(timer);
    timers.clear();
  };
  const notify = () => {
    for (const listener of listeners) listener();
  };
  const context = (kind: Source): TurnContext =>
    Object.freeze({
      sessionId,
      generation: ++generation,
      turnId: deps.newId(),
      role: "WORKER",
      locale,
      revisionId: null,
      revisionDigest: null,
      expected: "PROPOSAL",
      source: kind,
      expectedField: null,
      checkKey: null,
      eventId: null,
      eventDigest: null,
      referenceDate: DEMO_REFERENCE_DATE,
    });
  const current = (candidate: TurnContext) =>
    active !== null && same(active, candidate);
  const release = (candidate: TurnContext) => {
    if (resource && same(resource, candidate)) {
      resource = null;
      clearTimers();
      if (status === "CANCELLED") status = "IDLE";
      notify();
    }
  };
  const abort = () => {
    generation++;
    active = null;
    pendingFinal = null;
    interim = "";
    clearTimers();
    if (resource) {
      deps.asr.abort();
      const held = resource;
      schedule(() => {
        if (resource && same(resource, held)) {
          asrQuarantined = true;
          resource = null;
          notify();
        }
      }, ASR_DRAIN_TIMEOUT_MS);
    }
  };
  const recordError = (code: ErrCode) => {
    if (!active) return;
    attempts++;
    error = code;
    status = "ERROR";
    abort();
    notify();
  };
  const event = (entry: AsrEvent) => {
    const candidate =
      entry.type === "FINAL" ? entry.input.context : entry.context;
    if (entry.type === "ENDED") {
      const valid = current(candidate);
      release(candidate);
      if (!valid) return;
      if (pendingFinal) {
        final = pendingFinal.text;
        confidence = pendingFinal.confidence;
        source = "LIVE_ASR";
        pendingFinal = null;
        attempts = 0;
        error = null;
        status = "IDLE";
        active = null;
        notify();
      } else recordError("NO_SPEECH");
      return;
    }
    if (!current(candidate)) return;
    if (entry.type === "STARTED" && status === "STARTING") {
      clearTimers();
      status = "LISTENING";
      listenStarted = Date.now();
      schedule(() => {
        if (current(candidate) && status === "LISTENING") finishMic();
      }, LISTEN_TIMEOUT_MS);
      schedule(() => {
        if (current(candidate) && status === "LISTENING" && !interim.trim())
          recordError("NO_SPEECH");
      }, SILENCE_TIMEOUT_MS);
      notify();
    }
    if (
      entry.type === "INTERIM" &&
      (status === "LISTENING" || status === "DRAINING")
    ) {
      interim = entry.text;
      if (entry.text.trim() && status === "LISTENING") {
        clearTimers();
        schedule(
          () => {
            if (current(candidate) && status === "LISTENING") finishMic();
          },
          Math.max(0, LISTEN_TIMEOUT_MS - (Date.now() - listenStarted)),
        );
        schedule(() => {
          if (current(candidate) && status === "LISTENING")
            recordError("NO_SPEECH");
        }, SILENCE_TIMEOUT_MS);
      }
      notify();
    }
    if (entry.type === "ERROR") recordError(entry.code);
    if (
      entry.type === "FINAL" &&
      entry.input.isFinal &&
      entry.input.context.source === "LIVE_ASR" &&
      (status === "LISTENING" || status === "DRAINING")
    )
      pendingFinal = {
        text: entry.input.text,
        confidence: entry.input.confidence,
      };
  };
  const snapshot = (): PreflightSnapshot => ({
    status,
    locale,
    micConsent,
    ttsConsent,
    source,
    interim,
    final,
    confidence,
    error,
    attempts,
    asrQuarantined,
    ttsQuarantined,
    voicePlayed,
    chosenVoice: deps.selectedVoice(locale),
    canStartMic:
      !disposed &&
      micConsent &&
      deps.isSecure() &&
      deps.cryptoAvailable() &&
      deps.asr.capabilities().supported &&
      !resource &&
      deps.speechIdle() &&
      !asrQuarantined &&
      attempts < MAX_FAILED_ATTEMPTS &&
      (status === "IDLE" || status === "ERROR"),
    canPlayPrompt:
      !disposed &&
      ttsConsent &&
      !resource &&
      deps.speechIdle() &&
      !ttsQuarantined &&
      (status === "IDLE" || status === "ERROR"),
    canSubmitFallback:
      !disposed &&
      deps.isSecure() &&
      deps.cryptoAvailable() &&
      status !== "SPEAKING" &&
      !resource,
  });
  const cancel = () => {
    abort();
    deps.tts.cancel();
    status = "CANCELLED";
    final = null;
    source = null;
    confidence = null;
    voicePlayed = false;
    if (!resource) status = "IDLE";
    notify();
  };
  const finishMic = () => {
    if (!active || (status !== "LISTENING" && status !== "STARTING")) return;
    const held = active;
    status = "DRAINING";
    clearTimers();
    deps.asr.stop();
    schedule(() => {
      if (current(held)) {
        asrQuarantined = true;
        recordError("TIMEOUT");
      }
    }, ASR_DRAIN_TIMEOUT_MS);
    notify();
  };
  const submit = (text: string, kind: "TEXT" | "SAMPLE"): Result<void> => {
    if (!snapshot().canSubmitFallback) return fail("INVALID_STATE");
    const value = text.trim();
    if (!value) return fail("INVALID_INPUT");
    if (Array.from(value).length > MAX_TURN_CHARS)
      return fail("LIMIT_EXCEEDED");
    context(kind);
    final = value;
    source = kind;
    confidence = null;
    error = null;
    interim = "";
    status = "IDLE";
    voicePlayed = false;
    notify();
    return { ok: true, value: undefined };
  };
  return {
    snapshot,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    selectLocale(next: Locale): Result<void> {
      if (next !== "hi-IN" && next !== "en-IN") return fail("UNSUPPORTED");
      cancel();
      locale = next;
      micConsent = false;
      ttsConsent = false;
      attempts = 0;
      notify();
      return { ok: true, value: undefined };
    },
    grantMicConsent(): Result<void> {
      micConsent = true;
      notify();
      return { ok: true, value: undefined };
    },
    grantTtsConsent(): Result<void> {
      ttsConsent = true;
      notify();
      return { ok: true, value: undefined };
    },
    withdrawConsent() {
      cancel();
      micConsent = false;
      ttsConsent = false;
      notify();
    },
    beginMic(): Result<void> {
      if (!micConsent) return fail("NO_CONSENT");
      if (!snapshot().canStartMic) return fail("INVALID_STATE");
      final = null;
      source = null;
      error = null;
      interim = "";
      voicePlayed = false;
      pendingFinal = null;
      const ctx = context("LIVE_ASR");
      active = ctx;
      resource = ctx;
      status = "STARTING";
      const result = deps.asr.start(ctx, event);
      if (!result.ok) {
        resource = null;
        active = null;
        status = "ERROR";
        error = result.code;
        attempts++;
        notify();
        return result;
      }
      schedule(() => {
        if (current(ctx) && status === "STARTING") recordError("TIMEOUT");
      }, ASR_START_TIMEOUT_MS);
      notify();
      return result;
    },
    finishMic,
    cancel,
    submitText: (text: string) => submit(text, "TEXT"),
    runSample(id: string): Result<void> {
      const text = deps.fixtures[id];
      return text ? submit(text, "SAMPLE") : fail("INVALID_INPUT");
    },
    async playPrompt(): Promise<Result<void>> {
      if (!ttsConsent) return fail("NO_CONSENT");
      if (!snapshot().canPlayPrompt) return fail("INVALID_STATE");
      const ctx = context("SAMPLE");
      const token: EffectToken = {
        sessionId: ctx.sessionId,
        generation: ctx.generation,
        turnId: ctx.turnId,
        expected: "READBACK",
        role: ctx.role,
        locale: ctx.locale,
        revisionId: null,
        revisionDigest: null,
        eventId: null,
        eventDigest: null,
      };
      status = "SPEAKING";
      voicePlayed = false;
      notify();
      const result = await deps.tts.speak(deps.prompts[locale], locale, token);
      if (generation !== ctx.generation || disposed) return fail("STALE_TURN");
      status = result.ok ? "IDLE" : "ERROR";
      voicePlayed = result.ok;
      error = result.ok ? null : result.code;
      if (!deps.speechIdle()) ttsQuarantined = true;
      notify();
      return result;
    },
    clear() {
      cancel();
      error = null;
      notify();
    },
    restart(): Result<void> {
      if (resource || !deps.speechIdle()) return fail("INVALID_STATE");
      cancel();
      sessionId = deps.newId();
      micConsent = false;
      ttsConsent = false;
      attempts = 0;
      asrQuarantined = false;
      ttsQuarantined = false;
      status = "IDLE";
      notify();
      return { ok: true, value: undefined };
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      cancel();
      listeners.clear();
    },
  };
}
