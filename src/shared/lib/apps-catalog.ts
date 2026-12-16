export type AppCategoryName = "Keuangan" | "Pendidikan" | "Belanja";

export type AppCatalogItem = {
  slug: string;
  name: string;
  category: AppCategoryName;
  platform: string;
  reviewCount: number;
  reviewCountLabel: string;
  averageRating: number;
  sentimentSummary: string;
  statusLabel: string;
  latestVersion: string;
};

export const APP_CATALOG: AppCatalogItem[] = [
  {
    slug: "nusapay",
    name: "NusaPay",
    category: "Keuangan",
    platform: "Android",
    reviewCount: 10000,
    reviewCountLabel: "10.000 review",
    averageRating: 4.1,
    sentimentSummary: "58% positif · 30% negatif · 12% netral",
    statusLabel: "v2.5.0",
    latestVersion: "v2.5.0",
  },
  {
    slug: "dompetkita",
    name: "DompetKita",
    category: "Keuangan",
    platform: "Android",
    reviewCount: 8000,
    reviewCountLabel: "8.000 review",
    averageRating: 4.4,
    sentimentSummary: "64% positif · 24% negatif · 12% netral",
    statusLabel: "v3.1.2",
    latestVersion: "v3.1.2",
  },
  {
    slug: "belajarplus",
    name: "BelajarPlus",
    category: "Pendidikan",
    platform: "Android",
    reviewCount: 9000,
    reviewCountLabel: "9.000 review",
    averageRating: 4.6,
    sentimentSummary: "72% positif · 19% negatif · 9% netral",
    statusLabel: "v4.0.1",
    latestVersion: "v4.0.1",
  },
  {
    slug: "kelasku",
    name: "KelasKu",
    category: "Pendidikan",
    platform: "Android",
    reviewCount: 7000,
    reviewCountLabel: "7.000 review",
    averageRating: 4.3,
    sentimentSummary: "66% positif · 22% negatif · 12% netral",
    statusLabel: "v2.2.0",
    latestVersion: "v2.2.0",
  },
  {
    slug: "pasarkita",
    name: "PasarKita",
    category: "Belanja",
    platform: "Android",
    reviewCount: 8000,
    reviewCountLabel: "8.000 review",
    averageRating: 3.9,
    sentimentSummary: "53% positif · 34% negatif · 13% netral",
    statusLabel: "v5.1.0",
    latestVersion: "v5.1.0",
  },
  {
    slug: "belanjago",
    name: "BelanjaGo",
    category: "Belanja",
    platform: "Android",
    reviewCount: 6000,
    reviewCountLabel: "6.000 review",
    averageRating: 4.0,
    sentimentSummary: "57% positif · 29% negatif · 14% netral",
    statusLabel: "v1.9.4",
    latestVersion: "v1.9.4",
  },
];

export const APP_CATEGORY_LIST: AppCategoryName[] = [
  "Keuangan",
  "Pendidikan",
  "Belanja",
];

export function getCatalogStats() {
  const totalApps = APP_CATALOG.length;
  const totalCategories = new Set(APP_CATALOG.map((item) => item.category))
    .size;
  const totalReviews = APP_CATALOG.reduce(
    (sum, item) => sum + item.reviewCount,
    0,
  );
  const averageReviews = Math.round(totalReviews / totalApps);

  return {
    totalApps,
    totalCategories,
    totalReviews,
    averageReviews,
  };
}
