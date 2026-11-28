import { useMemo, useState } from "react";
import type { Locale, Terms } from "../domain/types";
import { nextPrompt } from "../dialogue/policy";
import { readbackText } from "../dialogue/prompts";
export function Conversation({
  locale,
  stage,
  draft,
  onSubmit,
  onReadback,
}: {
  locale: Locale;
  stage: Parameters<typeof nextPrompt>[0];
  draft: Partial<Terms>;
  onSubmit: (field: keyof Terms, value: unknown) => void;
  onReadback: () => void;
}) {
  const [value, setValue] = useState("");
  const prompt = useMemo(
    () => nextPrompt(stage, locale, draft),
    [stage, locale, draft],
  );
  if (stage === "READBACK" && Object.keys(draft).length >= 8)
    return (
      <section className="card" aria-labelledby="review-heading">
        <h2 id="review-heading" tabIndex={-1}>
          Review exact fictional terms
        </h2>
        <p>{readbackText(draft as Terms, locale)}</p>
        <p>
          Text readback is separate from acceptance. This is not identity or
          legal verification.
        </p>
        <button onClick={onReadback}>I have reviewed these terms</button>
      </section>
    );
  if (!prompt) return null;
  return (
    <section className="card" aria-labelledby="conversation-heading">
      <h2 id="conversation-heading">Guided conversation</h2>
      <p role="status" aria-live="polite">
        {prompt.text}
      </p>
      <label htmlFor="conversation-value">Your fictional answer</label>
      <input
        id="conversation-value"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button
        onClick={() => {
          onSubmit(prompt.expectedField!, value);
          setValue("");
        }}
      >
        Submit answer
      </button>
    </section>
  );
}
