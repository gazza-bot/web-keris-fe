"use client";

import Link from "next/link";
import { AppLogo } from "@/shared/components/AppLogo";
import { PageHeading } from "@/shared/components/PageHeading";
import { MetricCard } from "@/shared/components/ui/MetricCard";
import { APP_CATALOG, getCatalogStats } from "@/shared/lib/apps-catalog";

export function AdminAppsView() {
  const { totalApps, totalCategories } = getCatalogStats();

  return (
    <>
      <PageHeading
        title="Aplikasi"
        description="Daftar aplikasi terdaftar beserta kategori dan versi dataset aktif."
      />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <MetricCard
          label="Aplikasi"
          value={String(totalApps)}
          detail="Total aplikasi terpantau"
          tone="brand"
        />
        <MetricCard
          label="Kategori"
          value={String(totalCategories)}
          detail="Kategori aplikasi aktif"
          tone="neutral"
        />
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {APP_CATALOG.map((app) => (
          <article
            key={app.slug}
            className="flex items-start gap-4 rounded-[12px] border border-border bg-surface p-5 shadow-[var(--shadow-card)]"
          >
            <AppLogo slug={app.slug} name={app.name} size="md" />
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h2 className="text-[16px] font-semibold text-text-primary">
                    {app.name}
                  </h2>
                  <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand">
                    {app.category}
                  </span>
                </div>
                <span className="rounded-md border border-border bg-canvas px-2 py-0.5 text-[12px] font-medium text-text-secondary">
                  {app.latestVersion}
                </span>
              </div>

              <p className="text-[13px] text-text-secondary">
                {app.reviewCountLabel} · Rating rata-rata{" "}
                {app.averageRating.toFixed(1)}
              </p>

              <p className="text-[12px] text-text-secondary">
                {app.sentimentSummary}
              </p>

              <div className="mt-1 flex items-center justify-between border-t border-border pt-3">
                <span className="text-[12px] font-medium text-text-secondary">
                  Platform: {app.platform}
                </span>
                <Link
                  href={`/apps/${app.slug}`}
                  className="text-[12px] font-semibold text-brand hover:underline"
                >
                  Lihat analitik publik
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
