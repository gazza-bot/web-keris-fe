# Styling

## Placement

| Style type          | Path                             |
| ------------------- | -------------------------------- |
| Global reset/tokens | `src/shared/styles/globals.css`  |
| Feature styles      | `src/features/<feature>/styles/` |
| Component styles    | colocated with component         |

## Rules

- Prefer Tailwind utilities for layout and spacing.
- Use CSS variables from globals for reusable tokens.
- Coming-soon CSS is imported only by `src/app/coming-soon/layout.tsx`.
- Do not reuse coming-soon fonts, colors, animations, or assets in new project code.
