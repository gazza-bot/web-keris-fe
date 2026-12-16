"use client";

import { useAppsQuery, useCategoriesQuery } from "@/features/apps/hooks";

export function LandingStatsSection() {
  const appsQuery = useAppsQuery();
  const categoriesQuery = useCategoriesQuery();

  const appsCount = appsQuery.data?.length ?? 0;
  const categories = categoriesQuery.data ?? [];
  const categoriesSummary =
    categories.length > 0
      ? categories
          .slice(0, 3)
          .map((cat) => cat.name)
          .join(", ")
      : "Belum ada kategori";

  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12 md:px-8">
      <div className="mb-6 flex flex-col gap-1">
        <h2 className="text-[20px] font-bold text-text-primary">
          Ringkasan Data Tersedia
        </h2>
        <p className="text-[14px] text-text-secondary">
          Statistik langsung dari katalog aplikasi dan kategori yang terdaftar
          di sistem.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="flex flex-col gap-2 rounded-[12px] border border-border border-t-[3px] border-t-brand bg-surface p-6 shadow-[var(--shadow-card)]">
          <span className="text-[13px] font-medium text-text-secondary">
            Jumlah Aplikasi
          </span>
          <span className="text-[36px] font-bold leading-tight text-brand">
            {appsQuery.isLoading ? "..." : appsCount}
          </span>
          <span className="text-[12px] text-text-secondary">
            Aplikasi aktif terindeks
          </span>
        </div>

        <div className="flex flex-col gap-2 rounded-[12px] border border-border border-t-[3px] border-t-success bg-surface p-6 shadow-[var(--shadow-card)]">
          <span className="text-[13px] font-medium text-text-secondary">
            Jumlah Kategori
          </span>
          <span className="text-[36px] font-bold leading-tight text-success">
            {categoriesQuery.isLoading ? "..." : categories.length}
          </span>
          <span className="truncate text-[12px] text-text-secondary">
            {categoriesSummary}
          </span>
        </div>

        <div className="flex flex-col gap-2 rounded-[12px] border border-border border-t-[3px] border-t-warning bg-surface p-6 shadow-[var(--shadow-card)]">
          <span className="text-[13px] font-medium text-text-secondary">
            Sumber Data
          </span>
          <span className="text-[28px] font-bold leading-tight text-warning">
            Google Play
          </span>
          <span className="text-[12px] text-text-secondary">
            Klasifikasi sentimen &amp; aspek otomatis
          </span>
        </div>
      </div>
    </section>
  );
}
