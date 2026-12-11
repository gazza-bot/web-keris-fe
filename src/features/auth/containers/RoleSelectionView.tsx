import { RoleCard } from "../components/RoleCard";
import { ROLE_OPTIONS } from "../constants";

export function RoleSelectionView() {
  return (
    <>
      <section className="flex items-center justify-between rounded-[12px] border border-border bg-surface px-5 py-4">
        <div className="flex max-w-[850px] flex-col gap-3">
          <h1 className="text-[28px] font-bold leading-[1.45] text-text-primary">
            Selamat datang di AppInsight
          </h1>
          <p className="max-w-[800px] text-[14px] font-normal leading-[1.45] text-text-secondary">
            Workspace analisis review aplikasi · FILKOM
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-3 rounded-[12px] border border-border bg-surface px-5 py-6 shadow-[var(--shadow-card)]">
        <h2 className="text-[28px] font-bold leading-[1.45] text-text-primary">
          Masuk ke workspace
        </h2>
        <p className="text-[12px] font-normal leading-[1.45] text-text-secondary">
          Pengelola akun menetapkan peran dan akses ke workspace.
        </p>

        <div className="mt-1 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ROLE_OPTIONS.map((role) => (
            <RoleCard key={role.id} role={role} />
          ))}
        </div>
      </section>
    </>
  );
}
