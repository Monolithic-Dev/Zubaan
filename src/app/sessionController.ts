import type {
  Consent,
  Locale,
  Result,
  Role,
  Source,
  Terms,
  UUID,
  RecordCandidate,
} from "../domain/types";
import {
  createSession,
  makeRevision,
  reduce,
  type Action,
  type SessionState,
} from "../domain/reducer";
import { prepareRevision } from "../domain/revision";
import type { RecordRepository } from "../persistence/recordRepository";
import type { InputEvent, TurnContext } from "../voice/types";
import { candidateFromInput } from "../dialogue/integration";
export function createSessionController(deps: {
  repo: RecordRepository;
  newId: () => UUID;
  now: () => string;
  referenceDate: string;
}) {
  let state: SessionState | null = null;
  let epoch: UUID | null = null;
  const listeners = new Set<() => void>();
  const notify = () => listeners.forEach((l) => l());
  const result = (ok = true): Result<void> =>
    ok
      ? { ok: true, value: undefined }
      : {
          ok: false,
          code: "INVALID_STATE",
          messageKey: "session.invalidState",
          retryable: false,
        };
  const dispatch = (action: Action) => {
    if (state) {
      state = reduce(state, action);
      notify();
    }
  };
  return {
    snapshot: () => state,
    subscribe(l: () => void) {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    async start(locale: Locale) {
      const opened = await deps.repo.open();
      if (!opened.ok) return opened;
      const control = await deps.repo.readControl();
      if (!control.ok) return control;
      epoch = control.value.epoch;
      state = createSession({
        sessionId: deps.newId(),
        recordId: deps.newId(),
        locale,
        referenceDate: deps.referenceDate,
      });
      notify();
      return result();
    },
    grantConsent(scope: Consent["scope"]) {
      if (!state) return result(false);
      dispatch({
        type: "GRANT_CONSENT",
        scope,
        at: deps.now(),
        source: "MANUAL",
      });
      return result();
    },
    submitManual(field: keyof Terms, value: unknown) {
      if (!state) return result(false);
      dispatch({
        type: "SET_FIELDS",
        fields: { [field]: value },
        sources: { [field]: "MANUAL" },
      });
      return result();
    },
    runSample(fixture: {
      terms: Partial<Terms>;
      sources?: Partial<Record<keyof Terms, Source>>;
    }) {
      if (!state) return result(false);
      dispatch({
        type: "SET_FIELDS",
        fields: fixture.terms,
        sources:
          fixture.sources ??
          (Object.fromEntries(
            Object.keys(fixture.terms).map((k) => [k, "SAMPLE"]),
          ) as Partial<Record<keyof Terms, Source>>),
      });
      return result();
    },
    submitVoice(input: InputEvent, context: TurnContext) {
      if (
        !state ||
        input.context.turnId !== context.turnId ||
        input.context.generation !== context.generation
      )
        return result(false);
      const candidate = candidateFromInput(input, state.draft, context);
      dispatch({
        type: "SET_FIELDS",
        fields: candidate.patch,
        sources: candidate.fieldSources,
      });
      return result();
    },
    async prepare() {
      if (!state) return result(false);
      const body = makeRevision(state, {
        revisionId: deps.newId(),
        at: deps.now(),
      });
      if (!body.ok) return body;
      const revision = await prepareRevision(body.value);
      if (!revision.ok) return revision;
      dispatch({ type: "REVISION_HASHED", revision: revision.value });
      return result();
    },
    confirmReadback() {
      if (!state || state.stage !== "READBACK") return result(false);
      dispatch({
        type: "CONFIRM_READBACK",
        readbackId: deps.newId(),
        mode: "TEXT",
        turnId: deps.newId(),
        source: "MANUAL",
      });
      return result();
    },
    confirmPersonal() {
      if (!state || !state.currentDigest) return result(false);
      dispatch({
        type: "CONFIRM_PERSONAL",
        review: {
          reviewId: deps.newId(),
          revisionId: state.revisions.at(-1)!.revisionId,
          revisionDigest: state.currentDigest,
          role: "WORKER",
          turnId: deps.newId(),
          sessionId: state.sessionId,
          readbackId: deps.newId(),
          readbackMode: "TEXT",
          source: "MANUAL",
          locale: state.locale,
          createdAt: deps.now(),
        },
      });
      return result();
    },
    openSharedReview() {
      if (!state || !state.personalReviews.length) return result(false);
      dispatch({ type: "OPEN_SHARED" });
      return result();
    },
    handover(role: Role) {
      if (!state || state.stage !== "REVIEWING") return result(false);
      dispatch({ type: "HANDOVER", role });
      return result();
    },
    check(match: boolean) {
      if (!state || state.stage !== "REVIEWING") return result(false);
      dispatch({ type: "CHECK", match, source: "MANUAL" });
      return result();
    },
    decide(outcome: "ACCEPT" | "DECLINE") {
      if (!state) return result(false);
      dispatch({
        type: "DECIDE",
        outcome,
        decision: {
          decisionId: deps.newId(),
          role: state.role,
          revisionId: state.revisions.at(-1)?.revisionId,
          revisionDigest: state.currentDigest,
        },
      });
      return result();
    },
    async save() {
      if (!state || !epoch) return result(false);
      if (state.stage !== "PERSONAL_READY" && state.stage !== "BOTH_ACCEPTED")
        return result(false);
      const revision = state.revisions.at(-1);
      if (!revision) return result(false);
      const candidate: RecordCandidate = {
        schemaVersion: 1,
        recordId: state.recordId,
        path: state.stage === "BOTH_ACCEPTED" ? "SHARED" : "PERSONAL",
        synthetic: true,
        referenceDate: state.referenceDate,
        clockMode: "FIXED_DEMO",
        createdAt: revision.createdAt,
        currentRevisionId: revision.revisionId,
        revisions: state.revisions,
        decisions: state.decisions,
        consents: state.consents,
        personalConfirmedRevisionId:
          state.personalReviews.at(-1)?.revisionId ?? null,
        personalReviews: state.personalReviews,
        sharedReviewedRevisionId:
          state.stage === "BOTH_ACCEPTED" ? revision.revisionId : null,
        ledgerEvents: [],
        eventReviews: [],
      };
      const saved = await deps.repo.save(candidate, null, epoch, deps.newId());
      if (!saved.ok) return saved;
      dispatch({ type: "DECIDE", outcome: "ACCEPT", decision: {} });
      return result();
    },
    discard() {
      if (!state) return result(false);
      dispatch({ type: "DISCARD" });
      return result();
    },
    dispose() {
      listeners.clear();
      state = null;
    },
  };
}
