import { expect, it } from "vitest";
import {
  levenshtein,
  nearestRank,
  slotEM,
} from "../../scripts/evaluationMetrics";

it("uses explicit denominators and null for empty slots", () => {
  expect(slotEM(64, 80)).toEqual({ correct: 64, required: 80, value: 0.8 });
  expect(slotEM(0, 0).value).toBeNull();
  expect(() => slotEM(2, 1)).toThrow();
});

it("computes code-point edit distance and nearest-rank latency", () => {
  expect(levenshtein("नमस्ते", "नमस्ते")).toBe(0);
  expect(levenshtein("kit", "sit")).toBe(1);
  expect(nearestRank([30, 10, 20], 0.95)).toBe(30);
  expect(nearestRank([], 0.95)).toBeNull();
});
