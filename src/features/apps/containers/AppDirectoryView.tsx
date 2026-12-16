"use client";

import { useMemo, useState } from "react";
import { PageHeading } from "@/shared/components/PageHeading";
import { Button } from "@/shared/components/ui/Button";
import { FilterChip } from "@/shared/components/ui/FilterChip";
import { AppCard } from "../components/AppCard";
import { useAppsQuery, useCategoriesQuery } from "../hooks";
import type { AppCategory, AppDirectoryItem } from "../types";

export function AppDirectoryView() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<AppCategory>("Semua");

  const appsQuery = useAppsQuery();
  const categoriesQuery = useCategoriesQuery();

  const categories = useMemo(() => {
    const names = (categoriesQuery.data ?? [])
      .map((cat) => cat.name.trim())
      .filter(Boolean);
    return ["Semua", ...Array.from(new Set(names))];
  }, [categoriesQuery.data]);

  const directoryItems = useMemo<AppDirectoryItem[]>(() => {
    return (appsQuery.data ?? []).map((app) => ({
      id: app.id,
      slug: app.id,
      name: app.name,
      playStoreId: app.play_store_id,
      category: app.category || "Umum",
      platform: "Android",
      reviewCount: 0,
      reviewCountLabel: app.play_store_id,
      averageRating: 0,
      sentimentSummary: "Klik untuk melihat analisis sentimen & ulasan",
      statusLabel: "Aktif",
    }));
  }, [appsQuery.data]);

  const filteredApps = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return directoryItems.filter((app) => {
      const matchesCategory =
        selectedCategory === "Semua" || app.category === selectedCategory;
      const matchesQuery =
        !normalized ||
        app.name.toLowerCase().includes(normalized) ||
        app.category.toLowerCase().includes(normalized) ||
        app.playStoreId.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [directoryItems, query, selectedCategory]);

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-5 py-8 md:px-8">
      <PageHeading
        title="Daftar Aplikasi"
        description="Jelajahi hasil analisis sentimen dan ulasan pengguna dari berbagai aplikasi yang tersedia."
      />

      <section className="flex flex-col gap-4 rounded-[12px] border border-border bg-surface p-5 shadow-[var(--shadow-card)]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <label htmlFor="public-app-search" className="sr-only">
              Cari aplikasi berdasarkan nama atau kategori
            </label>
            <input
              id="public-app-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari nama aplikasi, kategori, atau Play Store ID..."
              className="w-full rounded-lg border border-border bg-canvas px-4 py-2.5 text-[14px] text-text-primary placeholder:text-text-secondary focus:border-brand focus:bg-surface focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="public-category-select" className="sr-only">
              Filter kategori
            </label>
            <select
              id="public-category-select"
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className="rounded-lg border border-border bg-canvas px-3 py-2.5 text-[13px] font-medium text-text-primary focus:border-brand focus:bg-surface focus:outline-none"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  Kategori: {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => (
              <FilterChip
                key={category}
                active={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </FilterChip>
            ))}
          </div>
          <span className="text-[12px] font-normal text-text-secondary">
            Menampilkan {filteredApps.length} dari {directoryItems.length}{" "}
            aplikasi
          </span>
        </div>
      </section>

      {appsQuery.isLoading ? (
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="h-36 animate-pulse rounded-[12px] border border-border bg-surface p-5"
            />
          ))}
        </section>
      ) : appsQuery.isError ? (
        <section className="flex flex-col items-start gap-3 rounded-[12px] border border-danger/30 bg-danger-soft p-6">
          <h2 className="text-[18px] font-bold text-text-primary">
            Gagal memuat daftar aplikasi
          </h2>
          <p className="text-[14px] text-text-secondary">
            {appsQuery.error instanceof Error
              ? appsQuery.error.message
              : "Terjadi kesalahan saat menghubungi server."}
          </p>
          <Button variant="outline" onClick={() => void appsQuery.refetch()}>
            Coba lagi
          </Button>
        </section>
      ) : filteredApps.length > 0 ? (
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredApps.map((app) => (
            <AppCard key={app.id} app={app} href={`/apps/${app.id}`} />
          ))}
        </section>
      ) : (
        <section className="flex flex-col items-start gap-3 rounded-[12px] border border-border bg-surface p-6 shadow-[var(--shadow-card)]">
          <h2 className="text-[18px] font-bold text-text-primary">
            Aplikasi tidak ditemukan
          </h2>
          <p className="text-[14px] text-text-secondary">
            {directoryItems.length === 0
              ? "Belum ada aplikasi yang terdaftar di sistem."
              : `Tidak ada aplikasi yang cocok dengan pencarian “${query}” pada kategori ${selectedCategory}.`}
          </p>
          {directoryItems.length > 0 ? (
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setSelectedCategory("Semua");
              }}
            >
              Reset filter
            </Button>
          ) : null}
        </section>
      )}
    </div>
  );
}
