import type { Digest, Result } from "../domain/types";
export type HashPort = (canonicalText: string) => Promise<Result<Digest>>;
const sanitize = (value: unknown): unknown => {
  if (typeof value === "string") return value.normalize("NFC");
  if (Array.isArray(value)) return value.map(sanitize);
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(value).sort())
      out[key] = sanitize((value as Record<string, unknown>)[key]);
    return out;
  }
  return value;
};
export function canonical(value: unknown): Result<string> {
  try {
    return { ok: true, value: JSON.stringify(sanitize(value)) };
  } catch {
    return {
      ok: false,
      code: "INVALID_INPUT",
      messageKey: "canonical.invalid",
      retryable: false,
    };
  }
}
export async function sha256Hex(text: string): Promise<Result<Digest>> {
  try {
    const bytes = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(text),
    );
    return {
      ok: true,
      value: Array.from(new Uint8Array(bytes))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join(""),
    };
  } catch {
    return {
      ok: false,
      code: "UNSUPPORTED",
      messageKey: "crypto.unavailable",
      retryable: false,
    };
  }
}
export async function hashCanonical(
  value: unknown,
  hash: HashPort = sha256Hex,
): Promise<Result<Digest>> {
  const text = canonical(value);
  return text.ok ? hash(text.value) : text;
}
