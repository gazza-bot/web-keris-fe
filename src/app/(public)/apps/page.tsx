import { AppDirectoryView } from "@/features/apps/containers/AppDirectoryView";
import { WorkspaceShell } from "@/shared/components/WorkspaceShell";

export default function AppsPage() {
  return (
    <WorkspaceShell breadcrumb="Workspace  /  Semua aplikasi" activeNav="apps">
      <AppDirectoryView />
    </WorkspaceShell>
  );
}
