# API & Services

All HTTP clients should live in `src/shared/services/`.

## Rules

- Feature API calls live in `src/features/<feature>/api.ts`.
- Hooks that call APIs live in `src/features/<feature>/hooks.ts`.
- Do not call `fetch()` directly from components.
- Response types must be explicit.
- No hardcoded secrets or private base URLs.
