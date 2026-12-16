"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AppLogo } from "@/shared/components/AppLogo";
import { TopicProgressList } from "@/shared/components/TopicProgressList";
import { Button } from "@/shared/components/ui/Button";
import { SentimentTrendChart } from "../components/SentimentTrendChart";
import { APP_ANALYTICS_PROFILES } from "../constants";
import type { SentimentMetricData } from "../types";

type SentimentBreakdownCardProps = {
  label: string;
  data: SentimentMetricData;
  tone: "success" | "danger" | "neutral";
};

const TONE_MAP = {
  success: {
    card: "border-t-[3px] border-t-success bg-surface",
    value: "text-success",
    bar: "bg-success",
  },
  danger: {
    card: "border-t-[3px] border-t-danger bg-surface",
    value: "text-danger",
    bar: "bg-danger",
  },
  neutral: {
    card: "border-t-[3px] border-t-brand bg-surface",
    value: "text-text-primary",
    bar: "bg-text-secondary",
  },
};

function SentimentBreakdownCard({
  label,
  data,
  tone,
}: SentimentBreakdownCardProps) {
  const style = TONE_MAP[tone];
  const rows = [
    { name: "Konteks Organisasional", pct: data.breakdown.organizationalPct },
    { name: "Konteks Fungsional", pct: data.breakdown.functionalPct },
    { name: "Umum (Generik)", pct: data.breakdown.generalPct },
  ];

  return (
    <div
      className={`flex flex-col gap-4 rounded-[12px] border border-border p-5 shadow-[var(--shadow-card)] ${style.card}`}
    >
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[14px] font-semibold text-text-primary">
          {label}
        </span>
        <span className="text-[12px] text-text-secondary">{data.count}</span>
      </div>

      <span className={`text-[34px] font-bold leading-none ${style.value}`}>
        {data.pct}
      </span>

      <div className="flex flex-col gap-2.5 border-t border-border pt-3">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-text-secondary">
          Komposisi Konteks (100% {label})
        </span>
        {rows.map((row) => (
          <div key={row.name} className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-[12px]">
              <span className="text-text-secondary">{row.name}</span>
              <span className="font-semibold text-text-primary">
                {row.pct}%
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-canvas">
              <div
                className={`h-full rounded-full ${style.bar}`}
                style={{ width: `${row.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const REVIEWS_PER_PAGE = 5;

type AppAnalyticsViewProps = {
  appSlug?: string;
};

export function AppAnalyticsView({
  appSlug = "nusapay",
}: AppAnalyticsViewProps) {
  const profile =
    APP_ANALYTICS_PROFILES[appSlug] ?? APP_ANALYTICS_PROFILES.nusapay;

  const [currentPage, setCurrentPage] = useState(1);

  const sortedReviews = useMemo(() => {
    return [...profile.reviews].sort((a, b) =>
      b.dateIso.localeCompare(a.dateIso),
    );
  }, [profile.reviews]);

  const totalPages = Math.max(
    1,
    Math.ceil(sortedReviews.length / REVIEWS_PER_PAGE),
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedReviews = sortedReviews.slice(
    (safePage - 1) * REVIEWS_PER_PAGE,
    safePage * REVIEWS_PER_PAGE,
  );

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-8 md:px-8">
      {/* Header with App Logo */}
      <div className="flex flex-col gap-4 rounded-[12px] border border-border bg-surface p-5 shadow-[var(--shadow-card)] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <AppLogo slug={profile.slug} name={profile.name} size="lg" />
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-[24px] font-bold leading-tight text-text-primary md:text-[28px]">
                {profile.name}
              </h1>
              <span className="rounded-lg border border-border bg-brand-soft px-2.5 py-0.5 text-[12px] font-semibold text-brand">
                {profile.latestVersion}
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg border border-border bg-warning-soft px-2.5 py-0.5 text-[12px] font-semibold text-warning">
                ★ {profile.averageRating.toFixed(1)}
              </span>
            </div>
            <p className="text-[13px] text-text-secondary">
              {profile.category} · {profile.platform} ·{" "}
              {profile.totalReviewsLabel}
            </p>
          </div>
        </div>

        <Link
          href="/apps"
          className="inline-flex w-fit items-center rounded-lg border border-border bg-surface px-4 py-2 text-[13px] font-medium text-text-primary transition-colors hover:bg-canvas"
        >
          ← Semua aplikasi
        </Link>
      </div>

      {/* 3 Sentiment Metric Cards (Positif, Negatif, Netral) with Context Breakdown */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <SentimentBreakdownCard
          label="Positif"
          data={profile.positive}
          tone="success"
        />
        <SentimentBreakdownCard
          label="Negatif"
          data={profile.negative}
          tone="danger"
        />
        <SentimentBreakdownCard
          label="Netral"
          data={profile.neutral}
          tone="neutral"
        />
      </section>

      {/* Sentiment Trend Chart with Timeframe Selector & Version Update Markers */}
      <section>
        <SentimentTrendChart trends={profile.trends} />
      </section>

      {/* Paling diapresiasi & Keluhan utama */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <TopicProgressList
          title="Paling diapresiasi"
          subtitle="Topik positif"
          items={profile.appreciationTopics}
        />
        <TopicProgressList
          title="Keluhan utama"
          subtitle="Topik negatif"
          items={profile.complaintTopics}
        />
      </section>

      {/* Bottom Section: Paginated Reviews (Newest to Oldest, Read-Only) */}
      <section className="flex flex-col gap-4 rounded-[12px] border border-border bg-surface p-5 shadow-[var(--shadow-card)]">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-3">
          <div>
            <h2 className="text-[18px] font-bold text-text-primary">
              Daftar Review {profile.name}
            </h2>
            <p className="text-[12px] text-text-secondary">
              Diurutkan dari terbaru ke terlama · Read-only (
              {sortedReviews.length} review sampel)
            </p>
          </div>
          <span className="text-[12px] font-medium text-text-secondary">
            Halaman {safePage} dari {totalPages}
          </span>
        </div>

        <div className="flex flex-col divide-y divide-border">
          {paginatedReviews.map((review) => {
            const sentimentBadgeClass =
              review.sentiment === "Positif"
                ? "bg-success-soft text-success"
                : review.sentiment === "Negatif"
                  ? "bg-danger-soft text-danger"
                  : "bg-canvas text-text-secondary";

            return (
              <article
                key={review.id}
                className="flex flex-col gap-2 py-4 first:pt-1 last:pb-1"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[14px] font-semibold text-text-primary">
                      {review.author}
                    </span>
                    <span className="text-[12px] text-text-secondary">
                      · {review.dateLabel} · {review.version}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-warning-soft px-2 py-0.5 text-[11px] font-semibold text-warning">
                      ★ {review.rating}/5
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${sentimentBadgeClass}`}
                    >
                      {review.sentiment}
                    </span>
                    <span className="rounded-md border border-border bg-canvas px-2 py-0.5 text-[11px] font-medium text-text-secondary">
                      {review.context}
                    </span>
                  </div>
                </div>

                <p className="text-[14px] leading-[1.55] text-text-primary">
                  {review.text}
                </p>
              </article>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
          <Button
            variant="outline"
            disabled={safePage <= 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          >
            Sebelumnya
          </Button>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalPages }, (_, index) => {
              const page = index + 1;
              const active = page === safePage;
              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={
                    active
                      ? "h-8 w-8 cursor-pointer rounded-lg bg-brand text-[13px] font-semibold text-white"
                      : "h-8 w-8 cursor-pointer rounded-lg border border-border bg-surface text-[13px] font-medium text-text-secondary hover:bg-canvas"
                  }
                >
                  {page}
                </button>
              );
            })}
          </div>

          <Button
            variant="outline"
            disabled={safePage >= totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          >
            Berikutnya
          </Button>
        </div>
      </section>
    </div>
  );
}
