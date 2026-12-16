export type DatasetRow = {
  dataset: string;
  app: string;
  rows: string;
  status: string;
  version: string;
};

export type CsvPreviewRow = {
  reviewId: string;
  reviewText: string;
  rating: string;
  reviewDate: string;
};

export type PreprocessingExampleRow = {
  stage: string;
  example: string;
};

export type DiscardedDataRow = {
  reviewId: string;
  reason: string;
  snippet: string;
};

export type AuditLogRow = {
  timeWib: string;
  activity: string;
  actor: string;
  result: string;
};

export type ImportRecord = {
  id: string;
  appSlug: string;
  appName: string;
  fileName: string;
  importedAt: string;
  importedDate: string;
  importedTimeLabel: string;
  totalRows: number;
  validRows: number;
  discardedRows: number;
  version: string;
  status: "Selesai" | "Diproses";
  actor: string;
};
