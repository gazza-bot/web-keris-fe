"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { PageHeading } from "@/shared/components/PageHeading";
import { UniversalSearchBar } from "@/shared/components/UniversalSearchBar";
import { buttonClasses, Button } from "@/shared/components/ui/Button";
import { FilterChip } from "@/shared/components/ui/FilterChip";
import {
  ISSUE_FILTERS,
  NEGATIVE_REVIEWS,
  POSITIVE_REVIEWS,
  SENTIMENT_FILTERS,
} from "../constants";
import type {
  IssueClassification,
  ReviewItem,
  ReviewSentiment,
} from "../types";

type ReviewsMode = "explorer" | "positive" | "filter";

export function ReviewsExplorerView() {
  const router = useRouter();
  const [mode, setMode] = useState<ReviewsMode>("explorer");
  const [selectedReview, setSelectedReview] = useState<ReviewItem | null>(null);
  const [query, setQuery] = useState("");
  const [sentimentFilter, setSentimentFilter] =
    useState<ReviewSentiment>("Negatif");
  const [issueFilter, setIssueFilter] = useState<IssueClassification>("Semua");

  const filteredReviews = useMemo(() => {
    const source = mode === "positive" ? POSITIVE_REVIEWS : NEGATIVE_REVIEWS;
    const normalized = query.trim().toLowerCase();

    return source.filter((item) => {
      const matchesQuery =
        !normalized ||
        item.summary.toLowerCase().includes(normalized) ||
        item.topic.toLowerCase().includes(normalized);
      const matchesSentiment =
        mode === "positive" ||
        sentimentFilter === "Semua" ||
        item.sentiment === sentimentFilter;
      const matchesIssue =
        mode === "positive" ||
        issueFilter === "Semua" ||
        item.classification === issueFilter;
      return matchesQuery && matchesSentiment && matchesIssue;
    });
  }, [issueFilter, mode, query, sentimentFilter]);

  if (selectedReview) {
    return (
      <>
        <PageHeading
          title={`Detail review ${selectedReview.id}`}
          description={`${selectedReview.app} · Rating ${selectedReview.rating} · ${selectedReview.date}`}
          action={
            <Button variant="outline" onClick={() => setSelectedReview(null)}>
              Tutup detail
            </Button>
          }
        />

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_408px]">
          <article className="flex flex-col gap-4 rounded-[12px] border border-border bg-surface p-5 shadow-[var(--shadow-card)]">
            <h2 className="text-[20px] font-bold leading-[1.45] text-text-primary">
              Review yang dipilih
            </h2>
            <p className="text-[24px] font-medium leading-[1.45] text-text-primary md:text-[28px]">
              {selectedReview.fullText}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <FilterChip active>{selectedReview.sentiment}</FilterChip>
              <FilterChip>{selectedReview.topic}</FilterChip>
            </div>
            <p className="whitespace-pre-line text-[13px] font-normal leading-[1.45] text-text-secondary">
              {
                "Teks asli disimpan untuk penelusuran bukti.\nLabel AI belum otomatis menjadi fakta penyebab masalah."
              }
            </p>
            <div className="pt-1">
              <Link href="/rekomendasi" className={buttonClasses("primary")}>
                Buka rekomendasi
              </Link>
            </div>
          </article>

          <aside className="flex flex-col gap-3 rounded-[12px] border border-border bg-surface p-5 shadow-[var(--shadow-card)]">
            <h2 className="text-[20px] font-bold leading-[1.45] text-text-primary">
              Mengapa mendapat label ini?
            </h2>

            {selectedReview.functionalQuote ? (
              <div className="flex flex-col gap-1.5">
                <div>
                  <FilterChip active>Functional</FilterChip>
                </div>
                <p className="text-[12px] font-normal leading-[1.45] text-text-secondary">
                  {selectedReview.functionalQuote}
                </p>
              </div>
            ) : null}

            {selectedReview.serviceQuote ? (
              <div className="flex flex-col gap-1.5">
                <div>
                  <FilterChip active>Organizational Service</FilterChip>
                </div>
                <p className="text-[12px] font-normal leading-[1.45] text-text-secondary">
                  {selectedReview.serviceQuote}
                </p>
              </div>
            ) : null}

            <h3 className="pt-1 text-[16px] font-medium leading-[1.45] text-text-primary">
              Status peninjauan
            </h3>
            <p className="whitespace-pre-line text-[12px] font-normal leading-[1.45] text-text-secondary">
              {selectedReview.reviewStatusNote}
            </p>
          </aside>
        </section>
      </>
    );
  }

  if (mode === "filter") {
    return (
      <>
        <PageHeading
          title="Sesuaikan review yang ditampilkan"
          description="Pilih aplikasi, periode, sentimen, isu, dan topik."
          action={
            <Button variant="outline" onClick={() => setMode("explorer")}>
              Batalkan
            </Button>
          }
        />

        <section className="flex flex-col gap-4 rounded-[12px] border border-border bg-surface p-5 shadow-[var(--shadow-card)]">
          <div className="flex flex-col gap-2">
            <span className="text-[13px] font-normal text-text-primary">
              Aplikasi
            </span>
            <div>
              <FilterChip active>NusaPay</FilterChip>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[13px] font-normal text-text-primary">
              Periode
            </span>
            <div>
              <FilterChip active>1–30 November 2026</FilterChip>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[13px] font-normal text-text-primary">
              Sentimen
            </span>
            <div className="flex flex-wrap gap-2">
              {SENTIMENT_FILTERS.map((sentiment) => (
                <FilterChip
                  key={sentiment}
                  active={sentimentFilter === sentiment}
                  onClick={() => setSentimentFilter(sentiment)}
                >
                  {sentiment}
                </FilterChip>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[13px] font-normal text-text-primary">
              Klasifikasi isu
            </span>
            <div className="flex flex-wrap gap-2">
              {ISSUE_FILTERS.map((issue) => (
                <FilterChip
                  key={issue}
                  active={issueFilter === issue}
                  onClick={() => setIssueFilter(issue)}
                >
                  {issue}
                </FilterChip>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[13px] font-normal text-text-primary">
              Topik
            </span>
            <div>
              <FilterChip active>Transfer gagal</FilterChip>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button variant="outline" onClick={() => setMode("explorer")}>
              Terapkan filter
            </Button>
            <Button variant="primary" onClick={() => setMode("positive")}>
              Lihat contoh positif
            </Button>
          </div>
        </section>

        <div className="rounded-[12px] border border-border bg-brand-soft px-5 py-4">
          <p className="text-[13px] font-normal leading-[1.45] text-text-primary">
            Gunakan filter untuk mempersempit hasil berdasarkan aplikasi,
            sentimen, atau topik.
          </p>
        </div>
      </>
    );
  }

  if (mode === "positive") {
    return (
      <>
        <PageHeading
          title="Review tentang kemudahan transaksi"
          description="NusaPay · Positif · 2.100 review"
          action={
            <Button variant="outline" onClick={() => setMode("explorer")}>
              Kembali ke apresiasi
            </Button>
          }
        />

        <section className="flex flex-wrap items-center gap-2">
          <FilterChip active>Positif</FilterChip>
          <FilterChip active>Kemudahan transaksi</FilterChip>
          <FilterChip onClick={() => setMode("explorer")}>Reset</FilterChip>
        </section>

        <section className="overflow-hidden rounded-[12px] border border-border bg-surface shadow-[var(--shadow-card)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border bg-brand-soft text-[14px] font-medium text-text-primary">
                  <th className="px-4 py-3">Review</th>
                  <th className="px-4 py-3">Rating</th>
                  <th className="px-4 py-3">Topik</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-[14px] text-text-primary">
                {filteredReviews.map((review) => (
                  <tr
                    key={review.id}
                    onClick={() => setSelectedReview(review)}
                    className="cursor-pointer hover:bg-canvas/60"
                  >
                    <td className="px-4 py-3">{review.summary}</td>
                    <td className="px-4 py-3">{review.rating}</td>
                    <td className="px-4 py-3">{review.topic}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="rounded-[12px] border border-border bg-brand-soft px-5 py-4">
          <p className="text-[13px] font-normal leading-[1.45] text-text-primary">
            Kembali ke analisis apresiasi untuk melihat topik lain.
          </p>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeading
        title="Bukti di balik insight"
        description="NusaPay · Transfer gagal · 1.000 review ditemukan"
        action={
          <Link
            href="/analisis?app=nusapay"
            className={buttonClasses("outline")}
          >
            Kembali ke analisis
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
        placeholder="Cari kata dalam review atau gunakan AI mode"
        secondaryChipLabel={query ? "Reset" : undefined}
        onSecondaryChipClick={() => setQuery("")}
      />

      <section className="flex flex-wrap items-center gap-2">
        <FilterChip active>NusaPay</FilterChip>
        <FilterChip active={sentimentFilter === "Negatif"}>
          {sentimentFilter}
        </FilterChip>
        <FilterChip active>Transfer gagal</FilterChip>
        <FilterChip>Nov 2026</FilterChip>
        <FilterChip onClick={() => setMode("filter")}>Ubah filter</FilterChip>
      </section>

      <section className="overflow-hidden rounded-[12px] border border-border bg-surface shadow-[var(--shadow-card)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-brand-soft text-[14px] font-medium text-text-primary">
                <th className="px-4 py-3">Review</th>
                <th className="px-4 py-3">Sentimen</th>
                <th className="px-4 py-3">Klasifikasi</th>
                <th className="px-4 py-3">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-[14px] text-text-primary">
              {filteredReviews.map((review) => (
                <tr key={review.id} className="hover:bg-canvas/60">
                  <td className="px-4 py-3">{review.summary}</td>
                  <td className="px-4 py-3">{review.sentiment}</td>
                  <td className="px-4 py-3">{review.classification}</td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => setSelectedReview(review)}
                      className="cursor-pointer font-medium text-brand hover:underline"
                    >
                      Buka detail
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="flex flex-wrap items-center gap-3">
        <Button
          variant="primary"
          onClick={() => setSelectedReview(NEGATIVE_REVIEWS[0])}
        >
          Buka RV-01284
        </Button>
        <Button variant="outline" onClick={() => setMode("positive")}>
          Review positif
        </Button>
        <span className="text-[12px] font-normal leading-[1.45] text-text-secondary">
          Menampilkan 1–{filteredReviews.length} dari 1.000 review
        </span>
      </section>
    </>
  );
}
