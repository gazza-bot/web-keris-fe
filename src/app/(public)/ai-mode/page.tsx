import { AiModeView } from "@/features/ai-mode/containers/AiModeView";
import { WorkspaceShell } from "@/shared/components/WorkspaceShell";

export default function AiModePage() {
  return (
    <WorkspaceShell breadcrumb="Workspace  /  AI mode" activeNav="ai-mode">
      <AiModeView />
    </WorkspaceShell>
  );
}
