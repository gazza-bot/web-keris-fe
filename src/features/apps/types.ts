import type { AppCategoryName } from "@/shared/lib/apps-catalog";

export type AppCategory = "Semua" | AppCategoryName;

export type AppDirectoryItem = {
  slug: string;
  name: string;
  category: AppCategoryName;
  platform: string;
  reviewCount: number;
  reviewCountLabel: string;
  averageRating: number;
  sentimentSummary: string;
  statusLabel: string;
};
