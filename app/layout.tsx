import type React from "react";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "@/components/ui/toaster";
import { Suspense } from "react";
import "./globals.css";
import { Web3Initializer } from "@/providers/web3-initializer";
import { AppKitProvider } from "@/lib/appkit";

export const metadata: Metadata = {
  title: "TipChain - Decentralized Tipping Platform",
  description:
    "A sleek Web3 dApp for decentralized tipping with MetaMask integration",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}
      >
        <Suspense fallback={null}>
          <AppKitProvider>{children}</AppKitProvider>
          <Toaster />
          <Web3Initializer />
        </Suspense>
        <Analytics />
      </body>
    </html>
  );
}
