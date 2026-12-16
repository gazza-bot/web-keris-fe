import Link from "next/link";
import { AppLogo } from "@/shared/components/AppLogo";
import type { AppDirectoryItem } from "../types";

type AppCardProps = {
  app: AppDirectoryItem;
  href?: string;
};

export function AppCard({ app, href }: AppCardProps) {
  const targetHref = href ?? `/apps/${app.id}`;

  return (
    <Link
      href={targetHref}
      className="flex flex-col gap-3 rounded-[12px] border border-border bg-surface p-5 shadow-[var(--shadow-card)] transition-all hover:-translate-y-0.5 hover:border-brand"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <AppLogo slug={app.slug} name={app.name} size="md" />
          <div className="flex flex-col">
            <h3 className="text-[17px] font-bold leading-snug text-text-primary">
              {app.name}
            </h3>
            <p className="text-[12px] font-normal leading-[1.45] text-text-secondary">
              {app.category || "Umum"} · {app.platform}
            </p>
          </div>
        </div>

        {app.averageRating > 0 ? (
          <span
            aria-label={`Rata-rata rating ${app.averageRating.toFixed(1)} dari 5`}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border bg-warning-soft px-2 py-1 text-[12px] font-semibold text-warning"
          >
            <span aria-hidden="true">★</span>
            <span>{app.averageRating.toFixed(1)}</span>
          </span>
        ) : (
          <span className="inline-flex shrink-0 items-center rounded-lg border border-border bg-canvas px-2 py-1 text-[11px] font-medium text-text-secondary">
            Google Play
          </span>
        )}
      </div>

      <div className="flex items-center justify-between text-[13px] font-medium text-text-primary">
        <span>{app.reviewCountLabel}</span>
        <span className="text-[12px] font-normal text-text-secondary">
          {app.statusLabel}
        </span>
      </div>

      <p className="truncate text-[12px] font-normal leading-[1.45] text-text-secondary">
        {app.sentimentSummary}
      </p>
    </Link>
  );
}
