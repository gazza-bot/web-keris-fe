# Coming Soon Landing

Temporary pre-launch page ported from a previous project. **Do not reuse** its fonts, colors, animations, components, or code style.

## Where things live

| Area                 | Path                                           |
| -------------------- | ---------------------------------------------- |
| Route                | `src/app/coming-soon/`                         |
| Feature code         | `src/features/coming-soon/`                    |
| Styles               | `src/features/coming-soon/styles/style.css`    |
| Static assets        | `public/coming-soon/`                          |
| Asset path constants | `src/features/coming-soon/constants/assets.ts` |

The root layout (`src/app/layout.tsx`) only loads `shared/styles/globals.css`. Coming-soon CSS is imported in `app/coming-soon/layout.tsx` only.

## Boundaries

- Import `~/features/coming-soon/**` only from `app/coming-soon/` or other coming-soon files.
- Do not import coming-soon code from new project routes.
- Main site code must not live under `features/coming-soon/` or `public/coming-soon/`.
- Do not reuse coming-soon fonts, colors, animations, or assets for new project code.

## Launching the main site

1. Build the new app from `src/app/(public)/page.tsx` or additional route groups.
2. Keep the legacy landing at `/coming-soon` while needed.
3. Optionally delete `src/app/coming-soon`, `src/features/coming-soon`, and `public/coming-soon` once retired.

## Active mode

`NEXT_PUBLIC_SITE_MODE` - `coming-soon` (default) or `main`. See `src/shared/lib/env.js`.
