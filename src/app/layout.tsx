import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { Providers } from "@/shared/providers/Providers";
import "@/shared/styles/globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "AppInsight · Review Intelligence",
  description: "Workspace analisis review aplikasi · FILKOM",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${roboto.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-canvas text-text-primary font-geist">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
