import type { TopicItem } from "@/shared/components/TopicProgressList";

export type AnalyticsTab =
  | "Ringkasan"
  | "Apresiasi"
  | "Keluhan"
  | "Klasifikasi";

export type AppAnalyticsProfile = {
  slug: string;
  name: string;
  subtitle: string;
  notice: string;
  positivePct: string;
  positiveCount: string;
  negativePct: string;
  negativeCount: string;
  neutralPct: string;
  neutralCount: string;
  mixedPct: string;
  mixedCount: string;
  functionalCount: string;
  functionalPct: string;
  serviceCount: string;
  servicePct: string;
  appreciationTopics: TopicItem[];
  complaintTopics: TopicItem[];
};
