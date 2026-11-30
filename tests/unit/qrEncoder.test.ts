import { describe, expect, it } from "vitest";
import { generateQrMatrix, generateQrSvg } from "../../src/utils/qrEncoder";

describe("pure-ts qr encoder", () => {
  it("encodes short text into a valid Version 1 square matrix", () => {
    const matrix = generateQrMatrix("Zubaan", "L");
    expect(matrix.length).toBe(21);
    expect(matrix[0]?.length).toBe(21);
    // Finder patterns should have black corners
    expect(matrix[0]![0]).toBe(true);
    expect(matrix[0]![6]).toBe(true);
    expect(matrix[6]![0]).toBe(true);
    expect(matrix[0]![20]).toBe(true);
    expect(matrix[20]![0]).toBe(true);
  });

  it("scales up versions for longer text", () => {
    const shortText = "https://zubaan.in/app";
    const longText =
      "https://zubaan.in/app/verify#w=Raju&h=Suresh&l=painting&s=2026-12-07&d=3&r=70000&u=DAY&a=50000&p=2026-12-13&c=INR&v=1&g=e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
    const mShort = generateQrMatrix(shortText, "L");
    const mLong = generateQrMatrix(longText, "L");
    expect(mLong.length).toBeGreaterThan(mShort.length);
  });

  it("generates an SVG string with crisp edges and accessible title", () => {
    const svg = generateQrSvg(
      "upi://pay?pa=worker@upi&pn=Raju&am=500.00&cu=INR",
      {
        size: 200,
        title: "Scan to pay advance",
      },
    );
    expect(svg).toContain("<svg");
    expect(svg).toContain('viewBox="0 0 ');
    expect(svg).toContain('aria-label="Scan to pay advance"');
    expect(svg).toContain("<path");
  });
});
