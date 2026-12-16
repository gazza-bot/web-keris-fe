import { Suspense } from "react";
import { AdminLoginView } from "@/features/auth/containers/AdminLoginView";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F6F8FA] p-6 text-[14px] text-[#7A858F]">
          Memuat halaman login...
        </div>
      }
    >
      <AdminLoginView />
    </Suspense>
  );
}
