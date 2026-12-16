"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSyncExternalStore, type ReactNode } from "react";
import filkomLogo from "@/assets/filkom-logo.png";
import {
  clearAdminSession,
  getServerAdminSnapshot,
  readAdminSession,
  subscribeAdminSession,
} from "@/shared/lib/admin-auth";
import { AdminAuthGuard } from "./AdminAuthGuard";

export type AdminNavKey =
  "admin-dashboard" | "admin-apps" | "admin-imports" | "admin-audit";

const ADMIN_NAV_ITEMS: { key: AdminNavKey; label: string; href: string }[] = [
  { key: "admin-dashboard", label: "Dashboard", href: "/admin/dashboard" },
  { key: "admin-apps", label: "Aplikasi", href: "/admin/apps" },
  { key: "admin-imports", label: "Imports", href: "/admin/imports" },
  { key: "admin-audit", label: "Log aktivitas", href: "/a/log" },
];

type AdminShellProps = {
  breadcrumb: string;
  activeNav: AdminNavKey;
  children: ReactNode;
};

export function AdminShell({
  breadcrumb,
  activeNav,
  children,
}: AdminShellProps) {
  const router = useRouter();
  const session = useSyncExternalStore(
    subscribeAdminSession,
    readAdminSession,
    getServerAdminSnapshot,
  );

  function handleLogout() {
    clearAdminSession();
    router.push("/login");
  }

  return (
    <AdminAuthGuard>
      <div className="flex min-h-screen w-full bg-canvas">
        <aside className="hidden w-[240px] shrink-0 flex-col gap-3 border-r border-border bg-surface p-5 lg:flex">
          <Link href="/" className="flex flex-col gap-3">
            <Image
              src={filkomLogo}
              alt="FILKOM UB"
              width={160}
              height={64}
              priority
              className="h-16 w-40 object-contain object-left"
            />
            <div className="flex flex-col gap-0.5">
              <span className="text-[21px] font-bold leading-[1.45] text-text-primary">
                AppInsight
              </span>
              <span className="text-[12px] font-normal leading-[1.45] text-text-secondary">
                Admin Data Panel
              </span>
            </div>
          </Link>

          <nav
            aria-label="Admin navigation"
            className="mt-2 flex w-[196px] flex-col gap-2"
          >
            {ADMIN_NAV_ITEMS.map((item) => {
              const isActive = item.key === activeNav;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? "rounded-lg border-l-4 border-brand bg-brand-soft p-3 text-[14px] font-medium leading-[1.45] text-text-primary"
                      : "rounded-lg p-3 text-[14px] font-medium leading-[1.45] text-text-secondary transition-colors hover:bg-canvas hover:text-text-primary"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex-1" />

          <div className="flex w-[196px] flex-col gap-2 rounded-[12px] border border-border bg-brand-soft p-4">
            <span className="text-[12px] font-semibold leading-[1.45] text-text-primary">
              Status dataset
            </span>
            <p className="whitespace-pre-line text-[12px] font-normal leading-[1.45] text-text-secondary">
              {"Impor terakhir\n1 Des 2026, 09.30 WIB"}
            </p>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface px-5 py-4">
            <p className="text-[12px] font-normal leading-[1.45] text-text-secondary">
              {breadcrumb}
            </p>
            <div className="flex items-center gap-3">
              <span className="text-[12px] font-medium text-text-primary">
                {session?.name ?? "Admin Data"}
              </span>
              <Link
                href="/"
                className="rounded-lg border border-border bg-surface px-3 py-1.5 text-[12px] font-medium text-text-secondary transition-colors hover:bg-canvas hover:text-text-primary"
              >
                Halaman Publik
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="cursor-pointer rounded-lg border border-border bg-surface px-3 py-1.5 text-[12px] font-semibold text-danger transition-colors hover:bg-danger-soft"
              >
                Keluar
              </button>
            </div>
          </header>

          <nav
            aria-label="Mobile admin navigation"
            className="flex flex-wrap gap-2 border-b border-border bg-surface px-5 py-2.5 lg:hidden"
          >
            {ADMIN_NAV_ITEMS.map((item) => {
              const isActive = item.key === activeNav;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={
                    isActive
                      ? "rounded-lg bg-brand-soft px-3 py-1.5 text-[12px] font-semibold text-brand"
                      : "rounded-lg px-3 py-1.5 text-[12px] font-medium text-text-secondary hover:bg-canvas"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <main className="flex flex-1 flex-col gap-6 p-6 md:p-8">
            {children}
          </main>
        </div>
      </div>
    </AdminAuthGuard>
  );
}
