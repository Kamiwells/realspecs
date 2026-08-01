# WORKFLOW

The Drill: Built the same feature a game compatibility submission form for realspecs twice. Round 1 used a single vague prompt with no follow-up. Round 2 used a precise prompt specifying exact fields, validation rules, accessibility requirements, and a request for tests upfront.

## Round 1 (vague)

The Prompt was simply "build me a form to submit game compatibility results." Prompt: “Build me a form to submit game compatibility results.” Copilot generated a visually polished dark‑theme form with required attributes, a “recent submissions” sidebar, and localStorage persistence I never asked for. It compiled cleanly on the first try (npm run build passed). However, the form silently diverged from my real data model: it omitted fields like RAM, “Settings used,” and FPS, and it invented its own verdict options (“Playable / Unplayable / Needs testing”) instead of my actual set (“Plays well / Playable with tweaks / Not recommended”). The feature looked complete, but every mismatch would have required refactoring later.

## Round 2 (precise)

I specified the exact eight fields in order, validation rules (required fields, FPS must reject negative/non-numeric input), accessibility requirements (proper label/id pairs, full keyboard usability), and asked for a Jest test file upfront.

This round was correct on the fields immediately but it wasn't smooth. Installing testing dependencies hit a React 19 vs `@testing-library/react` peer dependency conflict (fixed with `--legacy-peer-deps`). Then the generated `babel.config.cjs` broke the Next.js dev server, because Next.js's SWC compiler picks up any Babel config file globally and doesn't support that format I had to rename it and scope it specifically to Jest. Finally, the first test run failed 2/2 native HTML `required` validation was blocking form submission before React's own validation logic could run in the test environment. Adding `noValidate` to the form fixed it, letting custom validation take over. After these three fixes, tests passed cleanly.

## Comparison

Round 1 needed zero review effort to look finished, but every field assumption would've needed rework later since it didn't match my real data model. Round 2 needed real debugging effort upfront (three distinct issues, not code bugs but environment/config conflicts), but the result was actually correct on the first pass for the things I explicitly specified, plus verified working tests.

## AI mistake I caught

The noValidate issue was the sharpest one Copilot's own generated test suite silently failed because native browser validation was intercepting form submission before its custom validation logic ever ran. It diagnosed and fixed this itself once flagged, but it's a real example of AI-generated code and AI-generated tests conflicting with each other.