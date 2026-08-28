# CLAUDE.md

## Voice card
Direct, clear, honest, light wit, confident, no-jargon

## Project

realspecs — a game compatibility checker for budget & integrated-graphics
laptops, based on real-world tested data rather than official spec sheets.

## Stack

- React + Next.js (as directed by the FlyRank AI internship curriculum)
- Tailwind CSS for styling
- Git + Conventional Commits for version control

## Conventions

- Use functional components and React Hooks (no class components)
- Prefer semantic HTML elements over generic divs where possible
- Keep components small and single-purpose
- Commit messages follow Conventional Commits format
  (e.g. `feat:`, `fix:`, `docs:`, `chore:`)

## Notes for AI assistant

- I'm a self-taught frontend dev with vanilla HTML/CSS/JS experience,
  currently learning React and Next.js for the first time through this
  internship
- Prefer Socratic/guided help — ask me questions or point me in the right
  direction rather than writing full solutions outright, unless I
  explicitly ask for code
- Explain new React/Next.js concepts briefly before using them, since
  I'm new to the framework

## Project-specific rules from workflow drill

- Do not invent form fields or verdict values: always match the existing data model and copy the exact labels/options I specify.  
- For forms with custom React validation and tests, add `noValidate` on the `<form>` or explicitly decide when native browser validation should be disabled.
- Treat AI-generated build and test configs (Jest, Babel, SWC) as hypotheses: propose changes, but keep them scoped so they do not break Next.js defaults.
- When generating features, prefer a simple, spec-accurate v0 over extra UI flourishes (dark themes, side panels, persistence) unless I explicitly ask for them.
