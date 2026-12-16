"use client";

import Link from "next/link";
import { useState } from "react";
import { PageHeading } from "@/shared/components/PageHeading";
import { buttonClasses, Button } from "@/shared/components/ui/Button";
import { FilterChip } from "@/shared/components/ui/FilterChip";
import { MetricCard } from "@/shared/components/ui/MetricCard";
import { CSV_PREVIEW_ROWS } from "../constants";

type UploadSubView = "upload" | "valid" | "error" | "template";

export function AdminUploadView() {
  const [subView, setSubView] = useState<UploadSubView>("upload");

  if (subView === "valid") {
    return (
      <>
        <PageHeading
          title="CSV siap diproses"
          description="nusapay_november_2026.csv · 10.500 baris · 1,8 MB"
          action={
            <Link
              href="/admin/preprocessing"
              className={buttonClasses("primary")}
            >
              Konfigurasi preprocessing
            </Link>
          }
        />

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            label="Baris diperiksa"
            value="10.500"
            detail="Seluruh baris CSV"
            tone="brand"
          />
          <MetricCard
            label="Struktur valid"
            value="10.500"
            detail="Kolom dan tipe data sesuai"
            tone="success"
          />
          <MetricCard
            label="Error pemblokir"
            value="0"
            detail="Impor dapat dilanjutkan"
            tone="success"
          />
          <MetricCard
            label="Potensi dibuang"
            value="500"
            detail="Tinjau pada preprocessing"
            tone="danger"
          />
        </section>

        <div className="rounded-[12px] border-l-4 border-success bg-success-soft px-5 py-4">
          <p className="text-[13px] font-normal leading-[1.45] text-text-primary">
            Validasi struktur berhasil. Pemeriksaan duplikat dan kelayakan teks
            dilakukan pada preprocessing.
          </p>
        </div>

        <section className="overflow-hidden rounded-[12px] border border-border bg-surface shadow-[var(--shadow-card)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border bg-brand-soft text-[14px] font-medium text-text-primary">
                  <th className="px-4 py-3">review_id</th>
                  <th className="px-4 py-3">review_text</th>
                  <th className="px-4 py-3">rating</th>
                  <th className="px-4 py-3">review_date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-[14px] text-text-primary">
                {CSV_PREVIEW_ROWS.map((row) => (
                  <tr key={row.reviewId} className="hover:bg-canvas/60">
                    <td className="px-4 py-3 font-medium">{row.reviewId}</td>
                    <td className="px-4 py-3">{row.reviewText}</td>
                    <td className="px-4 py-3">{row.rating}</td>
                    <td className="px-4 py-3">{row.reviewDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="flex flex-wrap items-center gap-3">
          <Link
            href="/admin/preprocessing"
            className={buttonClasses("primary")}
          >
            Lanjut preprocessing
          </Link>
          <Button variant="outline" onClick={() => setSubView("upload")}>
            Ganti file
          </Button>
        </section>
      </>
    );
  }

  if (subView === "error") {
    return (
      <>
        <PageHeading
          title="CSV perlu diperbaiki"
          description="nusapay_invalid_sample.csv · 3 error pemblokir ditemukan"
          action={
            <Button variant="outline" onClick={() => setSubView("upload")}>
              Unggah ulang CSV
            </Button>
          }
        />

        <div className="rounded-[12px] border-l-4 border-danger bg-danger-soft px-5 py-4">
          <p className="text-[13px] font-normal leading-[1.45] text-text-primary">
            Kolom wajib `review_text` atau format tanggal `YYYY-MM-DD` tidak
            sesuai pada beberapa baris. Perbaiki file sebelum melanjutkan.
          </p>
        </div>

        <section className="overflow-hidden rounded-[12px] border border-border bg-surface shadow-[var(--shadow-card)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border bg-brand-soft text-[14px] font-medium text-text-primary">
                  <th className="px-4 py-3">Baris</th>
                  <th className="px-4 py-3">Kolom</th>
                  <th className="px-4 py-3">Masalah</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-[14px] text-text-primary">
                <tr>
                  <td className="px-4 py-3">Baris 14</td>
                  <td className="px-4 py-3">review_date</td>
                  <td className="px-4 py-3">Format tanggal harus YYYY-MM-DD</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Baris 42</td>
                  <td className="px-4 py-3">rating</td>
                  <td className="px-4 py-3">
                    Nilai rating di luar rentang 1–5
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Baris 88</td>
                  <td className="px-4 py-3">review_id</td>
                  <td className="px-4 py-3">ID tidak boleh kosong</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary" onClick={() => setSubView("template")}>
            Lihat template CSV
          </Button>
          <Button variant="outline" onClick={() => setSubView("upload")}>
            Kembali ke unggah
          </Button>
        </div>
      </>
    );
  }

  if (subView === "template") {
    return (
      <>
        <PageHeading
          title="Template struktur CSV"
          description="Gunakan header kolom standar UTF-8 agar validasi berjalan otomatis."
          action={
            <Button variant="outline" onClick={() => setSubView("upload")}>
              Kembali ke impor
            </Button>
          }
        />

        <section className="flex flex-col gap-3 rounded-[12px] border border-border bg-surface p-5 shadow-[var(--shadow-card)]">
          <h2 className="text-[20px] font-bold leading-[1.45] text-text-primary">
            Kolom wajib
          </h2>
          <pre className="overflow-x-auto rounded-lg border border-border bg-canvas p-4 text-[13px] text-text-primary">
            {`review_id,review_text,rating,review_date\nNP-0001,"Transaksi cepat, tetapi CS lambat merespons.",3,2026-11-01`}
          </pre>
          <div className="pt-1">
            <Button variant="primary" onClick={() => setSubView("valid")}>
              Simulasikan unggah valid
            </Button>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHeading
        title="Impor data review"
        description="Mulai dari CSV. Teks asli dan sumber data tetap disimpan."
        action={
          <Link href="/admin/dataset" className={buttonClasses("outline")}>
            Kembali ke dataset
          </Link>
        }
      />

      <section className="flex flex-wrap items-center gap-2">
        <FilterChip active>1. Unggah</FilterChip>
        <FilterChip>2. Validasi</FilterChip>
        <FilterChip>3. Preprocessing</FilterChip>
        <FilterChip>4. Pelabelan</FilterChip>
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_368px]">
        <article className="flex flex-col gap-3 rounded-[12px] border border-border bg-brand-soft p-6 shadow-[var(--shadow-card)]">
          <h2 className="text-[24px] font-bold leading-[1.45] text-text-primary">
            Unggah CSV review aplikasi
          </h2>
          <p className="text-[12px] font-normal leading-[1.45] text-text-secondary">
            Pilih satu file CSV UTF-8. Maksimal 20 MB.
          </p>

          <div className="flex flex-col items-start gap-3 rounded-[12px] border border-brand bg-brand-soft p-5">
            <h3 className="text-[20px] font-bold leading-[1.45] text-brand">
              Tarik file ke sini atau pilih file
            </h3>
            <p className="text-[12px] font-normal leading-[1.45] text-text-primary">
              Simulasi: nusapay_november_2026.csv · 10.500 baris
            </p>
            <Button variant="primary" onClick={() => setSubView("valid")}>
              Pilih file contoh
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button variant="outline" onClick={() => setSubView("error")}>
              Coba file bermasalah
            </Button>
            <Button variant="outline" onClick={() => setSubView("template")}>
              Lihat template
            </Button>
          </div>
        </article>

        <aside className="flex flex-col gap-3 rounded-[12px] border border-border bg-surface p-5 shadow-[var(--shadow-card)]">
          <h2 className="text-[20px] font-bold leading-[1.45] text-text-primary">
            Detail impor
          </h2>
          <div className="flex flex-col gap-1.5">
            <span className="text-[12px] text-text-secondary">Aplikasi</span>
            <div>
              <FilterChip active>NusaPay</FilterChip>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-[12px] text-text-secondary">
              Periode review
            </span>
            <div>
              <FilterChip>1–30 November 2026</FilterChip>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-[12px] text-text-secondary">Bahasa</span>
            <div>
              <FilterChip>Bahasa Indonesia</FilterChip>
            </div>
          </div>
          <p className="text-[12px] font-normal leading-[1.45] text-text-secondary">
            CSV mentah: lanjutkan preprocessing. CSV yang sudah diproses: tinjau
            dan lewati tahap yang sesuai.
          </p>
        </aside>
      </section>

      <div className="rounded-[12px] border border-border bg-brand-soft px-5 py-4">
        <p className="text-[13px] font-normal leading-[1.45] text-text-primary">
          Scope revisi: dashboard kini mencakup preprocessing setelah impor.
          Scraping tetap dikerjakan di luar dashboard.
        </p>
      </div>
    </>
  );
}
