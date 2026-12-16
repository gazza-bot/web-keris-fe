import { LandingView } from "@/features/landing/containers/LandingView";
import { PublicShell } from "@/shared/components/PublicShell";

export default function HomePage() {
  return (
    <PublicShell>
      <LandingView />
    </PublicShell>
  );
}
