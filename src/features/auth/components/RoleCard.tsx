"use client";

import Link from "next/link";
import { buttonClasses } from "@/shared/components/ui/Button";
import { writeStoredRole, type WorkspaceRole } from "@/shared/lib/role-storage";
import type { RoleOption } from "../types";

const ROLE_ID_TO_WORKSPACE_ROLE: Record<RoleOption["id"], WorkspaceRole> = {
  "analyst-pm": "analyst",
  "customer-service": "cs",
  "admin-data": "admin",
};

type RoleCardProps = {
  role: RoleOption;
};

export function RoleCard({ role }: RoleCardProps) {
  return (
    <article className="flex flex-col justify-between gap-3 rounded-[12px] border border-border bg-surface p-5 shadow-[var(--shadow-card)]">
      <div className="flex flex-col gap-3">
        <h3 className="text-[20px] font-bold leading-[1.45] text-text-primary">
          {role.title}
        </h3>
        <p className="whitespace-pre-line text-[12px] font-normal leading-[1.45] text-text-secondary">
          {role.description}
        </p>
      </div>
      <div>
        <Link
          href={role.href}
          onClick={() => writeStoredRole(ROLE_ID_TO_WORKSPACE_ROLE[role.id])}
          className={buttonClasses()}
        >
          {role.ctaLabel}
        </Link>
      </div>
    </article>
  );
}
