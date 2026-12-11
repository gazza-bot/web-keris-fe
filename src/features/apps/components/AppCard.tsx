import Link from "next/link";
import type { AppDirectoryItem } from "../types";

type AppCardProps = {
  app: AppDirectoryItem;
};

export function AppCard({ app }: AppCardProps) {
  return (
    <Link
      href={`/analisis?app=${app.slug}`}
      className="flex flex-col gap-3 rounded-[12px] border border-border bg-surface p-5 shadow-[var(--shadow-card)] transition-colors hover:border-brand"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-1">
          <h3 className="text-[20px] font-bold leading-[1.45] text-brand">
            {app.name}
          </h3>
          <p className="text-[12px] font-normal leading-[1.45] text-text-secondary">
            {app.category} · {app.platform}
          </p>
        </div>
        <span className="rounded-lg border border-border bg-brand-soft px-2.5 py-1 text-[12px] font-semibold leading-[1.45] text-brand">
          {app.statusLabel}
        </span>
      </div>

      <p className="text-[14px] font-medium leading-[1.45] text-text-primary">
        {app.reviewCountLabel}
      </p>
      <p className="text-[14px] font-normal leading-[1.45] text-text-secondary">
        {app.sentimentSummary}
      </p>
    </Link>
  );
}
