"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { PageHeading } from "@/shared/components/PageHeading";
import { TopicProgressList } from "@/shared/components/TopicProgressList";
import { UniversalSearchBar } from "@/shared/components/UniversalSearchBar";
import { buttonClasses } from "@/shared/components/ui/Button";
import { FilterChip } from "@/shared/components/ui/FilterChip";
import { MetricCard } from "@/shared/components/ui/MetricCard";
import { SentimentTrendChart } from "../components/SentimentTrendChart";
import { ANALYTICS_TABS, APP_ANALYTICS_PROFILES } from "../constants";
import type { AnalyticsTab } from "../types";

type AppAnalyticsViewProps = {
  appSlug?: string;
};

export function AppAnalyticsView({ appSlug = "nusapay" }: AppAnalyticsViewProps) {
  const router = useRouter();
  const profile =
    APP_ANALYTICS_PROFILES[appSlug] ?? APP_ANALYTICS_PROFILES.nusapay;
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<AnalyticsTab>("Ringkasan");

  return (
    <>
      <PageHeading
        title={profile.name}
        description={profile.subtitle}
        action={
          <Link href="/rekomendasi" className={buttonClasses("outline")}>
            Ekspor ringkasan
          </Link>
        }
      />

      <UniversalSearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        onSubmit={() => {
          const target = searchQuery.trim()
            ? `/ai-mode?q=${encodeURIComponent(searchQuery.trim())}`
            : "/ai-mode";
          router.push(target);
        }}
        placeholder={`Cari insight ${profile.name} atau buka AI mode`}
      />

      <nav aria-label="Analytics tabs" className="flex flex-wrap items-center gap-2">
        {ANALYTICS_TABS.map((tab) => (
          <FilterChip
            key={tab}
            active={activeTab === tab}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </FilterChip>
        ))}
        <Link
          href="/reviews"
          className="inline-flex items-center rounded-lg border border-border bg-surface px-3 py-2 text-[12px] font-semibold leading-[1.45] text-text-secondary transition-colors hover:bg-canvas hover:text-text-primary"
        >
          Review
        </Link>
        <Link
          href="/rekomendasi"
          className="inline-flex items-center rounded-lg border border-border bg-surface px-3 py-2 text-[12px] font-semibold leading-[1.45] text-text-secondary transition-colors hover:bg-canvas hover:text-text-primary"
        >
          Rekomendasi
        </Link>
      </nav>

      <div className="rounded-[12px] border border-border bg-brand-soft px-5 py-4">
        <p className="text-[13px] font-normal leading-[1.45] text-text-primary">
          {profile.notice}
        </p>
      </div>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Positif"
          value={profile.positivePct}
          detail={profile.positiveCount}
          tone="success"
        />
        <MetricCard
          label="Negatif"
          value={profile.negativePct}
          detail={profile.negativeCount}
          tone="danger"
        />
        <MetricCard
          label="Netral"
          value={profile.neutralPct}
          detail={profile.neutralCount}
          tone="neutral"
        />
        <MetricCard
          label="Campuran"
          value={profile.mixedPct}
          detail={profile.mixedCount}
          tone="purple"
        />
      </section>

      {activeTab === "Ringkasan" || activeTab === "Klasifikasi" ? (
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_392px]">
          <SentimentTrendChart />

          <aside className="flex flex-col justify-between gap-3 rounded-[12px] border border-border bg-surface p-5 shadow-[var(--shadow-card)]">
            <div className="flex flex-col gap-3">
              <h3 className="text-[18px] font-medium leading-[1.45] text-text-primary">
                Masalah yang dibahas
              </h3>
              <p className="text-[12px] font-normal leading-[1.45] text-text-secondary">
                Basis: {profile.negativeCount} negatif
              </p>

              <div className="flex flex-col gap-0.5">
                <span className="text-[36px] font-bold leading-[1.45] text-brand">
                  {profile.functionalCount}
                </span>
                <span className="text-[12px] font-normal leading-[1.45] text-text-secondary">
                  {profile.functionalPct}
                </span>
              </div>

              <div className="flex flex-col gap-0.5">
                <span className="text-[28px] font-bold leading-[1.45] text-warning">
                  {profile.serviceCount}
                </span>
                <span className="text-[12px] font-normal leading-[1.45] text-text-secondary">
                  {profile.servicePct}
                </span>
              </div>

              <p className="whitespace-pre-line text-[12px] font-normal leading-[1.45] text-text-secondary">
                {"300 review memiliki dua label;\n200 review belum cukup jelas."}
              </p>
            </div>

            <div className="pt-2">
              <Link href="/reviews" className={buttonClasses("primary")}>
                Lihat klasifikasi
              </Link>
            </div>
          </aside>
        </section>
      ) : null}

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {(activeTab === "Ringkasan" || activeTab === "Apresiasi") && (
          <TopicProgressList
            title="Paling diapresiasi"
            subtitle="Topik positif"
            items={profile.appreciationTopics}
          />
        )}
        {(activeTab === "Ringkasan" || activeTab === "Keluhan") && (
          <TopicProgressList
            title="Keluhan utama"
            subtitle="Topik negatif"
            items={profile.complaintTopics}
          />
        )}
      </section>
    </>
  );
}
