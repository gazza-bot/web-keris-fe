export type AppCategory = string;

export type BackendApp = {
  id: string;
  name: string;
  play_store_id: string;
  category: string;
};

export type BackendCategory = {
  id: string;
  name: string;
};

export type CreateAppPayload = {
  name: string;
  play_store_id: string;
  category: string;
};

export type UpdateAppPayload = {
  appId: string;
  name?: string;
  category?: string;
};

export type CreateCategoryPayload = {
  name: string;
};

export type AppDirectoryItem = {
  id: string;
  slug: string;
  name: string;
  playStoreId: string;
  category: string;
  platform: string;
  reviewCount: number;
  reviewCountLabel: string;
  averageRating: number;
  sentimentSummary: string;
  statusLabel: string;
};
