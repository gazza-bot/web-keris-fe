import { Suspense } from "react";
import { AdminLoginView } from "@/features/auth/containers/AdminLoginView";
import { PublicShell } from "@/shared/components/PublicShell";

export default function LoginPage() {
  return (
    <PublicShell>
      <Suspense
        fallback={
          <div className="flex flex-1 items-center justify-center p-6 text-[14px] text-text-secondary">
            Memuat halaman login...
          </div>
        }
      >
        <AdminLoginView />
      </Suspense>
    </PublicShell>
  );
}
