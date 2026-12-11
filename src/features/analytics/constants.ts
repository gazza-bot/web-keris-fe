import type { AnalyticsTab, AppAnalyticsProfile } from "./types";

export const ANALYTICS_TABS: AnalyticsTab[] = [
  "Ringkasan",
  "Apresiasi",
  "Keluhan",
  "Klasifikasi",
];

export const APP_ANALYTICS_PROFILES: Record<string, AppAnalyticsProfile> = {
  nusapay: {
    slug: "nusapay",
    name: "NusaPay",
    subtitle: "Keuangan · 10.000 review · 1–30 Nov 2026 · Dataset v3",
    notice:
      "Ringkasan AI: transaksi mudah diapresiasi. Transfer gagal menjadi keluhan terbanyak. Lihat review pendukung sebelum menentukan tindakan.",
    positivePct: "54%",
    positiveCount: "5.400 review",
    negativePct: "28%",
    negativeCount: "2.800 review",
    neutralPct: "11%",
    neutralCount: "1.100 review",
    mixedPct: "7%",
    mixedCount: "700 review",
    functionalCount: "1.900",
    functionalPct: "Functional · 67,9%",
    serviceCount: "1.000",
    servicePct: "Organizational Service · 35,7%",
    appreciationTopics: [
      { label: "Transaksi mudah", count: "2.100", percent: 90, tone: "success" },
      { label: "QRIS cepat", count: "1.450", percent: 62, tone: "success" },
    ],
    complaintTopics: [
      { label: "Transfer gagal", count: "1.000", percent: 95, tone: "danger" },
      { label: "Kesulitan login", count: "620", percent: 59, tone: "danger" },
    ],
  },
  dompetkita: {
    slug: "dompetkita",
    name: "DompetKita",
    subtitle: "Keuangan · 8.000 review · 1–30 Nov 2026 · Dataset v3",
    notice:
      "Ringkasan AI: pencatatan saldo diapresiasi pengguna. Verifikasi akun menjadi keluhan utama pada kelompok negatif.",
    positivePct: "60%",
    positiveCount: "4.800 review",
    negativePct: "22%",
    negativeCount: "1.760 review",
    neutralPct: "10%",
    neutralCount: "800 review",
    mixedPct: "8%",
    mixedCount: "640 review",
    functionalCount: "1.120",
    functionalPct: "Functional · 63,6%",
    serviceCount: "640",
    servicePct: "Organizational Service · 36,4%",
    appreciationTopics: [
      { label: "Catatan transaksi rapi", count: "1.800", percent: 85, tone: "success" },
      { label: "Top-up cepat", count: "1.240", percent: 60, tone: "success" },
    ],
    complaintTopics: [
      { label: "Verifikasi OTP lambat", count: "640", percent: 82, tone: "danger" },
      { label: "Gagal sinkron bank", count: "420", percent: 54, tone: "danger" },
    ],
  },
  belajarplus: {
    slug: "belajarplus",
    name: "BelajarPlus",
    subtitle: "Pendidikan · 9.000 review · 1–30 Nov 2026 · Dataset v3",
    notice:
      "Ringkasan AI: materi video dan latihan soal mendapat sentimen positif tinggi. Unduhan offline menjadi keluhan utama.",
    positivePct: "68%",
    positiveCount: "6.120 review",
    negativePct: "18%",
    negativeCount: "1.620 review",
    neutralPct: "7%",
    neutralCount: "630 review",
    mixedPct: "7%",
    mixedCount: "630 review",
    functionalCount: "1.080",
    functionalPct: "Functional · 66,7%",
    serviceCount: "540",
    servicePct: "Organizational Service · 33,3%",
    appreciationTopics: [
      { label: "Penjelasan mudah dipahami", count: "2.450", percent: 92, tone: "success" },
      { label: "Latihan soal interaktif", count: "1.680", percent: 65, tone: "success" },
    ],
    complaintTopics: [
      { label: "Video gagal diunduh", count: "590", percent: 80, tone: "danger" },
      { label: "Aplikasi lambat saat kuis", count: "410", percent: 56, tone: "danger" },
    ],
  },
};
