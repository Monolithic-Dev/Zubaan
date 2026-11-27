import type { Candidate, Terms } from "../domain/types";
import { extract } from "../nlp/extract";
import type { InputEvent, TurnContext } from "../voice/types";
export function candidateFromInput(
  input: InputEvent,
  draft: Partial<Terms>,
  context: TurnContext,
): Candidate {
  return extract(input, draft, context);
}
