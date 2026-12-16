"use client";

import { useMemo, useState } from "react";
import { PageHeading } from "@/shared/components/PageHeading";
import { Button } from "@/shared/components/ui/Button";
import { FilterChip } from "@/shared/components/ui/FilterChip";
import { AppCard } from "../components/AppCard";
import { APP_CATEGORIES, APP_DIRECTORY_ITEMS } from "../constants";
import type { AppCategory } from "../types";

export function AppDirectoryView() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<AppCategory>("Semua");

  const filteredApps = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return APP_DIRECTORY_ITEMS.filter((app) => {
      const matchesCategory =
        selectedCategory === "Semua" || app.category === selectedCategory;
      const matchesQuery =
        !normalized ||
        app.name.toLowerCase().includes(normalized) ||
        app.category.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [query, selectedCategory]);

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
              placeholder="Cari nama aplikasi atau kategori (mis. NusaPay, Keuangan)..."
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
              onChange={(event) =>
                setSelectedCategory(event.target.value as AppCategory)
              }
              className="rounded-lg border border-border bg-canvas px-3 py-2.5 text-[13px] font-medium text-text-primary focus:border-brand focus:bg-surface focus:outline-none"
            >
              {APP_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  Kategori: {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {APP_CATEGORIES.map((category) => (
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
            Menampilkan {filteredApps.length} dari {APP_DIRECTORY_ITEMS.length}{" "}
            aplikasi
          </span>
        </div>
      </section>

      {filteredApps.length > 0 ? (
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredApps.map((app) => (
            <AppCard key={app.slug} app={app} href={`/apps/${app.slug}`} />
          ))}
        </section>
      ) : (
        <section className="flex flex-col items-start gap-3 rounded-[12px] border border-border bg-surface p-6 shadow-[var(--shadow-card)]">
          <h2 className="text-[18px] font-bold text-text-primary">
            Aplikasi tidak ditemukan
          </h2>
          <p className="text-[14px] text-text-secondary">
            Tidak ada aplikasi yang cocok dengan pencarian “{query}” pada
            kategori {selectedCategory}.
          </p>
          <Button
            variant="outline"
            onClick={() => {
              setQuery("");
              setSelectedCategory("Semua");
            }}
          >
            Reset filter
          </Button>
        </section>
      )}
    </div>
  );
}
