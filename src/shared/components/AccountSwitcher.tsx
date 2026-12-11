"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { writeStoredRole, type WorkspaceRole } from "@/shared/lib/role-storage";

type AccountOption = {
  role: WorkspaceRole;
  label: string;
  description: string;
  href: string;
};

const ACCOUNT_OPTIONS: AccountOption[] = [
  {
    role: "analyst",
    label: "Analyst / PM",
    description: "Aplikasi, insight, evaluasi & rekomendasi",
    href: "/apps",
  },
  {
    role: "cs",
    label: "Customer Service",
    description: "Antrean layanan & tinjauan feedback",
    href: "/antrean-layanan",
  },
  {
    role: "admin",
    label: "Admin Data",
    description: "Dataset, impor CSV, preprocessing & pelabelan",
    href: "/admin/dataset",
  },
];

type AccountSwitcherProps = {
  activeRole: WorkspaceRole;
  displayLabel: string;
};

export function AccountSwitcher({
  activeRole,
  displayLabel,
}: AccountSwitcherProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function handleSelect(option: AccountOption) {
    writeStoredRole(option.role);
    setOpen(false);
    router.push(option.href);
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-[12px] font-semibold leading-[1.45] text-text-secondary transition-colors hover:bg-canvas hover:text-text-primary"
      >
        <span>{displayLabel}</span>
        <span aria-hidden="true" className="text-[10px] text-text-secondary">
          ▾
        </span>
      </button>

      {open ? (
        <div
          role="menu"
          aria-label="Ubah akun"
          className="absolute right-0 z-50 mt-2 w-64 rounded-[12px] border border-border bg-surface p-2 shadow-[var(--shadow-card)]"
        >
          <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-text-secondary">
            Ubah akun workspace
          </p>
          <div className="flex flex-col gap-1">
            {ACCOUNT_OPTIONS.map((option) => {
              const isSelected = option.role === activeRole;
              return (
                <button
                  key={option.role}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isSelected}
                  onClick={() => handleSelect(option)}
                  className={
                    isSelected
                      ? "flex w-full cursor-pointer flex-col items-start rounded-lg bg-brand-soft px-3 py-2 text-left"
                      : "flex w-full cursor-pointer flex-col items-start rounded-lg px-3 py-2 text-left transition-colors hover:bg-canvas"
                  }
                >
                  <span className="flex w-full items-center justify-between text-[13px] font-medium text-text-primary">
                    {option.label}
                    {isSelected ? (
                      <span className="text-[11px] font-semibold text-brand">
                        Aktif
                      </span>
                    ) : null}
                  </span>
                  <span className="text-[11px] font-normal text-text-secondary">
                    {option.description}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="my-1.5 border-t border-border" />
          <Link
            href="/"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="block rounded-lg px-3 py-2 text-[12px] font-medium text-text-secondary transition-colors hover:bg-canvas hover:text-text-primary"
          >
            Halaman pilih peran
          </Link>
        </div>
      ) : null}
    </div>
  );
}
