export const SYNTHETIC_ONLY = true as const;
export const ENABLE_LEDGER = false as const;
export const DEFAULT_LOCALE = "hi-IN" as const;
export const SUPPORTED_LOCALES = ["hi-IN", "en-IN"] as const;
export const SCHEMA_VERSION = 1 as const;
export const DEMO_REFERENCE_DATE = "2026-11-27" as const;
export const ASR_START_TIMEOUT_MS = 5000;
export const LISTEN_TIMEOUT_MS = 15000;
export const SILENCE_TIMEOUT_MS = 5000;
export const ASR_DRAIN_TIMEOUT_MS = 3000;
export const TTS_TIMEOUT_MS = 30000;
export const TTS_VOICE_LOAD_TIMEOUT_MS = 2000;
export const MAX_FAILED_ATTEMPTS = 2;
export const PROVIDER_LOW_CONFIDENCE = 0.6;
export const MAX_TURN_CHARS = 500;
export const MAX_RECORDS = 100;
const requestedVersion: string = import.meta.env.VITE_BUILD_VERSION ?? "";
export const BUILD_VERSION = /^[A-Za-z0-9._-]{1,64}$/.test(requestedVersion)
  ? requestedVersion
  : "dev";
