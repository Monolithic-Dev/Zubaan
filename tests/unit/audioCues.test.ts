import { describe, expect, it, vi } from "vitest";
import { playEarcon, type EarconType } from "../../src/utils/audioCues";

describe("Audio Cues Engine", () => {
  it("executes without throwing even when AudioContext is mocked or uninitialized", () => {
    const earcons: EarconType[] = [
      "mic_start",
      "mic_stop",
      "success",
      "warning",
      "confirmed",
      "coin",
    ];

    earcons.forEach((earcon) => {
      expect(() => playEarcon(earcon)).not.toThrow();
    });
  });

  it("handles synthetic oscillator ramps safely when AudioContext is provided", () => {
    const mockGain = {
      gain: {
        setValueAtTime: vi.fn(),
        linearRampToValueAtTime: vi.fn(),
        exponentialRampToValueAtTime: vi.fn(),
      },
      connect: vi.fn(),
    };

    const mockOsc = {
      type: "sine",
      frequency: {
        setValueAtTime: vi.fn(),
        exponentialRampToValueAtTime: vi.fn(),
      },
      connect: vi.fn(),
      start: vi.fn(),
      stop: vi.fn(),
    };

    const mockAudioContext = {
      currentTime: 0,
      state: "running",
      createOscillator: vi.fn(() => mockOsc),
      createGain: vi.fn(() => mockGain),
      destination: {},
      resume: vi.fn(),
    };

    // Attach mock window for node environment
    const originalWindow = globalThis.window;
    // @ts-expect-error Mock window for node
    globalThis.window = {
      AudioContext: vi.fn(
        () => mockAudioContext,
      ) as unknown as typeof AudioContext,
    };

    try {
      expect(() => playEarcon("mic_start")).not.toThrow();
      expect(() => playEarcon("success")).not.toThrow();
      expect(() => playEarcon("confirmed")).not.toThrow();
      expect(() => playEarcon("coin")).not.toThrow();
    } finally {
      globalThis.window = originalWindow;
    }
  });
});
