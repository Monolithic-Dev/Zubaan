import { describe, expect, it } from "vitest";
import {
  buildUpiIntent,
  isValidVpa,
  sanitizeUpiNote,
} from "../../src/domain/upi";

describe("upi intent generator", () => {
  it("validates standard Indian VPA patterns", () => {
    expect(isValidVpa("raju@okaxis")).toBe(true);
    expect(isValidVpa("9876543210@paytm")).toBe(true);
    expect(isValidVpa("worker.labor@ibl")).toBe(true);
    expect(isValidVpa("invalid-vpa")).toBe(false);
    expect(isValidVpa("@axis")).toBe(false);
    expect(isValidVpa("raju@")).toBe(false);
  });

  it("sanitizes transaction notes to adhere to NPCI limits", () => {
    expect(sanitizeUpiNote("Advance for painting & whitewashing! $100%")).toBe(
      "Advance for painting  whitewashing 100",
    );
  });

  it("builds a valid upi://pay URI with integer paise conversion and QR SVG", () => {
    const result = buildUpiIntent({
      payeeVpa: "raju@okaxis",
      payeeName: "Raju Painter",
      amountPaise: 50000,
      workLabel: "painting",
    });

    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(result.value.uri).toContain("upi://pay?");
    expect(result.value.uri).toContain("pa=raju%40okaxis");
    expect(result.value.uri).toContain("pn=Raju+Painter");
    expect(result.value.uri).toContain("am=500.00");
    expect(result.value.uri).toContain("cu=INR");
    expect(result.value.uri).toContain("tn=Advance+for+painting");
    expect(result.value.formattedAmount).toBe("₹500");
    expect(result.value.qrSvg).toContain("<svg");
  });

  it("rejects non-positive or unsafe amounts", () => {
    const zeroRes = buildUpiIntent({
      payeeVpa: "raju@okaxis",
      payeeName: "Raju",
      amountPaise: 0,
    });
    expect(zeroRes.ok).toBe(false);

    const negRes = buildUpiIntent({
      payeeVpa: "raju@okaxis",
      payeeName: "Raju",
      amountPaise: -100,
    });
    expect(negRes.ok).toBe(false);
  });
});
