/**
 * Non-Custodial NPCI-Compliant UPI Advance Payment Intent Generator.
 * Connects informal wage terms to India's UPI Digital Public Infrastructure.
 * Generates upi://pay deep links and scan-to-pay QR codes with strict non-custodial boundaries.
 */

import type { Result } from "./types";
import { generateQrSvg } from "../utils/qrEncoder";

export interface UpiIntentParams {
  payeeVpa: string;
  payeeName: string;
  amountPaise: number;
  workLabel?: string;
}

export interface UpiIntentResult {
  uri: string;
  qrSvg: string;
  formattedAmount: string;
  sanitizedNote: string;
  payeeVpa: string;
}

const VPA_REGEX = /^[a-zA-Z0-9.\-_]{2,64}@[a-zA-Z]{2,32}$/;

export function isValidVpa(vpa: string): boolean {
  return VPA_REGEX.test(vpa.trim());
}

export function sanitizeUpiNote(note: string): string {
  // Retain alphanumeric characters, spaces, and hyphens; limit to 50 chars for NPCI compliance
  const cleaned = note
    .replace(/[^a-zA-Z0-9 \-_]/g, "")
    .trim()
    .slice(0, 50);
  return cleaned || "Advance payment";
}

export function buildUpiIntent(
  params: UpiIntentParams,
): Result<UpiIntentResult> {
  const vpa = params.payeeVpa.trim();
  if (!isValidVpa(vpa)) {
    return {
      ok: false,
      code: "INVALID_INPUT",
      messageKey: "upi.invalid_vpa",
      retryable: true,
    };
  }

  if (
    !Number.isSafeInteger(params.amountPaise) ||
    params.amountPaise <= 0 ||
    params.amountPaise > 100000000 // Max 10 lakh paise (10,000 INR advance upper bound)
  ) {
    return {
      ok: false,
      code: "INVALID_INPUT",
      messageKey: "upi.invalid_amount",
      retryable: false,
    };
  }

  const rawAmount = (params.amountPaise / 100).toFixed(2);
  const formattedAmount = `₹${(params.amountPaise / 100).toLocaleString("en-IN")}`;
  const noteContent = params.workLabel
    ? `Advance for ${params.workLabel}`
    : "Advance payment";
  const sanitizedNote = sanitizeUpiNote(noteContent);
  const payeeNameClean =
    params.payeeName
      .replace(/[^a-zA-Z0-9 ]/g, "")
      .trim()
      .slice(0, 50) || "Worker";

  const urlParams = new URLSearchParams();
  urlParams.set("pa", vpa);
  urlParams.set("pn", payeeNameClean);
  urlParams.set("am", rawAmount);
  urlParams.set("cu", "INR");
  urlParams.set("tn", sanitizedNote);

  const uri = `upi://pay?${urlParams.toString()}`;
  const qrSvg = generateQrSvg(uri, {
    size: 220,
    title: `UPI Payment QR of ${formattedAmount} to ${payeeNameClean}`,
  });

  return {
    ok: true,
    value: {
      uri,
      qrSvg,
      formattedAmount,
      sanitizedNote,
      payeeVpa: vpa,
    },
  };
}
