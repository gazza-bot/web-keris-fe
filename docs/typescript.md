# TypeScript

## Rules

- No `any`.
- No `@ts-ignore`.
- Prefer named exports outside `src/app`.
- Use `type` for data shapes and unions.
- Use `interface` for contracts intended to be extended.
- Validate user input with Zod when data crosses trust boundaries.
