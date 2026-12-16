import { notFound } from "next/navigation";
import { APP_ANALYTICS_PROFILES } from "@/features/analytics/constants";
import { AppAnalyticsView } from "@/features/analytics/containers/AppAnalyticsView";
import { PublicShell } from "@/shared/components/PublicShell";

type AppDetailPageProps = {
  params: Promise<{ appId: string }>;
};

export default async function AppDetailPage({ params }: AppDetailPageProps) {
  const { appId } = await params;

  if (!APP_ANALYTICS_PROFILES[appId]) {
    notFound();
  }

  return (
    <PublicShell>
      <AppAnalyticsView appSlug={appId} />
    </PublicShell>
  );
}
