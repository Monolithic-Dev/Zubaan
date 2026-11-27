import type {
  UUID,
  DateISO,
  Digest,
  Role,
  Locale,
  Source,
  Terms,
  ErrCode,
  Result,
} from "../domain/types";
export type Expected =
  | "PROPOSAL"
  | "SLOT"
  | "PATCH_REVIEW"
  | "PERSONAL_CONFIRM"
  | "CHECK"
  | "DECISION"
  | "EVENT"
  | "EVENT_REVIEW";
export type TurnContext = {
  sessionId: UUID;
  generation: number;
  turnId: UUID;
  role: Role;
  locale: Locale;
  revisionId: UUID | null;
  revisionDigest: Digest | null;
  expected: Expected;
  source: Source;
  expectedField: keyof Terms | null;
  checkKey: "RATE_UNIT" | "ADVANCE_STATUS" | "DUE_DATE" | null;
  eventId: UUID | null;
  eventDigest: Digest | null;
  referenceDate: DateISO;
};
export type InputEvent = {
  context: TurnContext;
  text: string;
  confidence: number | null;
  isFinal: boolean;
};
export type EffectToken = Readonly<{
  sessionId: UUID;
  generation: number;
  turnId: UUID;
  expected: Expected | "READBACK";
  role: Role;
  locale: Locale;
  revisionId: UUID | null;
  revisionDigest: Digest | null;
  eventId: UUID | null;
  eventDigest: Digest | null;
}>;
export type AsrCapabilities = {
  supported: boolean;
  secureContext: boolean;
  provider: string;
  localProcessing: "YES" | "NO" | "UNKNOWN";
};
export type AsrEvent =
  | { type: "STARTED"; context: TurnContext }
  | { type: "INTERIM"; context: TurnContext; text: string }
  | { type: "FINAL"; input: InputEvent }
  | { type: "ERROR"; context: TurnContext; code: ErrCode }
  | { type: "ENDED"; context: TurnContext };
export interface AsrAdapter {
  capabilities(): AsrCapabilities;
  start(context: TurnContext, emit: (event: AsrEvent) => void): Result<void>;
  stop(): void;
  abort(): void;
}
export type VoiceInfo = Readonly<{
  voiceURI: string;
  name: string;
  lang: string;
  localService: boolean;
  default: boolean;
}>;
export interface TtsAdapter {
  voices(): readonly VoiceInfo[];
  speak(
    text: string,
    locale: Locale,
    token: EffectToken,
  ): Promise<Result<void>>;
  cancel(): void;
}
