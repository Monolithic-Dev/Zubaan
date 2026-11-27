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

export type RevisionBody = {
  schemaVersion: 1;
  recordId: UUID;
  revisionId: UUID;
  revisionNo: number;
  parentRevisionId: UUID | null;
  parentDigest: Digest | null;
  terms: Terms;
  changedFields: (keyof Terms)[];
  fieldSources: Record<keyof Terms, Source>;
  proposedBy: Role;
  source: Source;
  createdAt: Instant;
};
export type Revision = RevisionBody & { digest: Digest };
export type Decision = {
  decisionId: UUID;
  revisionId: UUID;
  revisionDigest: Digest;
  role: Role;
  turnId: UUID;
  sessionId: UUID;
  outcome: "ACCEPT" | "DECLINE";
  check: "MATCH" | "MISMATCH" | "UNKNOWN" | "SKIPPED";
  checkKey: "RATE_UNIT" | "ADVANCE_STATUS" | "DUE_DATE" | null;
  source: Source;
  locale: Locale;
  readbackId: UUID | null;
  readbackMode: "TTS" | "TEXT" | null;
  checkSource: Source | null;
  sharedConsentId: UUID;
  createdAt: Instant;
};
export type PersonalReview = {
  reviewId: UUID;
  revisionId: UUID;
  revisionDigest: Digest;
  role: "WORKER";
  turnId: UUID;
  sessionId: UUID;
  readbackId: UUID;
  readbackMode: "TTS" | "TEXT";
  source: Source;
  locale: Locale;
  createdAt: Instant;
};
export type Consent = {
  consentId: UUID;
  sessionId: UUID;
  role: Role;
  scope: "MIC" | "SHARED_REVIEW" | "SAVE" | "EXPORT";
  noticeVersion: "v1";
  acceptedAt: Instant;
  source: Source;
};
export type LedgerEvent = never;
export type EventReview = never;
export type RecordAggregate = {
  schemaVersion: 1;
  recordId: UUID;
  storageVersion: number;
  path: Path;
  synthetic: true;
  referenceDate: DateISO;
  clockMode: "FIXED_DEMO" | "DEVICE";
  createdAt: Instant;
  updatedAt: Instant;
  currentRevisionId: UUID;
  revisions: Revision[];
  decisions: Decision[];
  consents: Consent[];
  personalConfirmedRevisionId: UUID | null;
  personalReviews: PersonalReview[];
  sharedReviewedRevisionId: UUID | null;
  ledgerEvents: [];
  eventReviews: [];
  lastCommandId: UUID;
  lastCommandDigest: Digest;
};
export type RecordCandidate = Omit<
  RecordAggregate,
  "storageVersion" | "updatedAt" | "lastCommandId" | "lastCommandDigest"
>;
export type Intent =
  | "PROPOSE"
  | "CHECK_ANSWER"
  | "DECISION"
  | "COUNTER_OFFER"
  | "STOP"
  | "HELP"
  | "REPEAT"
  | "UNKNOWN";
export type Candidate = {
  intent: Intent;
  patch: Partial<Terms>;
  fieldSources: Partial<Record<keyof Terms, Source>>;
  missing: (keyof Terms)[];
  ambiguous: string[];
  status: "READY" | "CLARIFY" | "UNSUPPORTED";
  source: Source;
  reason: string | null;
};
export type AnswerCandidate = {
  amountPaise: number | null;
  unit: "DAY" | "TOTAL" | null;
  source: Source;
};
