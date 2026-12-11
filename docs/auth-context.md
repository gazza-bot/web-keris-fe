# Auth Context (Admin)

Context untuk mengakses data user yang sudah login di sisi client, tanpa prop drilling.

**File:** `src/features/layout-admin/context/auth-context.tsx`

## API

| Export          | Deskripsi                                                     |
| --------------- | ------------------------------------------------------------- |
| `AuthProvider`  | Provider yang menerima `user: AuthDisplayUser`                |
| `useAuthUser()` | Hook untuk membaca user di komponen client manapun dalam tree |

## Data yang Tersedia

```ts
type AuthDisplayUser = {
  name: string;
  email: string;
};
```

## Cara Pakai

```tsx
"use client";

import { useAuthUser } from "~/features/layout-admin/context/auth-context";

export function MyComponent() {
  const user = useAuthUser();
  return <span>{user.name}</span>;
}
```

Komponen harus berada di dalam tree `AdminLayout` — provider sudah dipasang di sana.

## Arsitektur

```
MiminLayout (server)         ← baca cookie, fetch user
  └── AdminLayout (client)   ← pasang AuthProvider
        ├── Sidebar
        │     └── SidebarFooter
        │           └── UserProfile  ← useAuthUser()
        ├── MobileSidebar
        │     └── SidebarFooter
        │           └── UserProfile  ← useAuthUser()
        └── {children}               ← juga bisa useAuthUser()
```

## Rules

- Jangan pakai untuk state yang bisa berubah tanpa reload — ini hanya snapshot dari data saat render.
- Jangan taruh di Zustand; data ini berasal dari server, bukan client state murni.
- Provider hanya ada di admin area (`/mimin`). Jangan pakai di luar `AdminLayout`.
