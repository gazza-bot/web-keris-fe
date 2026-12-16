"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore, type ReactNode } from "react";
import filkomLogo from "@/assets/filkom-logo.png";
import {
  getServerAdminSnapshot,
  readAdminSession,
  subscribeAdminSession,
} from "@/shared/lib/admin-auth";

type PublicShellProps = {
  children: ReactNode;
};

export function PublicShell({ children }: PublicShellProps) {
  const pathname = usePathname();
  const adminSession = useSyncExternalStore(
    subscribeAdminSession,
    readAdminSession,
    getServerAdminSnapshot,
  );

  const isAppsActive = pathname === "/apps" || pathname.startsWith("/apps/");

  return (
    <div className="flex min-h-screen w-full flex-col bg-canvas">
      <header className="sticky top-0 z-30 border-b border-border bg-surface/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-3.5 md:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src={filkomLogo}
              alt="FILKOM UB"
              width={110}
              height={40}
              priority
              className="h-9 w-auto object-contain"
            />
            <div className="hidden h-6 w-px bg-border sm:block" />
            <div className="flex flex-col">
              <span className="text-[16px] font-bold leading-tight text-text-primary">
                AppInsight
              </span>
              <span className="text-[11px] font-normal leading-tight text-text-secondary">
                Analisis Sentimen KERIS
              </span>
            </div>
          </Link>

          <nav
            aria-label="Public navigation"
            className="flex items-center gap-2 sm:gap-3"
          >
            <Link
              href="/"
              className={
                pathname === "/"
                  ? "rounded-lg bg-brand-soft px-3 py-2 text-[13px] font-semibold text-brand"
                  : "rounded-lg px-3 py-2 text-[13px] font-medium text-text-secondary transition-colors hover:bg-canvas hover:text-text-primary"
              }
            >
              Beranda
            </Link>
            <Link
              href="/apps"
              className={
                isAppsActive
                  ? "rounded-lg bg-brand-soft px-3 py-2 text-[13px] font-semibold text-brand"
                  : "rounded-lg px-3 py-2 text-[13px] font-medium text-text-secondary transition-colors hover:bg-canvas hover:text-text-primary"
              }
            >
              Aplikasi
            </Link>
            <Link
              href={adminSession ? "/admin/dashboard" : "/login"}
              className="rounded-lg border border-border bg-surface px-3 py-2 text-[13px] font-medium text-text-primary transition-colors hover:border-brand hover:text-brand"
            >
              {adminSession ? "Dasbor Admin" : "Login Admin"}
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex flex-1 flex-col">{children}</main>
    </div>
  );
}
