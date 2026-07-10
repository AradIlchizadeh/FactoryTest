import "../styles/globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ThemeProvider } from "../components/ThemeProvider";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";

export const metadata: Metadata = {
  title: "قطعات صنعتی آریا | قطعات یدکی لوازم خانگی",
  description:
    "تولید و عرضه قطعات صنعتی و قطعات یدکی لوازم خانگی با کیفیت بالا در ایران.",
  metadataBase: new URL("https://example.com"),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-screen bg-slate-950 text-slate-100">
        <ThemeProvider>
          <SiteHeader />
          <div className="min-h-[calc(100vh-8rem)]">{children}</div>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
