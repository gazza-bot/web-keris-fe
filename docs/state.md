# State Management

## Use

| State                       | Tool           |
| --------------------------- | -------------- |
| Server data                 | TanStack Query |
| Client-only global UI state | Zustand        |
| Local component state       | `useState`     |

## Rules

- Never duplicate server data in Zustand.
- Query/mutation hooks live in feature `hooks.ts`.
- Stores live in `src/shared/store/`.
