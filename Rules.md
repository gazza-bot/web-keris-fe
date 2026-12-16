<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read `node_modules/next/dist/docs/` before writing code.

<!-- END:nextjs-agen t-rules -->

---

# Agent Rules Index

This file is the entry point. Detailed rules live in `docs/` and colocated `AGENTS.md`
files under `src/`.

## Core Principles

- TypeScript strictly.
- Colocate by domain.
- No business logic in `app/`.
- No junk comments.
- Read colocated `AGENTS.md` before touching that area.

## Rule Files

| Concern               | File                            |
| --------------------- | ------------------------------- |
| Folder structure      | `docs/architecture.md`          |
| API & services        | `docs/api.md`                   |
| Frontend integrations | `docs/frontend-integrations.md` |
| Styling               | `docs/styling.md`               |
| TypeScript            | `docs/typescript.md`            |
| State management      | `docs/state.md`                 |
| Security              | `docs/security.md`              |
| Git                   | `docs/git.md`                   |
| Coming soon isolation | `docs/coming-soon.md`           |

## Boundaries

- New app code starts from `src/app/(public)/`.
- Legacy coming soon stays isolated in `src/app/coming-soon`, `src/features/coming-soon`,
  and `public/coming-soon`.
- Do not reuse coming-soon code, styles, assets, or conventions for new project code.

<!-- BEGIN:ai-response-rules -->

## AI Rules

- No yapping.
- No unnecessary comments.
- No over-explaining.
- Keep responses short and direct.
- Prefer code over explanations.
- Only comment complex or non-obvious logic.

<!-- END:ai-response-rules -->
