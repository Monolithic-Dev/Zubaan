import type {
  Consent,
  DateISO,
  Decision,
  Digest,
  Locale,
  PersonalReview,
  Revision,
  RevisionBody,
  Role,
  Source,
  Terms,
  UUID,
} from "./types";
import { buildRevisionBody } from "./revision";
import { validateTerms } from "./validate";
export type StableStage =
  | "CONSENT"
  | "DRAFT"
  | "READBACK"
  | "PERSONAL_READY"
  | "REVIEWING"
  | "REPAIRING"
  | "ONE_ACCEPTED"
  | "BOTH_ACCEPTED"
  | "DECLINED"
  | "PERSONAL_SAVED"
  | "SHARED_SAVED"
  | "DISCARDED";
export type SessionState = {
  sessionId: UUID;
  generation: number;
  role: Role;
  locale: Locale;
  referenceDate: DateISO;
  stage: StableStage;
  draft: Partial<Terms>;
  fieldSources: Partial<Record<keyof Terms, Source>>;
  recordId: UUID;
  revisions: Revision[];
  decisions: Decision[];
  personalReviews: PersonalReview[];
  consents: Consent[];
  pending: RevisionBody | null;
  currentDigest: Digest | null;
  error: string | null;
};
export type Action =
  | {
      type: "GRANT_CONSENT";
      scope: Consent["scope"];
      at: string;
      source: Source;
    }
  | { type: "BEGIN_TEXT_SESSION" }
  | {
      type: "SET_FIELDS";
      fields: Partial<Terms>;
      sources: Partial<Record<keyof Terms, Source>>;
    }
  | { type: "REVISION_HASHED"; revision: Revision }
  | {
      type: "CONFIRM_READBACK";
      readbackId: UUID;
      mode: "TEXT" | "TTS";
      turnId: UUID;
      source: Source;
    }
  | { type: "CONFIRM_PERSONAL"; review: PersonalReview }
  | { type: "OPEN_SHARED" }
  | { type: "HANDOVER"; role: Role }
  | { type: "RETURN_TO_WORKER_SAVE" }
  | { type: "CHECK"; match: boolean; source: Source }
  | { type: "DECIDE"; outcome: "ACCEPT" | "DECLINE"; decision: unknown }
  | { type: "SAVED" }
  | { type: "DISCARD" };
export function createSession(input: {
  sessionId: UUID;
  recordId: UUID;
  locale: Locale;
  referenceDate: DateISO;
  role?: Role;
}): SessionState {
  return {
    sessionId: input.sessionId,
    generation: 0,
    role: input.role ?? "WORKER",
    locale: input.locale,
    referenceDate: input.referenceDate,
    stage: "CONSENT",
    draft: {},
    fieldSources: {},
    recordId: input.recordId,
    revisions: [],
    decisions: [],
    personalReviews: [],
    consents: [],
    pending: null,
    currentDigest: null,
    error: null,
  };
}
export function reduce(state: SessionState, action: Action): SessionState {
  switch (action.type) {
    case "BEGIN_TEXT_SESSION":
      return state.stage === "CONSENT" ? { ...state, stage: "DRAFT" } : state;
    case "GRANT_CONSENT":
      return {
        ...state,
        consents: [
          ...state.consents,
          {
            consentId: `${state.sessionId}-${state.consents.length}`,
            sessionId: state.sessionId,
            role: state.role,
            scope: action.scope,
            noticeVersion: "v1",
            acceptedAt: action.at,
            source: action.source,
          },
        ],
        stage: state.stage === "CONSENT" ? "DRAFT" : state.stage,
      };
    case "SET_FIELDS": {
      const draft = { ...state.draft, ...action.fields };
      const sources = { ...state.fieldSources, ...action.sources };
      const checked = validateTerms(draft, state.referenceDate);
      return {
        ...state,
        draft,
        fieldSources: sources,
        stage: checked.ok ? "READBACK" : "DRAFT",
        error: checked.ok ? null : "incomplete",
      };
    }
    case "REVISION_HASHED":
      return {
        ...state,
        revisions: [...state.revisions, action.revision],
        currentDigest: action.revision.digest,
        pending: null,
        stage: "READBACK",
        error: null,
      };
    case "CONFIRM_READBACK":
      return {
        ...state,
        stage:
          state.consents.some(
            (consent) =>
              consent.scope === "SHARED_REVIEW" &&
              consent.role === state.role &&
              consent.sessionId === state.sessionId,
          ) || state.role === "HIRER"
            ? "REVIEWING"
            : "PERSONAL_READY",
      };
    case "CONFIRM_PERSONAL":
      return {
        ...state,
        personalReviews: [...state.personalReviews, action.review],
        stage: "PERSONAL_READY",
      };
    case "OPEN_SHARED":
      return { ...state, stage: "REVIEWING", generation: state.generation + 1 };
    case "HANDOVER":
      return {
        ...state,
        role: action.role,
        generation: state.generation + 1,
        stage: "REVIEWING",
      };
    case "RETURN_TO_WORKER_SAVE":
      return {
        ...state,
        role: "WORKER",
        generation: state.generation + 1,
        stage: "BOTH_ACCEPTED",
      };
    case "CHECK":
      return {
        ...state,
        stage: action.match ? "REVIEWING" : "REPAIRING",
        error: action.match ? null : "check.mismatch",
      };
    case "DECIDE":
      if (action.outcome === "DECLINE")
        return {
          ...state,
          stage: "DECLINED",
          generation: state.generation + 1,
        };
      return {
        ...state,
        decisions: [...state.decisions, action.decision as Decision],
        stage:
          state.decisions.filter(
            (decision) =>
              decision.revisionDigest === state.currentDigest &&
              decision.outcome === "ACCEPT",
          ).length >= 1
            ? "BOTH_ACCEPTED"
            : "ONE_ACCEPTED",
      };
    case "DISCARD":
      return { ...state, stage: "DISCARDED", generation: state.generation + 1 };
    case "SAVED":
      return {
        ...state,
        stage:
          state.stage === "BOTH_ACCEPTED" ? "SHARED_SAVED" : "PERSONAL_SAVED",
      };
    default:
      return state;
  }
}
export function makeRevision(
  state: SessionState,
  ids: { revisionId: UUID; at: string },
): ReturnType<typeof buildRevisionBody> {
  const terms = validateTerms(state.draft, state.referenceDate);
  if (!terms.ok) return terms;
  return buildRevisionBody({
    schemaVersion: 1,
    recordId: state.recordId,
    revisionId: ids.revisionId,
    revisionNo: state.revisions.length + 1,
    parentRevisionId: state.revisions.at(-1)?.revisionId ?? null,
    parentDigest: state.revisions.at(-1)?.digest ?? null,
    terms: terms.value,
    fieldSources: Object.fromEntries(
      Object.keys(terms.value).map((k) => [
        k,
        state.fieldSources[k as keyof Terms] ?? "MANUAL",
      ]),
    ) as Record<keyof Terms, Source>,
    proposedBy: state.role,
    source: "MANUAL",
    createdAt: ids.at,
    previousTerms: state.revisions.at(-1)?.terms ?? null,
  });
}
