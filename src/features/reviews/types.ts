export type ReviewSentiment =
  "Semua" | "Positif" | "Negatif" | "Netral" | "Campuran";
export type IssueClassification =
  | "Semua"
  | "Functional"
  | "Service"
  | "Functional + Service"
  | "Belum cukup jelas";

export type ReviewItem = {
  id: string;
  app: string;
  summary: string;
  fullText: string;
  sentiment: Exclude<ReviewSentiment, "Semua">;
  classification: Exclude<IssueClassification, "Semua">;
  topic: string;
  rating: string;
  date: string;
  functionalQuote?: string;
  serviceQuote?: string;
  reviewStatusNote: string;
};
