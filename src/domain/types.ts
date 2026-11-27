export type UUID = string;
export type DateISO = string;
export type Instant = string;
export type Digest = string;
export type Role = "WORKER" | "HIRER";
export type Locale = "hi-IN" | "en-IN";
export type Source = "LIVE_ASR" | "TEXT" | "SAMPLE" | "MANUAL";
export type Path = "PERSONAL" | "SHARED";
export type Terms = {
  workerAlias: string;
  hirerAlias: string;
  workLabel: string;
  startDate: DateISO;
  plannedDays: number;
  dailyRatePaise: number;
  rateUnit: "DAY";
  proposedAdvancePaise: number;
  paymentDueDate: DateISO;
  currency: "INR";
};
export type ErrCode =
  | "INVALID_INPUT"
  | "UNSUPPORTED_TERMS"
  | "MISSING_FIELD"
  | "AMBIGUOUS"
  | "NO_CONSENT"
  | "WRONG_ROLE"
  | "STALE_TURN"
  | "STALE_REVISION"
  | "INVALID_STATE"
  | "NEEDS_READBACK"
  | "NEEDS_CHECK"
  | "CONFLICT"
  | "DUPLICATE"
  | "RESET_OCCURRED"
  | "STORAGE_UNAVAILABLE"
  | "LIMIT_EXCEEDED"
  | "INTEGRITY_FAILED"
  | "UNSUPPORTED"
  | "PERMISSION_DENIED"
  | "NETWORK"
  | "NO_SPEECH"
  | "TIMEOUT"
  | "TTS_UNAVAILABLE"
  | "ABORTED";
export type Result<T> =
  | { ok: true; value: T }
  | {
      ok: false;
      code: ErrCode;
      messageKey: string;
      retryable: boolean;
      field?: keyof Terms;
    };
