import { AdminPreprocessView } from "@/features/admin/containers/AdminPreprocessView";
import { WorkspaceShell } from "@/shared/components/WorkspaceShell";

export default function AdminPreprocessingPage() {
  return (
    <WorkspaceShell
      breadcrumb="Workspace  /  Konfigurasi preprocessing"
      activeNav="admin-preprocess"
      role="admin"
    >
      <AdminPreprocessView />
    </WorkspaceShell>
  );
}
