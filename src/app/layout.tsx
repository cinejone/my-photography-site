import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

/* ─── Fonts ──────────────────────────────────────────────────── */
// Editorial serif for headings — Cormorant has the high-end magazine feel
const heading = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

// Clean sans-serif for body copy and UI
const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

/* ─── Site metadata ──────────────────────────────────────────── */
export const metadata: Metadata = {
  title: {
    default: "Danny Jones — Travel Photographer",
    template: "%s | Danny Jones",
  },
  description:
    "Australian travel photographer capturing street, landscape and documentary work across the world.",
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: "Danny Jones Photography",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body className="flex flex-col min-h-screen">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
