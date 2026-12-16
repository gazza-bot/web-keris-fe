"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import {
  getServerAdminSnapshot,
  readAdminSession,
  subscribeAdminSession,
} from "@/shared/lib/admin-auth";

type AdminAuthGuardProps = {
  children: ReactNode;
};

export function AdminAuthGuard({ children }: AdminAuthGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const session = useSyncExternalStore(
    subscribeAdminSession,
    readAdminSession,
    getServerAdminSnapshot,
  );

  useEffect(() => {
    if (session === null) {
      const next = pathname ? `?next=${encodeURIComponent(pathname)}` : "";
      router.replace(`/login${next}`);
    }
  }, [session, pathname, router]);

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-canvas p-6">
        <div className="rounded-[12px] border border-border bg-surface px-6 py-5 text-[14px] text-text-secondary shadow-[var(--shadow-card)]">
          Memeriksa sesi Admin Data...
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
