import Link from "next/link";
import { PageHeading } from "@/shared/components/PageHeading";
import { buttonClasses } from "@/shared/components/ui/Button";
import { MetricCard } from "@/shared/components/ui/MetricCard";
import { ADMIN_DATASET_ROWS } from "../constants";

export function AdminDatasetView() {
  return (
    <>
      <PageHeading
        title="Kelola dataset aplikasi"
        description="Pantau impor, preprocessing, pelabelan, dan versi data."
        action={
          <Link href="/admin/impor" className={buttonClasses("primary")}>
            Impor CSV
          </Link>
        }
      />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Dataset"
          value="6"
          detail="Satu dataset aktif per aplikasi"
          tone="brand"
        />
        <MetricCard
          label="Baris masuk"
          value="50.000"
          detail="Seluruh impor workspace"
          tone="brand"
        />
        <MetricCard
          label="Siap dianalisis"
          value="48.000"
          detail="2.000 baris dibuang"
          tone="success"
        />
        <MetricCard
          label="Impor baru"
          value="0"
          detail="Mulai dari tombol Impor CSV"
          tone="brand"
        />
      </section>

      <section className="overflow-hidden rounded-[12px] border border-border bg-surface shadow-[var(--shadow-card)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-brand-soft text-[14px] font-medium text-text-primary">
                <th className="px-4 py-3">Dataset</th>
                <th className="px-4 py-3">Aplikasi</th>
                <th className="px-4 py-3">Baris</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Versi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-[14px] text-text-primary">
              {ADMIN_DATASET_ROWS.map((row) => (
                <tr key={row.dataset} className="hover:bg-canvas/60">
                  <td className="px-4 py-3 font-medium">{row.dataset}</td>
                  <td className="px-4 py-3">{row.app}</td>
                  <td className="px-4 py-3">{row.rows}</td>
                  <td className="px-4 py-3">{row.status}</td>
                  <td className="px-4 py-3">{row.version}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="flex flex-wrap items-center gap-3">
        <Link href="/admin/preprocessing" className={buttonClasses("primary")}>
          Detail NusaPay
        </Link>
        <Link href="/admin/log" className={buttonClasses("outline")}>
          Riwayat aktivitas
        </Link>
      </section>

      <div className="rounded-[12px] border border-border bg-brand-soft px-5 py-4">
        <p className="text-[13px] font-normal leading-[1.45] text-text-primary">
          Impor baru dibuat sebagai versi draf. Dataset analisis aktif
          diperbarui setelah hasil ditinjau dan dipublikasikan.
        </p>
      </div>
    </>
  );
}
