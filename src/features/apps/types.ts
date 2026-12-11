export type AppCategory = "Semua" | "Keuangan" | "Pendidikan" | "Belanja";

export type AppDirectoryItem = {
  slug: string;
  name: string;
  category: Exclude<AppCategory, "Semua">;
  platform: string;
  reviewCountLabel: string;
  sentimentSummary: string;
  statusLabel: string;
};
