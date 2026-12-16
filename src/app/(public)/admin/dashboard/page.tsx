import { AdminShell } from "@/shared/components/AdminShell";
import { PageHeading } from "@/shared/components/PageHeading";

export default function AdminDashboardPage() {
  return (
    <AdminShell breadcrumb="Admin  /  Dashboard" activeNav="admin-dashboard">
      <PageHeading
        title="Dashboard"
        description="Ringkasan umum admin data akan diisi setelah seluruh fitur spesifik selesai."
      />

      <section className="flex min-h-[260px] flex-col items-center justify-center rounded-[12px] border border-dashed border-border bg-surface p-8 text-center">
        <p className="text-[15px] font-semibold text-text-primary">
          Ringkasan dashboard belum ditambahkan
        </p>
        <p className="mt-1.5 max-w-md text-[13px] leading-[1.5] text-text-secondary">
          Halaman ini sengaja dikosongkan sementara untuk menampung informasi
          general setelah modul Aplikasi, Imports, dan Log aktivitas selesai.
        </p>
      </section>
    </AdminShell>
  );
}
