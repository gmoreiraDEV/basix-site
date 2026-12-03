import type React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { GoogleAnalytics } from "@next/third-parties/google";

import { PageViewTracker } from "./analytics/pageview";

import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://basix-site-production.up.railway.app"),
  title: "Basix Digital | Ideias que viram produtos digitais",
  description:
    "A Basix transforma ideias em produtos digitais, construindo junto com quem está por trás delas — da estratégia ao lançamento.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Basix Digital | Ideias que viram produtos digitais",
    description: "A Basix transforma ideias em produtos digitais, construindo junto com quem está por trás delas — da estratégia ao lançamento.",
    url: "/",
    siteName: "Basix Digital",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning={true} data-lt-installed="true">
      <head>
        <link rel="icon" type="image/png" href="/assets/img/bx.png" />
      </head>
      <body className={`${geist.className} ${geistMono.variable}`}>
        <PageViewTracker />
        {children}
        <GoogleAnalytics gaId="G-N5LQ4YPZ13" />
        <Toaster />
      </body>
    </html>
  );
}
