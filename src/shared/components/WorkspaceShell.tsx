import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import filkomLogo from "@/assets/filkom-logo.png";

export type NavKey =
  | "apps"
  | "ai-mode"
  | "analytics"
  | "reviews"
  | "evaluation"
  | "recommendations";

type NavItemConfig = {
  key: NavKey;
  label: string;
  href: string;
};

const NAV_ITEMS: NavItemConfig[] = [
  { key: "apps", label: "Semua aplikasi", href: "/apps" },
  { key: "ai-mode", label: "AI mode", href: "/ai-mode" },
  { key: "analytics", label: "Analisis aplikasi", href: "/analisis" },
  { key: "reviews", label: "Review explorer", href: "/reviews" },
  { key: "evaluation", label: "Evaluasi data", href: "/evaluasi" },
  { key: "recommendations", label: "Rekomendasi", href: "/rekomendasi" },
];

type WorkspaceShellProps = {
  breadcrumb: string;
  activeNav?: NavKey;
  userLabel?: string;
  children: ReactNode;
};

export function WorkspaceShell({
  breadcrumb,
  activeNav = "apps",
  userLabel = "Pengguna",
  children,
}: WorkspaceShellProps) {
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
          {NAV_ITEMS.map((item) => {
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
          <Link
            href="/"
            className="rounded-lg border border-border bg-surface px-3 py-2 text-[12px] font-semibold leading-[1.45] text-text-secondary transition-colors hover:bg-canvas hover:text-text-primary"
          >
            {userLabel}
          </Link>
        </header>

        <main className="flex flex-1 flex-col gap-6 p-6 md:p-8">{children}</main>
      </div>
    </div>
  );
}
