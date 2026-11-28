## Summary

Phase 06 applies a restrained accessibility and visual polish pass without changing domain or provider contracts.

## Changes

- Added design tokens aligned to the approved palette and responsive input/card styling.
- Added reduced-motion handling and clearer focus-visible treatment.
- Added semantic headings and polite live-region semantics for guided prompts.
- Documented manual accessibility and voice-rehearsal gates honestly in the handoff.

## Validation

- `npm run typecheck`
- `npm run lint`
- `npm run test` (36 tests)
- `npm run build`

## Limitations

Manual branded-Chrome screen-reader/contrast review and genuine voice rehearsal remain pending. Existing Phase 05 live benchmark blockers are not masked by this UI work.
