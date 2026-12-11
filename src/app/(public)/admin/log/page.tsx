import { AdminAuditLogView } from "@/features/admin/containers/AdminAuditLogView";
import { WorkspaceShell } from "@/shared/components/WorkspaceShell";

export default function AdminLogPage() {
  return (
    <WorkspaceShell
      breadcrumb="Workspace  /  Log aktivitas"
      activeNav="admin-audit"
      role="admin"
    >
      <AdminAuditLogView />
    </WorkspaceShell>
  );
}
