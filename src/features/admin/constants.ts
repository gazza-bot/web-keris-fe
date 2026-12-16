import type {
  AuditLogRow,
  CsvPreviewRow,
  DatasetRow,
  DiscardedDataRow,
  ImportRecord,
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

export const ADMIN_IMPORT_RECORDS: ImportRecord[] = [
  {
    id: "IMP-20261211-01",
    appSlug: "nusapay",
    appName: "NusaPay",
    fileName: "nusapay_reviews_dec_2026.csv",
    importedAt: "2026-12-11T09:30:00+07:00",
    importedDate: "2026-12-11",
    importedTimeLabel: "11 Des 2026 · 09.30 WIB",
    totalRows: 10500,
    validRows: 10000,
    discardedRows: 500,
    version: "v2.5.0",
    status: "Selesai",
    actor: "Admin Data",
  },
  {
    id: "IMP-20261209-02",
    appSlug: "dompetkita",
    appName: "DompetKita",
    fileName: "dompetkita_reviews_dec_2026.csv",
    importedAt: "2026-12-09T14:15:00+07:00",
    importedDate: "2026-12-09",
    importedTimeLabel: "9 Des 2026 · 14.15 WIB",
    totalRows: 8400,
    validRows: 8000,
    discardedRows: 400,
    version: "v3.1.2",
    status: "Selesai",
    actor: "Admin Data",
  },
  {
    id: "IMP-20261207-03",
    appSlug: "belajarplus",
    appName: "BelajarPlus",
    fileName: "belajarplus_reviews_dec_2026.csv",
    importedAt: "2026-12-07T11:05:00+07:00",
    importedDate: "2026-12-07",
    importedTimeLabel: "7 Des 2026 · 11.05 WIB",
    totalRows: 9300,
    validRows: 9000,
    discardedRows: 300,
    version: "v4.0.1",
    status: "Selesai",
    actor: "Admin Data",
  },
  {
    id: "IMP-20261204-04",
    appSlug: "kelasku",
    appName: "KelasKu",
    fileName: "kelasku_reviews_dec_2026.csv",
    importedAt: "2026-12-04T16:40:00+07:00",
    importedDate: "2026-12-04",
    importedTimeLabel: "4 Des 2026 · 16.40 WIB",
    totalRows: 7300,
    validRows: 7000,
    discardedRows: 300,
    version: "v2.2.0",
    status: "Selesai",
    actor: "Admin Data",
  },
  {
    id: "IMP-20261202-05",
    appSlug: "pasarkita",
    appName: "PasarKita",
    fileName: "pasarkita_reviews_dec_2026.csv",
    importedAt: "2026-12-02T10:20:00+07:00",
    importedDate: "2026-12-02",
    importedTimeLabel: "2 Des 2026 · 10.20 WIB",
    totalRows: 8200,
    validRows: 8000,
    discardedRows: 200,
    version: "v5.1.0",
    status: "Selesai",
    actor: "Admin Data",
  },
  {
    id: "IMP-20261128-06",
    appSlug: "belanjago",
    appName: "BelanjaGo",
    fileName: "belanjago_reviews_nov_2026.csv",
    importedAt: "2026-11-28T08:50:00+07:00",
    importedDate: "2026-11-28",
    importedTimeLabel: "28 Nov 2026 · 08.50 WIB",
    totalRows: 6300,
    validRows: 6000,
    discardedRows: 300,
    version: "v1.9.4",
    status: "Selesai",
    actor: "Admin Data",
  },
];
