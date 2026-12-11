"use client";

import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore, type ReactNode } from "react";
import filkomLogo from "@/assets/filkom-logo.png";
import {
  getServerRoleSnapshot,
  readStoredRole,
  subscribeRole,
  type WorkspaceRole,
} from "@/shared/lib/role-storage";
import { AccountSwitcher } from "./AccountSwitcher";

export type { WorkspaceRole };

export type NavKey =
  | "apps"
  | "ai-mode"
  | "analytics"
  | "reviews"
  | "evaluation"
  | "recommendations"
  | "cs-queue"
  | "admin-dataset"
  | "admin-upload"
  | "admin-preprocess"
  | "admin-labeling"
  | "admin-audit";

type NavItemConfig = {
  key: NavKey;
  label: string;
  href: string;
};

const ROLE_NAV_ITEMS: Record<WorkspaceRole, NavItemConfig[]> = {
  analyst: [
    { key: "apps", label: "Semua aplikasi", href: "/apps" },
    { key: "ai-mode", label: "AI mode", href: "/ai-mode" },
    { key: "analytics", label: "Analisis aplikasi", href: "/analisis" },
    { key: "reviews", label: "Review explorer", href: "/reviews" },
    { key: "evaluation", label: "Evaluasi data", href: "/evaluasi" },
    { key: "recommendations", label: "Rekomendasi", href: "/rekomendasi" },
  ],
  cs: [
    { key: "apps", label: "Semua aplikasi", href: "/apps" },
    { key: "ai-mode", label: "AI mode", href: "/ai-mode" },
    { key: "analytics", label: "Analisis aplikasi", href: "/analisis" },
    { key: "reviews", label: "Review explorer", href: "/reviews" },
    { key: "evaluation", label: "Evaluasi data", href: "/evaluasi" },
    { key: "cs-queue", label: "Antrean layanan", href: "/antrean-layanan" },
  ],
  admin: [
    { key: "apps", label: "Aplikasi", href: "/apps" },
    { key: "admin-dataset", label: "Dataset", href: "/admin/dataset" },
    { key: "admin-upload", label: "Impor CSV", href: "/admin/impor" },
    { key: "admin-preprocess", label: "Preprocessing", href: "/admin/preprocessing" },
    { key: "admin-labeling", label: "Pelabelan", href: "/admin/pelabelan" },
    { key: "evaluation", label: "Evaluasi", href: "/evaluasi" },
    { key: "admin-audit", label: "Log aktivitas", href: "/admin/log" },
  ],
};

const DEFAULT_ROLE_LABEL: Record<WorkspaceRole, string> = {
  analyst: "Analyst / PM",
  cs: "Customer Service",
  admin: "Admin Data",
};

type WorkspaceShellProps = {
  breadcrumb: string;
  activeNav?: NavKey;
  role?: WorkspaceRole;
  userLabel?: string;
  children: ReactNode;
};

export function WorkspaceShell({
  breadcrumb,
  activeNav = "apps",
  role,
  userLabel,
  children,
}: WorkspaceShellProps) {
  const storedRole = useSyncExternalStore(
    subscribeRole,
    readStoredRole,
    getServerRoleSnapshot,
  );

  const activeRole = role ?? storedRole;
  const navItems = ROLE_NAV_ITEMS[activeRole];
  const displayUserLabel = userLabel ?? DEFAULT_ROLE_LABEL[activeRole];

  return (
    <div className="flex min-h-screen w-full bg-canvas">
      <aside className="hidden w-[240px] shrink-0 flex-col gap-3 bg-surface p-5 lg:flex">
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
              Review intelligence
            </span>
          </div>
        </Link>

        <nav aria-label="Main navigation" className="mt-2 flex w-[184px] flex-col gap-3">
          {navItems.map((item) => {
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

        <div className="flex w-[184px] flex-col gap-3 rounded-[12px] border border-border bg-brand-soft p-5">
          <span className="text-[12px] font-semibold leading-[1.45] text-text-primary">
            Status dataset
          </span>
          <p className="whitespace-pre-line text-[12px] font-normal leading-[1.45] text-text-secondary">
            {"Impor terakhir\n1 Des 2026, 09.30 WIB"}
          </p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-border bg-surface px-5 py-5">
          <p className="text-[12px] font-normal leading-[1.45] text-text-secondary">
            {breadcrumb}
          </p>
          <AccountSwitcher
            activeRole={activeRole}
            displayLabel={displayUserLabel}
          />
        </header>

        <main className="flex flex-1 flex-col gap-6 p-6 md:p-8">{children}</main>
      </div>
    </div>
  );
}
