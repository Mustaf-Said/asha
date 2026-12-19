import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/contexts/LanguageContext";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Arab Nurse Mentor | Consultation for Nurses Moving to Ireland",
  description: "1:1 guidance for Arab nurses who want to work in Ireland: registration, English exams, interviews and moving.",
  keywords: "nursing, guidance, community, professional development, nursing education",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LanguageProvider>
          <Suspense fallback={<div className="h-16 bg-white border-b border-blue-200" />}>
            <Header />
          </Suspense>
          <main>
            {children}
          </main>
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </LanguageProvider>
        {/* Vercel Web Analytics: counts visits, no cookies, no personal data */}
        <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
