# Frontend Integration Playbook

Use this when wiring external APIs into the Next.js frontend.

## First Pass

- Read `AGENTS.md`, `docs/api.md`, `docs/typescript.md`, `docs/state.md`, and the nearest colocated `AGENTS.md`.
- Check the real API contract first: OpenAPI, Swagger, backend docs, or live responses.
- Confirm auth method, cookie behavior, CORS/origin needs, base URL, and error envelope before coding.
- Add or update env vars in `.env.example`; never hardcode private URLs or secrets.
- Keep `src/app/` for routing and composition only.

## File Placement

| Code                       | Path                                 |
| -------------------------- | ------------------------------------ |
| Base HTTP client           | `src/shared/services/`               |
| Feature request functions  | `src/features/<feature>/api.ts`      |
| Query/mutation hooks       | `src/features/<feature>/hooks.ts`    |
| Feature data types         | `src/features/<feature>/types.ts`    |
| Feature validation schemas | `src/features/<feature>/schema/`     |
| UI assembly                | `src/features/<feature>/containers/` |
| Reusable components        | `src/shared/components/`             |
| App provider wrapper       | `src/shared/providers/`              |

Do not import one feature from another. Move reusable integration code to `shared/`.

## Provider Setup

- Create provider wrappers only when a library needs React context.
- Keep provider files small and client-only.
- Put shared app providers in `src/shared/providers/`.
- Import providers from `src/app/layout.tsx` only when at least one mounted component uses them.
- Do not put API calls, business logic, or feature-specific state inside providers.
- Do not make `page.tsx` a Client Component just to use a provider.
- Use one root provider composition instead of scattering library providers across pages.

Example shape:

```tsx
"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";

type ProvidersProps = {
  children: ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
```

Then compose it in layout:

```tsx
import { Providers } from "~/shared/providers/Providers";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

Do not add TanStack Query or other providers until the app actually uses their hooks.

## HTTP Client

- Create one small shared client for base URL, credentials, JSON parsing, and common errors.
- Put that shared backend client in `src/shared/services/api-client.ts`.
- Feature services must call the shared client instead of creating their own `fetch`, `http`, or `axios` wrappers.
- Backend base URLs must come from validated env vars, not literals in service files.
- Use `credentials: "include"` when the backend uses session cookies.
- Do not call `fetch()` directly from components.
- Keep feature `api.ts` as plain async functions.
- Return typed data, not raw `Response`.
- Treat non-2xx responses as typed failures.
- Do not swallow backend error messages; normalize them once.

## Types And Validation

- Derive request and response types from the API contract.
- Use `type` for DTOs and response shapes.
- Use Zod when data crosses trust boundaries: forms, query params, API responses that may drift.
- Avoid `any`, `unknown` leaks, and broad casts.
- Keep backend field names at the API boundary; map to UI labels in components.

## Server State

- Use TanStack Query for all server data.
- Put query and mutation hooks in `src/features/<feature>/hooks.ts`.
- Use stable query keys: `["registrations", competitionSlug, filters]`.
- Invalidate or update cache after successful mutations.
- Never copy server data into Zustand.
- Keep loading, empty, error, and success states explicit in the UI.

## Forms

- Use React Hook Form with Zod schemas for integration forms.
- Match required fields to the backend contract.
- Send only the payload the endpoint expects.
- Keep display labels separate from payload keys.
- Disable submit while mutation is pending.
- Show backend validation errors near the relevant field when possible.

## Auth

- Do not store tokens in `localStorage`.
- Prefer HttpOnly cookie sessions when provided by the backend.
- For protected endpoints, verify login, refresh/session behavior, and logout behavior with real requests.
- Handle `401` as unauthenticated and `403` as authenticated but forbidden.
- Never log passwords, tokens, cookies, or PII.

## Error Handling

- Normalize API errors into a small app shape:

```ts
type ApiError = {
  status: number;
  message: string;
  details?: unknown;
};
```

- Keep user-facing messages clear and short.
- Preserve technical details for debugging without exposing secrets.
- Add retry only for safe idempotent reads.
- Do not retry create/update/delete mutations by default.

## Endpoint Bring-Up Checklist

1. Fetch OpenAPI or backend docs.
2. Hit the endpoint manually with the intended auth and payload.
3. Record required headers, cookies, query params, and response shape.
4. Add or update shared service behavior only if multiple features need it.
5. Add feature `types.ts`, `schema/`, `api.ts`, and `hooks.ts`.
6. Wire the container/component.
7. Test loading, empty, error, validation, and success states.
8. Run `npm run typecheck`.
9. Run `npm run lint`.
10. If routes changed, clear stale `.next/types` before trusting type errors.

## OpenAPI Integration Notes

- Prefer generated or contract-derived types when the backend contract is stable.
- If writing types manually, keep them close to the endpoint and include examples from the docs.
- Use the raw JSON spec when Swagger UI hides detail.
- Verify routes that use path params with real IDs, not only dummy UUIDs.
- Check exports/download endpoints for content type and filename behavior.
- Separate "not implemented" responses from frontend bugs.

## Done Means

- No direct component `fetch()`.
- No business logic in `src/app/`.
- No hardcoded private base URLs.
- No token or PII logs.
- Types are explicit.
- Form payloads match backend keys.
- Query invalidation is handled.
- The feature works against the live API or documented mock.
