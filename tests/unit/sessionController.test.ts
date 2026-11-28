import { expect, it, vi } from "vitest";
import { createSessionController } from "../../src/app/sessionController";
import type { Terms } from "../../src/domain/types";
import type { RecordRepository } from "../../src/persistence/recordRepository";

const terms: Terms = {
  workerAlias: "Raju",
  hirerAlias: "Suresh",
  workLabel: "painting",
  startDate: "2026-12-07",
  plannedDays: 3,
  dailyRatePaise: 70000,
  rateUnit: "DAY",
  proposedAdvancePaise: 50000,
  paymentDueDate: "2026-12-13",
  currency: "INR",
};

function setup() {
  let id = 0;
  const save = vi.fn(async (candidate) => ({
    ok: true as const,
    value: {
      ...candidate,
      storageVersion: 1,
      updatedAt: "2026-11-27T00:00:00.000Z",
      lastCommandId: "command",
      lastCommandDigest: "command-digest",
    },
  }));
  const repo = {
    open: async () => ({ ok: true as const, value: undefined }),
    readControl: async () => ({
      ok: true as const,
      value: {
        key: "control" as const,
        epoch: "epoch",
        schemaVersion: 1 as const,
      },
    }),
    save,
    get: async () => ({ ok: true as const, value: null }),
    list: async () => ({ ok: true as const, value: [] }),
    delete: async () => ({ ok: true as const, value: undefined }),
    reset: async () => ({ ok: true as const, value: undefined }),
    close: () => undefined,
  } as unknown as RecordRepository;
  const controller = createSessionController({
    repo,
    newId: () => `id-${++id}`,
    now: () => "2026-11-27T00:00:00.000Z",
    referenceDate: "2026-11-27",
  });
  return { controller, save };
}

async function preparePersonal() {
  const { controller, save } = setup();
  expect((await controller.start("en-IN")).ok).toBe(true);
  expect(controller.runSample({ terms }).ok).toBe(true);
  expect((await controller.prepare()).ok).toBe(true);
  expect(controller.snapshot()?.stage).toBe("READBACK");
  expect(controller.confirmReadback("TEXT").ok).toBe(true);
  expect(controller.snapshot()?.stage).toBe("PERSONAL_READY");
  expect(controller.confirmPersonal().ok).toBe(true);
  return { controller, save };
}

it("requires worker review and save consent before persisting a personal record", async () => {
  const { controller, save } = await preparePersonal();
  expect((await controller.save()).ok).toBe(false);
  controller.grantConsent("SAVE");
  expect((await controller.save()).ok).toBe(true);
  expect(controller.snapshot()?.stage).toBe("PERSONAL_SAVED");
  expect(save).toHaveBeenCalledOnce();
  expect(save.mock.calls[0]?.[0]).toMatchObject({
    path: "PERSONAL",
    decisions: [],
    personalReviews: [{ role: "WORKER" }],
  });
});

it("requires two role-bound checks, decisions, consents, then worker save choice", async () => {
  const { controller, save } = await preparePersonal();
  controller.grantConsent("SHARED_REVIEW");
  expect(controller.openSharedReview().ok).toBe(true);
  const answer = {
    amountPaise: 70000,
    unit: "DAY" as const,
    source: "TEXT" as const,
  };
  expect(controller.check(answer).ok).toBe(true);
  expect(controller.decide("ACCEPT").ok).toBe(true);
  expect(controller.handover("HIRER").ok).toBe(true);
  expect(controller.check(answer).ok).toBe(false);
  controller.grantConsent("SHARED_REVIEW");
  expect(controller.confirmReadback("TEXT").ok).toBe(true);
  expect(
    controller.check({ ...answer, amountPaise: 210000, unit: "TOTAL" }).ok,
  ).toBe(false);
  expect(controller.check(answer).ok).toBe(true);
  expect(controller.decide("ACCEPT").ok).toBe(true);
  expect(controller.snapshot()?.stage).toBe("BOTH_ACCEPTED");
  controller.grantConsent("SAVE");
  expect((await controller.save()).ok).toBe(false);
  expect(controller.returnToWorkerForSave().ok).toBe(true);
  controller.grantConsent("SAVE");
  expect((await controller.save()).ok).toBe(true);
  expect(save.mock.calls[0]?.[0]).toMatchObject({
    path: "SHARED",
    decisions: [{ role: "WORKER" }, { role: "HIRER" }],
    consents: expect.arrayContaining([
      expect.objectContaining({ scope: "SHARED_REVIEW", role: "WORKER" }),
      expect.objectContaining({ scope: "SHARED_REVIEW", role: "HIRER" }),
      expect.objectContaining({ scope: "SAVE", role: "WORKER" }),
    ]),
  });
});

it("starts a declined shared review as a fresh personal session without shared history", async () => {
  const { controller, save } = await preparePersonal();
  const sharedSession = controller.snapshot()?.sessionId;
  controller.grantConsent("SHARED_REVIEW");
  expect(controller.openSharedReview().ok).toBe(true);
  expect(controller.decide("DECLINE").ok).toBe(true);
  expect(controller.snapshot()?.stage).toBe("DECLINED");
  expect(controller.forkPersonalAfterDecline().ok).toBe(true);
  const fork = controller.snapshot();
  expect(fork?.sessionId).not.toBe(sharedSession);
  expect(fork).toMatchObject({
    role: "WORKER",
    stage: "DRAFT",
    revisions: [],
    decisions: [],
    personalReviews: [],
    consents: [],
    draft: terms,
  });
  expect((await controller.prepare()).ok).toBe(true);
  expect(controller.confirmReadback("TEXT").ok).toBe(true);
  expect(controller.confirmPersonal().ok).toBe(true);
  controller.grantConsent("SAVE");
  expect((await controller.save()).ok).toBe(true);
  expect(save.mock.calls[0]?.[0]).toMatchObject({
    path: "PERSONAL",
    decisions: [],
    consents: [expect.objectContaining({ scope: "SAVE", role: "WORKER" })],
    personalReviews: [expect.objectContaining({ role: "WORKER" })],
  });
});
