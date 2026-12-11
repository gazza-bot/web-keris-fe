import type { AppCategory, AppDirectoryItem } from "./types";

export const APP_CATEGORIES: AppCategory[] = [
  "Semua",
  "Keuangan",
  "Pendidikan",
  "Belanja",
];

export const APP_DIRECTORY_ITEMS: AppDirectoryItem[] = [
  {
    slug: "nusapay",
    name: "NusaPay",
    category: "Keuangan",
    platform: "Android",
    reviewCountLabel: "10.000 review",
    sentimentSummary: "54% positif · 28% negatif",
    statusLabel: "Siap dianalisis",
  },
  {
    slug: "dompetkita",
    name: "DompetKita",
    category: "Keuangan",
    platform: "Android",
    reviewCountLabel: "8.000 review",
    sentimentSummary: "60% positif · 22% negatif",
    statusLabel: "Siap dianalisis",
  },
  {
    slug: "belajarplus",
    name: "BelajarPlus",
    category: "Pendidikan",
    platform: "Android",
    reviewCountLabel: "9.000 review",
    sentimentSummary: "68% positif · 18% negatif",
    statusLabel: "Siap dianalisis",
  },
  {
    slug: "kelasku",
    name: "KelasKu",
    category: "Pendidikan",
    platform: "Android",
    reviewCountLabel: "7.000 review",
    sentimentSummary: "62% positif · 20% negatif",
    statusLabel: "Siap dianalisis",
  },
  {
    slug: "pasarkita",
    name: "PasarKita",
    category: "Belanja",
    platform: "Android",
    reviewCountLabel: "8.000 review",
    sentimentSummary: "50% positif · 32% negatif",
    statusLabel: "Siap dianalisis",
  },
  {
    slug: "belanjago",
    name: "BelanjaGo",
    category: "Belanja",
    platform: "Android",
    reviewCountLabel: "6.000 review",
    sentimentSummary: "53% positif · 27% negatif",
    statusLabel: "Siap dianalisis",
  },
];
