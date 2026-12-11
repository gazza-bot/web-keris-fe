# Architecture & Folder Structure

```txt
src/
├── app/                 # Next.js routing only
├── assets/              # Imported assets
├── features/            # Business domains
└── shared/              # Reusable primitives/utilities
```

## Placement

| Area                    | Path                        |
| ----------------------- | --------------------------- |
| Routes/layouts          | `src/app/`                  |
| Business feature        | `src/features/<feature>/`   |
| UI primitives           | `src/shared/components/ui/` |
| Reusable app components | `src/shared/components/`    |
| Shared utils            | `src/shared/lib/`           |
| Shared styles           | `src/shared/styles/`        |
| Global types            | `src/shared/types/`         |
| Services/API client     | `src/shared/services/`      |

## Hard Rules

- `app/` is routing and composition only.
- Features cannot import other features.
- Shared code cannot import from features.
- Components used by multiple areas, such as registration forms and admin tables, live in `src/shared/components/`.
- Coming soon is legacy and isolated under `src/features/coming-soon`.
- New application code must not reuse coming-soon assets or styles.
