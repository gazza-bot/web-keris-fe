"use client";

import { useMemo, useState } from "react";
import { AppLogo } from "@/shared/components/AppLogo";
import { PageHeading } from "@/shared/components/PageHeading";
import { Button } from "@/shared/components/ui/Button";
import { APP_CATALOG } from "@/shared/lib/apps-catalog";
import { ADMIN_IMPORT_RECORDS } from "../constants";

type SortOrder = "newest" | "oldest";

export function AdminImportsView() {
  const [selectedApp, setSelectedApp] = useState<string>("all");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredImports = useMemo(() => {
    const items = ADMIN_IMPORT_RECORDS.filter((item) => {
      const matchesApp = selectedApp === "all" || item.appSlug === selectedApp;
      const matchesDate = !selectedDate || item.importedDate === selectedDate;
      return matchesApp && matchesDate;
    });

    return [...items].sort((a, b) => {
      const timeA = new Date(a.importedAt).getTime();
      const timeB = new Date(b.importedAt).getTime();
      return sortOrder === "newest" ? timeB - timeA : timeA - timeB;
    });
  }, [selectedApp, selectedDate, sortOrder]);

  function handleResetFilters() {
    setSelectedApp("all");
    setSelectedDate("");
    setSortOrder("newest");
  }

  return (
    <>
      <PageHeading
        title="Imports"
        description="Telusuri riwayat impor dataset ulasan berdasarkan aplikasi, tanggal impor, dan urutan waktu."
      />

      <section
        aria-label="Filter dan penyortiran imports"
        className="rounded-[12px] border border-border bg-surface p-5 shadow-[var(--shadow-card)]"
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="import-filter-app"
              className="text-[13px] font-medium text-text-primary"
            >
              Aplikasi
            </label>
            <select
              id="import-filter-app"
              value={selectedApp}
              onChange={(event) => setSelectedApp(event.target.value)}
              className="h-[42px] rounded-lg border border-border bg-surface px-3 text-[14px] text-text-primary outline-none transition-colors focus:border-brand"
            >
              <option value="all">Semua aplikasi</option>
              {APP_CATALOG.map((app) => (
                <option key={app.slug} value={app.slug}>
                  {app.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="import-filter-date"
              className="text-[13px] font-medium text-text-primary"
            >
              Tanggal impor
            </label>
            <input
              id="import-filter-date"
              type="date"
              value={selectedDate}
              onChange={(event) => setSelectedDate(event.target.value)}
              className="h-[42px] rounded-lg border border-border bg-surface px-3 text-[14px] text-text-primary outline-none transition-colors focus:border-brand"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="import-sort-order"
              className="text-[13px] font-medium text-text-primary"
            >
              Urutkan
            </label>
            <select
              id="import-sort-order"
              value={sortOrder}
              onChange={(event) =>
                setSortOrder(event.target.value as SortOrder)
              }
              className="h-[42px] rounded-lg border border-border bg-surface px-3 text-[14px] text-text-primary outline-none transition-colors focus:border-brand"
            >
              <option value="newest">Dari yang terbaru</option>
              <option value="oldest">Dari yang terlama</option>
            </select>
          </div>
        </div>

        {(selectedApp !== "all" ||
          selectedDate !== "" ||
          sortOrder !== "newest") && (
          <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-[13px] text-text-secondary">
            <span>Menampilkan {filteredImports.length} riwayat impor</span>
            <button
              type="button"
              onClick={handleResetFilters}
              className="cursor-pointer font-medium text-brand hover:underline"
            >
              Reset filter
            </button>
          </div>
        )}
      </section>

      <section aria-label="Daftar imports" className="flex flex-col gap-3">
        {filteredImports.length === 0 ? (
          <div className="rounded-[12px] border border-border bg-surface p-8 text-center shadow-[var(--shadow-card)]">
            <p className="text-[15px] font-semibold text-text-primary">
              Tidak ada data impor yang cocok
            </p>
            <p className="mt-1 text-[13px] text-text-secondary">
              Ubah pilihan aplikasi atau tanggal impor untuk melihat riwayat
              lainnya.
            </p>
          </div>
        ) : (
          filteredImports.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <article
                key={item.id}
                className="rounded-[12px] border border-border bg-surface p-5 shadow-[var(--shadow-card)]"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3.5">
                    <AppLogo
                      slug={item.appSlug}
                      name={item.appName}
                      size="md"
                    />
                    <div className="flex flex-col gap-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-[15px] font-semibold text-text-primary">
                          {item.appName}
                        </h2>
                        <span className="rounded-full bg-success-soft px-2.5 py-0.5 text-[11px] font-semibold text-success">
                          {item.status}
                        </span>
                        <span className="rounded-md border border-border bg-canvas px-2 py-0.5 text-[11px] font-medium text-text-secondary">
                          {item.version}
                        </span>
                      </div>
                      <p className="text-[13px] font-medium text-text-secondary">
                        {item.fileName}
                      </p>
                      <p className="text-[12px] text-text-secondary">
                        {item.importedTimeLabel} ·{" "}
                        {item.totalRows.toLocaleString("id-ID")} baris total
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center justify-end">
                    <Button
                      variant="outline"
                      onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    >
                      {isExpanded ? "Tutup detail" : "Detail"}
                    </Button>
                  </div>
                </div>

                {isExpanded ? (
                  <div className="mt-4 grid grid-cols-1 gap-3 border-t border-border pt-4 text-[13px] sm:grid-cols-4">
                    <div className="rounded-lg bg-canvas px-3.5 py-2.5">
                      <p className="text-[11px] text-text-secondary">
                        ID Impor
                      </p>
                      <p className="mt-0.5 font-semibold text-text-primary">
                        {item.id}
                      </p>
                    </div>
                    <div className="rounded-lg bg-canvas px-3.5 py-2.5">
                      <p className="text-[11px] text-text-secondary">
                        Baris Valid
                      </p>
                      <p className="mt-0.5 font-semibold text-success">
                        {item.validRows.toLocaleString("id-ID")} baris
                      </p>
                    </div>
                    <div className="rounded-lg bg-canvas px-3.5 py-2.5">
                      <p className="text-[11px] text-text-secondary">
                        Baris Dibuang
                      </p>
                      <p className="mt-0.5 font-semibold text-danger">
                        {item.discardedRows.toLocaleString("id-ID")} baris
                      </p>
                    </div>
                    <div className="rounded-lg bg-canvas px-3.5 py-2.5">
                      <p className="text-[11px] text-text-secondary">
                        Diimpor oleh
                      </p>
                      <p className="mt-0.5 font-semibold text-text-primary">
                        {item.actor}
                      </p>
                    </div>
                  </div>
                ) : null}
              </article>
            );
          })
        )}
      </section>
    </>
  );
}
