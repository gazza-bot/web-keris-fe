"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { PageHeading } from "@/shared/components/PageHeading";
import { UniversalSearchBar } from "@/shared/components/UniversalSearchBar";
import { buttonClasses, Button } from "@/shared/components/ui/Button";
import { FilterChip } from "@/shared/components/ui/FilterChip";
import { MetricCard } from "@/shared/components/ui/MetricCard";
import { AppCard } from "../components/AppCard";
import { APP_CATEGORIES, APP_DIRECTORY_ITEMS } from "../constants";
import type { AppCategory } from "../types";

export function AppDirectoryView() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<AppCategory>("Semua");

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
    <>
      <PageHeading
        title="Pahami suara pengguna"
        description="Seluruh aplikasi dalam workspace. Pilih aplikasi atau sampaikan kebutuhanmu."
        action={
          <Link href="/evaluasi" className={buttonClasses("outline")}>
            Evaluasi seluruh data
          </Link>
        }
      />

      <UniversalSearchBar
        value={query}
        onChange={setQuery}
        onSubmit={() => {
          const target = query.trim()
            ? `/ai-mode?q=${encodeURIComponent(query.trim())}`
            : "/ai-mode";
          router.push(target);
        }}
        placeholder="Cari aplikasi, kategori, atau tanya AI mode (mis. Tampilkan aplikasi keuangan)"
        secondaryChipLabel={query ? "Reset" : undefined}
        onSecondaryChipClick={() => setQuery("")}
      />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Aplikasi"
          value="6"
          detail="3 kategori · semua ditampilkan"
          tone="brand"
        />
        <MetricCard
          label="Review dianalisis"
          value="48.000"
          detail="Dari 50.000 baris impor"
          tone="brand"
        />
        <MetricCard
          label="Data dibuang"
          value="2.000"
          detail="4% · alasan dapat ditelusuri"
          tone="danger"
        />
        <MetricCard
          label="Label perlu ditinjau"
          value="620"
          detail="Prioritaskan keyakinan rendah"
          tone="warning"
        />
      </section>

      <section className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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
        <span className="text-[13px] font-normal leading-[1.45] text-text-secondary">
          {filteredApps.length} aplikasi · Data November 2026
        </span>
      </section>

      {filteredApps.length > 0 ? (
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredApps.map((app) => (
            <AppCard key={app.slug} app={app} />
          ))}
        </section>
      ) : (
        <section className="flex flex-col items-start gap-3 rounded-[12px] border border-border bg-surface p-6 shadow-[var(--shadow-card)]">
          <h2 className="text-[20px] font-bold leading-[1.45] text-text-primary">
            Pencarian tidak ditemukan
          </h2>
          <p className="text-[14px] font-normal leading-[1.45] text-text-secondary">
            Tidak ada aplikasi yang cocok dengan kata kunci “{query}”. Ubah kata kunci atau reset filter.
          </p>
          <Button
            variant="outline"
            onClick={() => {
              setQuery("");
              setSelectedCategory("Semua");
            }}
          >
            Reset pencarian
          </Button>
        </section>
      )}
    </>
  );
}
