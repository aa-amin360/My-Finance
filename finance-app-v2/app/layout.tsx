import type { Metadata } from "next";

import {
  Geist,
  Geist_Mono,
} from "next/font/google";

import "./globals.css";

import { TooltipProvider } from "@/components/ui/tooltip";

import { Toaster } from "@/components/ui/sonner";

import { TransactionModalProvider } from "@/contexts/transaction-modal-context";

const geistSans = Geist({
  variable:
    "--font-geist-sans",

  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable:
    "--font-geist-mono",

  subsets: ["latin"],
});

export const metadata: Metadata =
  {
    title:
      "Finance Engine V2",

    description:
      "Modern personal finance operating system",
  };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-zinc-50 text-zinc-900 antialiased">
        <TooltipProvider>
          <TransactionModalProvider>
            {children}
          </TransactionModalProvider>

          <Toaster
            richColors
            position="top-right"
          />
        </TooltipProvider>
      </body>
    </html>
  );
}