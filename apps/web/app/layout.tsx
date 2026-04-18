import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";

import { TopNav } from "../components/top-nav";

import "./globals.css";

const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body"
});

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display"
});

export const metadata: Metadata = {
  title: "iTube",
  description: "Creator video platform MVP with long-form, shorts, recommendations, and realtime UX."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${bodyFont.variable} ${displayFont.variable} min-h-screen bg-dune text-ink`}>
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(255,122,24,0.22),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(139,211,255,0.28),_transparent_25%),linear-gradient(180deg,#f7f2e8_0%,#f2ecdf_52%,#efe7d7_100%)]" />
        <TopNav />
        <main className="mx-auto max-w-7xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
