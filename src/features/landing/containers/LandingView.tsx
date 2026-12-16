import Link from "next/link";
import { buttonClasses } from "@/shared/components/ui/Button";
import { getCatalogStats } from "@/shared/lib/apps-catalog";

export function LandingView() {
  const stats = getCatalogStats();
  const formattedAvgReviews = stats.averageReviews.toLocaleString("id-ID");
  const formattedTotalReviews = stats.totalReviews.toLocaleString("id-ID");

  return (
    <div className="flex flex-1 flex-col">
      {/* Section 1: Welcome & Primary CTA */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-14 md:px-8 md:py-20">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-brand-soft px-3.5 py-1 text-[12px] font-semibold text-brand">
            Riset Analisis Sentimen · FILKOM UB
          </div>

          <div className="flex max-w-3xl flex-col gap-4">
            <h1 className="text-[32px] font-bold leading-[1.2] tracking-tight text-text-primary md:text-[42px]">
              Pahami sentimen dan konteks ulasan pengguna secara objektif.
            </h1>
            <p className="text-[16px] font-normal leading-[1.6] text-text-secondary md:text-[18px]">
              Selamat datang di{" "}
              <span className="font-semibold text-text-primary">
                AppInsight
              </span>{" "}
              — platform pemetaan sentimen ulasan aplikasi yang memisahkan aspek
              fungsional, layanan organisasional, dan ulasan umum secara
              transparan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/apps"
              className={`${buttonClasses("primary")} px-6 py-3 text-[15px]`}
            >
              Lihat semua aplikasi
            </Link>
            <a
              href="#tentang-keris"
              className={`${buttonClasses("outline")} px-5 py-3 text-[15px]`}
            >
              Tentang riset & KERIS
            </a>
          </div>
        </div>
      </section>

      {/* Section 2: Statistik Ringan */}
      <section className="mx-auto w-full max-w-6xl px-5 py-12 md:px-8">
        <div className="mb-6 flex flex-col gap-1">
          <h2 className="text-[20px] font-bold text-text-primary">
            Ringkasan Data Tersedia
          </h2>
          <p className="text-[14px] text-text-secondary">
            Statistik agregat dari seluruh aplikasi yang telah dianalisis (
            {formattedTotalReviews} total review).
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="flex flex-col gap-2 rounded-[12px] border border-border border-t-[3px] border-t-brand bg-surface p-6 shadow-[var(--shadow-card)]">
            <span className="text-[13px] font-medium text-text-secondary">
              Jumlah Aplikasi
            </span>
            <span className="text-[36px] font-bold leading-tight text-brand">
              {stats.totalApps}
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
              {stats.totalCategories}
            </span>
            <span className="text-[12px] text-text-secondary">
              Keuangan, Pendidikan, Belanja
            </span>
          </div>

          <div className="flex flex-col gap-2 rounded-[12px] border border-border border-t-[3px] border-t-warning bg-surface p-6 shadow-[var(--shadow-card)]">
            <span className="text-[13px] font-medium text-text-secondary">
              Rata-rata Jumlah Review
            </span>
            <span className="text-[36px] font-bold leading-tight text-text-primary">
              {formattedAvgReviews}
            </span>
            <span className="text-[12px] text-text-secondary">
              Review per aplikasi
            </span>
          </div>
        </div>
      </section>

      {/* Section 3: Latar Belakang & Sekilas tentang KERIS */}
      <section
        id="tentang-keris"
        className="mx-auto w-full max-w-6xl px-5 pb-14 md:px-8"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <article className="flex flex-col gap-3 rounded-[12px] border border-border bg-surface p-6 shadow-[var(--shadow-card)]">
            <span className="w-fit rounded-lg bg-brand-soft px-2.5 py-1 text-[12px] font-semibold text-brand">
              Latar Belakang
            </span>
            <h2 className="text-[20px] font-bold text-text-primary">
              Mengapa Aplikasi Ini Dibuat?
            </h2>
            <p className="text-[14px] leading-[1.65] text-text-secondary">
              Ribuan ulasan pengguna di toko aplikasi sering kali mencampurkan
              pujian atau keluhan terhadap fitur teknis aplikasi dengan
              pengalaman layanan organisasional maupun komentar umum. Dasbor ini
              dirancang untuk mengklasifikasikan sentimen (Positif, Negatif,
              Netral) beserta konteksnya sehingga pengembang, peneliti, dan
              masyarakat dapat melihat kualitas layanan digital secara lebih
              jernih.
            </p>
          </article>

          <article className="flex flex-col gap-3 rounded-[12px] border border-border bg-surface p-6 shadow-[var(--shadow-card)]">
            <span className="w-fit rounded-lg bg-success-soft px-2.5 py-1 text-[12px] font-semibold text-success">
              Kelompok Riset
            </span>
            <h2 className="text-[20px] font-bold text-text-primary">
              Sekilas tentang KERIS
            </h2>
            <p className="text-[14px] leading-[1.65] text-text-secondary">
              <span className="font-semibold text-text-primary">KERIS</span>{" "}
              merupakan kelompok riset di Fakultas Ilmu Komputer (FILKOM)
              Universitas Brawijaya yang berfokus pada rekayasa perangkat lunak,
              sistem informasi, dan pemrosesan bahasa alami. Inisiatif ini
              mendukung evaluasi berbasis data atas umpan balik pengguna untuk
              mendorong peningkatan mutu perangkat lunak di Indonesia.
            </p>
          </article>
        </div>
      </section>

      <div className="flex-1" />

      {/* Section 4: Footer */}
      <footer className="border-t border-border bg-surface">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-4 px-5 py-6 text-[13px] text-text-secondary sm:flex-row sm:items-center md:px-8">
          <div className="flex flex-col gap-0.5">
            <span className="font-semibold text-text-primary">
              AppInsight · Dasbor Analisis Sentimen KERIS
            </span>
            <span>Fakultas Ilmu Komputer (FILKOM) · Universitas Brawijaya</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/apps" className="hover:text-brand">
              Daftar Aplikasi
            </Link>
            <Link href="/login" className="hover:text-brand">
              Login Admin Data
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
