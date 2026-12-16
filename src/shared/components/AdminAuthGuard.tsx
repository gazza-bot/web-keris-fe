"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  getServerAdminSnapshot,
  readAdminSession,
  restoreAdminSession,
  subscribeAdminSession,
} from "@/shared/lib/admin-auth";
import { getAccessToken } from "@/shared/services/api-client";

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
  const [checking, setChecking] = useState(() => !getAccessToken());

  useEffect(() => {
    let active = true;

    async function verify() {
      if (getAccessToken() && session) {
        if (active) setChecking(false);
        return;
      }

      const restored = await restoreAdminSession();
      if (!active) return;

      setChecking(false);
      if (!restored) {
        const next = pathname ? `?next=${encodeURIComponent(pathname)}` : "";
        router.replace(`/login${next}`);
      }
    }

    void verify();

    return () => {
      active = false;
    };
  }, [session, pathname, router]);

  if (checking || !session) {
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
