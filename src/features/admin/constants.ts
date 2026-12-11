import type {
  AuditLogRow,
  CsvPreviewRow,
  DatasetRow,
  DiscardedDataRow,
  PreprocessingExampleRow,
} from "./types";

export const ADMIN_DATASET_ROWS: DatasetRow[] = [
  {
    dataset: "NusaPay November",
    app: "NusaPay",
    rows: "10.500",
    status: "Aktif",
    version: "v3",
  },
  {
    dataset: "DompetKita November",
    app: "DompetKita",
    rows: "8.400",
    status: "Aktif",
    version: "v2",
  },
  {
    dataset: "BelajarPlus November",
    app: "BelajarPlus",
    rows: "9.300",
    status: "Aktif",
    version: "v2",
  },
  {
    dataset: "KelasKu November",
    app: "KelasKu",
    rows: "7.300",
    status: "Aktif",
    version: "v1",
  },
  {
    dataset: "PasarKita November",
    app: "PasarKita",
    rows: "8.200",
    status: "Aktif",
    version: "v2",
  },
  {
    dataset: "BelanjaGo November",
    app: "BelanjaGo",
    rows: "6.300",
    status: "Aktif",
    version: "v1",
  },
];

export const CSV_PREVIEW_ROWS: CsvPreviewRow[] = [
  {
    reviewId: "NP-0001",
    reviewText: "Transaksi cepat, tetapi CS lambat merespons.",
    rating: "3",
    reviewDate: "2026-11-01",
  },
  {
    reviewId: "NP-0002",
    reviewText: "Transfer gagal tapi saldo berkurang.",
    rating: "1",
    reviewDate: "2026-11-01",
  },
  {
    reviewId: "NP-0003",
    reviewText: "Pembayaran QRIS mudah digunakan.",
    rating: "5",
    reviewDate: "2026-11-02",
  },
];

export const PREPROCESSING_STAGES = [
  {
    title: "1. Case folding",
    description:
      "Ubah huruf menjadi kecil. Contoh: “TRANSFER Gagal” → “transfer gagal”.",
  },
  {
    title: "2. Tokenizing",
    description: "Pisahkan teks menjadi token. Contoh: [“transfer”, “gagal”].",
  },
  {
    title: "3. Stop word removal",
    description: "Hapus kata umum. Pertahankan negasi: tidak, bukan, belum.",
  },
  {
    title: "4. Stemming",
    description:
      "Ubah kata berimbuhan ke bentuk dasar dengan stemmer bahasa Indonesia.",
  },
];

export const PREPROCESSING_EXAMPLES: PreprocessingExampleRow[] = [
  {
    stage: "Teks asli",
    example: "Transaksi cepat, tetapi CS lambat merespons.",
  },
  {
    stage: "Case folding",
    example: "transaksi cepat, tetapi cs lambat merespons.",
  },
  {
    stage: "Tokenizing",
    example: "[transaksi, cepat, tetapi, cs, lambat, merespons]",
  },
  {
    stage: "Stop word removal",
    example: "[transaksi, cepat, cs, lambat, merespons]",
  },
  {
    stage: "Stemming",
    example: "[transaksi, cepat, cs, lambat, respons]",
  },
];

export const DISCARDED_DATA_ROWS: DiscardedDataRow[] = [
  {
    reviewId: "NP-0412",
    reason: "Duplikat (400 baris)",
    snippet: "“Bagus sekali aplikasinya” (baris pertama disimpan)",
  },
  {
    reviewId: "NP-1190",
    reason: "Teks kosong (60 baris)",
    snippet: "(kosong)",
  },
  {
    reviewId: "NP-2844",
    reason: "Di luar periode (30 baris)",
    snippet: "2026-10-28 · Di luar rentang 1–30 Nov 2026",
  },
  {
    reviewId: "NP-4002",
    reason: "Kosong setelah preprocessing (10 baris)",
    snippet: "“...” (hanya tanda baca / emoji)",
  },
];

export const AUDIT_LOG_ROWS: AuditLogRow[] = [
  {
    timeWib: "11 Des · 09.30",
    activity: "CSV diterima: 10.500 baris",
    actor: "Admin Data",
    result: "Valid",
  },
  {
    timeWib: "11 Des · 09.32",
    activity: "500 baris dikeluarkan setelah ditinjau",
    actor: "Admin Data",
    result: "Tercatat di log",
  },
  {
    timeWib: "11 Des · 09.35",
    activity: "Preprocessing & TF-IDF selesai",
    actor: "Proses sistem",
    result: "10.000 baris",
  },
  {
    timeWib: "11 Des · 09.38",
    activity: "10.000 prediksi selesai",
    actor: "Model v1.2",
    result: "620 tinjauan",
  },
  {
    timeWib: "11 Des · 09.45",
    activity: "NP-0001: Negatif → Campuran",
    actor: "Admin Data",
    result: "Dikoreksi",
  },
  {
    timeWib: "11 Des · 10.10",
    activity: "Tinjauan selesai; v4 dipublikasikan",
    actor: "Admin Data",
    result: "v4 aktif",
  },
];
