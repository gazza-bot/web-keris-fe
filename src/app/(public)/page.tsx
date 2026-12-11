import { RoleSelectionView } from "@/features/auth/containers/RoleSelectionView";
import { WorkspaceShell } from "@/shared/components/WorkspaceShell";

export default function HomePage() {
  return (
    <WorkspaceShell breadcrumb="Workspace  /  Masuk & pilih peran">
      <RoleSelectionView />
    </WorkspaceShell>
  );
}
