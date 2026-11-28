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
import { evaluateCheck } from "../dialogue/comprehension";
import type { AnswerCandidate } from "../domain/types";
export function createSessionController(deps: {
  repo: RecordRepository;
  newId: () => UUID;
  now: () => string;
  referenceDate: string;
}) {
  let state: SessionState | null = null;
  let epoch: UUID | null = null;
  const readbacks = new Map<
    string,
    { sessionId: string; readbackId: UUID; mode: "TEXT" | "TTS" }
  >();
  const checks = new Map<string, Source>();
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
    hasCurrentReadback() {
      return (
        !!state?.currentDigest &&
        readbacks.get(`${state.currentDigest}:${state.role}`)?.sessionId ===
          state.sessionId
      );
    },
    hasCurrentCheck() {
      return (
        !!state?.currentDigest &&
        checks.has(`${state.currentDigest}:${state.role}`)
      );
    },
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
      readbacks.clear();
      checks.clear();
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
    beginTextSession() {
      if (!state || state.stage !== "CONSENT") return result(false);
      dispatch({ type: "BEGIN_TEXT_SESSION" });
      return result();
    },
    submitText(text: string, source: "TEXT" | "SAMPLE" = "TEXT") {
      if (
        !state ||
        (state.stage !== "DRAFT" && state.stage !== "CONSENT") ||
        typeof text !== "string" ||
        text.trim().length < 1 ||
        text.length > 500
      )
        return result(false);
      if (state.stage === "CONSENT") dispatch({ type: "BEGIN_TEXT_SESSION" });
      const current = state!;
      const context: TurnContext = {
        sessionId: current.sessionId,
        generation: current.generation,
        turnId: deps.newId(),
        role: current.role,
        locale: current.locale,
        revisionId: current.revisions.at(-1)?.revisionId ?? null,
        revisionDigest: current.currentDigest,
        expected: "PROPOSAL",
        source,
        expectedField: null,
        checkKey: null,
        eventId: null,
        eventDigest: null,
        referenceDate: current.referenceDate,
      };
      const candidate = candidateFromInput(
        { context, text: text.trim(), confidence: null, isFinal: true },
        current.draft,
        context,
      );
      if (candidate.status === "UNSUPPORTED") return result(false);
      dispatch({
        type: "SET_FIELDS",
        fields: candidate.patch,
        sources: candidate.fieldSources,
      });
      return result();
    },
    submitManual(
      field: keyof Terms,
      value: unknown,
      source: Source = "MANUAL",
    ) {
      if (
        !state ||
        !["DRAFT", "READBACK", "ONE_ACCEPTED"].includes(state.stage)
      )
        return result(false);
      dispatch({
        type: "SET_FIELDS",
        fields: { [field]: value },
        sources: { [field]: source },
      });
      return result();
    },
    runSample(fixture: {
      terms: Partial<Terms>;
      sources?: Partial<Record<keyof Terms, Source>>;
    }) {
      if (!state || !["CONSENT", "DRAFT"].includes(state.stage))
        return result(false);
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
        state.stage !== "DRAFT" ||
        input.context.sessionId !== state.sessionId ||
        context.sessionId !== state.sessionId ||
        input.context.role !== state.role ||
        context.role !== state.role ||
        input.context.generation !== state.generation ||
        context.generation !== state.generation ||
        input.context.locale !== state.locale ||
        context.locale !== state.locale ||
        context.expected !== "PROPOSAL" ||
        context.source !== "LIVE_ASR" ||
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
      if (!state || !["DRAFT", "READBACK"].includes(state.stage))
        return result(false);
      const preparedFrom = state;
      const body = makeRevision(preparedFrom, {
        revisionId: deps.newId(),
        at: deps.now(),
      });
      if (!body.ok) return body;
      if (
        preparedFrom.revisions.at(-1) &&
        body.value.changedFields.length === 0
      )
        return result(false);
      const revision = await prepareRevision(body.value);
      if (!revision.ok) return revision;
      if (state !== preparedFrom) return result(false);
      dispatch({ type: "REVISION_HASHED", revision: revision.value });
      return result();
    },
    confirmReadback(mode: "TEXT" | "TTS" = "TEXT") {
      if (
        !state ||
        !state.currentDigest ||
        !state.revisions.some((r) => r.digest === state!.currentDigest) ||
        (state.stage !== "READBACK" && state.stage !== "REVIEWING")
      )
        return result(false);
      const readbackId = deps.newId();
      readbacks.set(`${state.currentDigest}:${state.role}`, {
        sessionId: state.sessionId,
        readbackId,
        mode,
      });
      dispatch({
        type: "CONFIRM_READBACK",
        readbackId,
        mode,
        turnId: deps.newId(),
        source: "MANUAL",
      });
      return result();
    },
    confirmPersonal() {
      if (
        !state ||
        state.stage !== "PERSONAL_READY" ||
        state.role !== "WORKER" ||
        !state.currentDigest ||
        readbacks.get(`${state.currentDigest}:WORKER`)?.sessionId !==
          state.sessionId
      )
        return result(false);
      if (
        state.personalReviews.some(
          (review) => review.revisionDigest === state!.currentDigest,
        )
      )
        return result();
      dispatch({
        type: "CONFIRM_PERSONAL",
        review: {
          reviewId: deps.newId(),
          revisionId: state.revisions.at(-1)!.revisionId,
          revisionDigest: state.currentDigest,
          role: "WORKER",
          turnId: deps.newId(),
          sessionId: state.sessionId,
          readbackId: readbacks.get(`${state.currentDigest}:WORKER`)!
            .readbackId,
          readbackMode: readbacks.get(`${state.currentDigest}:WORKER`)!.mode,
          source: "MANUAL",
          locale: state.locale,
          createdAt: deps.now(),
        },
      });
      return result();
    },
    openSharedReview() {
      if (!state || state.stage !== "PERSONAL_READY") return result(false);
      if (
        !state.personalReviews.some(
          (review) => review.revisionDigest === state!.currentDigest,
        )
      )
        return {
          ok: false,
          code: "NEEDS_READBACK",
          messageKey: "session.personalReviewRequired",
          retryable: false,
        };
      if (
        !state.consents.some(
          (consent) =>
            consent.scope === "SHARED_REVIEW" &&
            consent.role === "WORKER" &&
            consent.sessionId === state!.sessionId,
        )
      )
        return {
          ok: false,
          code: "NO_CONSENT",
          messageKey: "session.sharedConsentRequired",
          retryable: false,
        };
      dispatch({ type: "OPEN_SHARED" });
      return result();
    },
    handover(role: Role) {
      if (
        !state ||
        state.stage !== "ONE_ACCEPTED" ||
        role === state.role ||
        !state.decisions.some(
          (decision) =>
            decision.role !== role &&
            decision.revisionDigest === state!.currentDigest &&
            decision.outcome === "ACCEPT",
        )
      )
        return result(false);
      dispatch({ type: "HANDOVER", role });
      return result();
    },
    returnToWorkerForSave() {
      if (!state || state.stage !== "BOTH_ACCEPTED" || state.role !== "HIRER")
        return result(false);
      dispatch({ type: "RETURN_TO_WORKER_SAVE" });
      return result();
    },
    forkPersonalAfterDecline() {
      if (!state || state.stage !== "DECLINED") return result(false);
      const revision = state.revisions.at(-1);
      if (!revision) return result(false);
      const previous = state;
      state = {
        ...createSession({
          sessionId: deps.newId(),
          recordId: deps.newId(),
          locale: previous.locale,
          referenceDate: previous.referenceDate,
          role: "WORKER",
        }),
        generation: previous.generation + 1,
        stage: "DRAFT",
        draft: { ...revision.terms },
        fieldSources: { ...revision.fieldSources },
      };
      readbacks.clear();
      checks.clear();
      notify();
      return result();
    },
    check(answer: AnswerCandidate, context?: TurnContext) {
      if (
        !state ||
        (state.stage !== "REVIEWING" && state.stage !== "REPAIRING") ||
        !state.currentDigest ||
        readbacks.get(`${state.currentDigest}:${state.role}`)?.sessionId !==
          state.sessionId ||
        (context !== undefined &&
          (context.sessionId !== state.sessionId ||
            context.generation !== state.generation ||
            context.role !== state.role ||
            context.locale !== state.locale ||
            context.expected !== "CHECK" ||
            context.checkKey !== "RATE_UNIT" ||
            context.revisionId !== state.revisions.at(-1)?.revisionId ||
            context.revisionDigest !== state.currentDigest ||
            context.source !== answer.source))
      )
        return result(false);
      const terms = state.revisions.at(-1)?.terms;
      if (!terms) return result(false);
      const outcome = evaluateCheck("RATE_UNIT", answer, terms);
      if (outcome !== "MATCH") {
        dispatch({ type: "CHECK", match: false, source: answer.source });
        return result(false);
      }
      checks.set(`${state.currentDigest}:${state.role}`, answer.source);
      dispatch({ type: "CHECK", match: true, source: answer.source });
      return result();
    },
    decide(outcome: "ACCEPT" | "DECLINE") {
      if (!state || !state.currentDigest || !state.revisions.length)
        return result(false);
      if (outcome === "DECLINE") {
        if (state.stage !== "REVIEWING" && state.stage !== "REPAIRING")
          return result(false);
        dispatch({ type: "DECIDE", outcome, decision: null });
        readbacks.clear();
        checks.clear();
        return result();
      }
      if (
        outcome === "ACCEPT" &&
        (!state.consents.some(
          (consent) =>
            consent.scope === "SHARED_REVIEW" &&
            consent.role === state!.role &&
            consent.sessionId === state!.sessionId,
        ) ||
          readbacks.get(`${state.currentDigest}:${state.role}`)?.sessionId !==
            state.sessionId ||
          !checks.has(`${state.currentDigest}:${state.role}`))
      )
        return result(false);
      if (
        outcome === "ACCEPT" &&
        state.decisions.some(
          (decision) =>
            decision.revisionDigest === state!.currentDigest &&
            decision.role === state!.role &&
            decision.outcome === "ACCEPT",
        )
      )
        return result(false);
      dispatch({
        type: "DECIDE",
        outcome,
        decision: {
          decisionId: deps.newId(),
          role: state.role,
          revisionId: state.revisions.at(-1)!.revisionId,
          revisionDigest: state.currentDigest,
          turnId: deps.newId(),
          sessionId: state.sessionId,
          outcome,
          check: "MATCH",
          checkKey: "RATE_UNIT",
          source: "MANUAL",
          locale: state.locale,
          readbackId: readbacks.get(`${state.currentDigest}:${state.role}`)!
            .readbackId,
          readbackMode: readbacks.get(`${state.currentDigest}:${state.role}`)!
            .mode,
          checkSource:
            checks.get(`${state.currentDigest}:${state.role}`) ?? "MANUAL",
          sharedConsentId: state.consents.find(
            (consent) =>
              consent.scope === "SHARED_REVIEW" && consent.role === state!.role,
          )!.consentId,
          createdAt: deps.now(),
        },
      });
      return result();
    },
    async save() {
      if (!state || !epoch) return result(false);
      if (state.stage !== "PERSONAL_READY" && state.stage !== "BOTH_ACCEPTED")
        return result(false);
      if (
        state.stage === "PERSONAL_READY" &&
        !state.personalReviews.some(
          (review) => review.revisionDigest === state!.currentDigest,
        )
      )
        return result(false);
      if (
        !state.consents.some(
          (consent) =>
            consent.scope === "SAVE" &&
            consent.role === state!.role &&
            consent.sessionId === state!.sessionId,
        )
      )
        return result(false);
      if (
        state.stage === "BOTH_ACCEPTED" &&
        (state.role !== "WORKER" ||
          !["WORKER", "HIRER"].every((role) =>
            state!.consents.some(
              (consent) =>
                consent.scope === "SHARED_REVIEW" &&
                consent.role === role &&
                consent.sessionId === state!.sessionId,
            ),
          ) ||
          state.decisions.filter(
            (decision) =>
              decision.revisionDigest === state!.currentDigest &&
              decision.outcome === "ACCEPT",
          ).length !== 2 ||
          new Set(
            state.decisions
              .filter(
                (decision) =>
                  decision.revisionDigest === state!.currentDigest &&
                  decision.outcome === "ACCEPT",
              )
              .map((decision) => decision.role),
          ).size !== 2)
      )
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
      dispatch({ type: "SAVED" });
      return result();
    },
    discard() {
      if (!state) return result(false);
      dispatch({ type: "DISCARD" });
      return result();
    },
    dispose() {
      listeners.clear();
      readbacks.clear();
      checks.clear();
      state = null;
    },
  };
}
