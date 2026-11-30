/**
 * Zero-Dependency Cross-Device QR Handoff Codec & Verification Domain Logic.
 * Serializes immutable agreement terms into compact URL fragments for optical transfer,
 * and verifies cryptographic integrity on the receiving device.
 */

import type { Result, Role, Terms } from "./types";
import { validateTerms } from "./validate";
import { hashCanonical } from "../export/canonical";

export interface HandoffPayload {
  terms: Terms;
  revisionNo: number;
  proposedBy: Role;
  payloadDigest: string;
  revisionDigest?: string | undefined;
}

export async function createHandoffPayload(
  terms: Terms,
  revisionNo: number,
  proposedBy: Role,
  revisionDigest?: string,
): Promise<Result<HandoffPayload>> {
  if (
    !Number.isSafeInteger(revisionNo) ||
    revisionNo < 1 ||
    (proposedBy !== "WORKER" && proposedBy !== "HIRER") ||
    (revisionDigest !== undefined && !/^[a-f0-9]{64}$/i.test(revisionDigest))
  ) {
    return {
      ok: false,
      code: "INVALID_INPUT",
      messageKey: "handoff.invalid_metadata",
      retryable: false,
    };
  }
  const digestRes = await hashCanonical({
    terms,
    revisionNo,
    proposedBy,
    revisionDigest: revisionDigest ?? null,
  });
  if (!digestRes.ok) return digestRes;

  return {
    ok: true,
    value: {
      terms,
      revisionNo,
      proposedBy,
      payloadDigest: digestRes.value,
      revisionDigest,
    },
  };
}

export function encodeHandoffUrl(
  baseUrl: string,
  payload: HandoffPayload,
): string {
  const params = new URLSearchParams();
  const t = payload.terms;

  params.set("w", t.workerAlias);
  params.set("h", t.hirerAlias);
  params.set("l", t.workLabel);
  params.set("s", t.startDate);
  params.set("d", String(t.plannedDays));
  params.set("r", String(t.dailyRatePaise));
  params.set("u", t.rateUnit);
  params.set("a", String(t.proposedAdvancePaise));
  params.set("p", t.paymentDueDate);
  params.set("c", t.currency);
  params.set("v", String(payload.revisionNo));
  params.set("b", payload.proposedBy);
  params.set("g", payload.payloadDigest);
  if (payload.revisionDigest) {
    params.set("rg", payload.revisionDigest);
  }

  const cleanBase = baseUrl.split("#")[0]!.split("?")[0]!;
  return `${cleanBase}#${params.toString()}`;
}

export async function decodeHandoffUrl(
  rawInput: string,
  referenceDate: string,
): Promise<Result<HandoffPayload>> {
  try {
    let searchString = "";
    if (rawInput.includes("#")) {
      searchString = rawInput.split("#")[1] || "";
    } else if (rawInput.includes("?")) {
      searchString = rawInput.split("?")[1] || "";
    } else {
      searchString = rawInput;
    }

    const params = new URLSearchParams(searchString);
    const workerAlias = params.get("w");
    const hirerAlias = params.get("h");
    const workLabel = params.get("l");
    const startDate = params.get("s");
    const plannedDaysRaw = params.get("d");
    const dailyRatePaiseRaw = params.get("r");
    const rateUnit = params.get("u");
    const proposedAdvancePaiseRaw = params.get("a");
    const paymentDueDate = params.get("p");
    const currency = params.get("c");
    const revisionNoRaw = params.get("v");
    const proposedByRaw = params.get("b");
    const expectedTermsDigest = params.get("g");
    const revisionDigest = params.get("rg") || undefined;

    if (
      !workerAlias ||
      !hirerAlias ||
      !workLabel ||
      !startDate ||
      !plannedDaysRaw ||
      !dailyRatePaiseRaw ||
      !paymentDueDate ||
      !expectedTermsDigest ||
      !revisionNoRaw ||
      !proposedByRaw ||
      !rateUnit ||
      !currency ||
      proposedAdvancePaiseRaw === null
    ) {
      return {
        ok: false,
        code: "INVALID_INPUT",
        messageKey: "handoff.missing_parameters",
        retryable: false,
      };
    }

    const unvalidatedTerms = {
      workerAlias,
      hirerAlias,
      workLabel,
      startDate,
      plannedDays: Number(plannedDaysRaw),
      dailyRatePaise: Number(dailyRatePaiseRaw),
      rateUnit,
      proposedAdvancePaise: Number(proposedAdvancePaiseRaw),
      paymentDueDate,
      currency,
    };

    const validated = validateTerms(unvalidatedTerms, referenceDate);
    if (!validated.ok) {
      return validated;
    }

    const revisionNo = Number(revisionNoRaw);
    if (
      !Number.isSafeInteger(revisionNo) ||
      revisionNo < 1 ||
      (proposedByRaw !== "WORKER" && proposedByRaw !== "HIRER") ||
      (revisionDigest !== undefined && !/^[a-f0-9]{64}$/i.test(revisionDigest))
    ) {
      return {
        ok: false,
        code: "INVALID_INPUT",
        messageKey: "handoff.invalid_metadata",
        retryable: false,
      };
    }
    const proposedBy: Role = proposedByRaw;

    // Cover terms and all handoff metadata so changing proposer or revision is detected.
    const recomputedDigestRes = await hashCanonical({
      terms: validated.value,
      revisionNo,
      proposedBy,
      revisionDigest: revisionDigest ?? null,
    });
    if (!recomputedDigestRes.ok) return recomputedDigestRes;
    if (recomputedDigestRes.value !== expectedTermsDigest) {
      return {
        ok: false,
        code: "INTEGRITY_FAILED",
        messageKey: "handoff.integrity_mismatch",
        retryable: false,
      };
    }

    return {
      ok: true,
      value: {
        terms: validated.value,
        revisionNo,
        proposedBy,
        payloadDigest: recomputedDigestRes.value,
        revisionDigest,
      },
    };
  } catch {
    return {
      ok: false,
      code: "INVALID_INPUT",
      messageKey: "handoff.parse_failed",
      retryable: false,
    };
  }
}
