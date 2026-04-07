import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter_Tight, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { CommandBar } from "@/components/ui/command-bar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pulseboard | Growth Instrument",
  description: "The premium product analytics platform for elite SaaS teams.",
};

import { CommandProvider } from "@/context/command-context";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${interTight.variable} ${instrumentSans.variable} h-full antialiased selection:bg-accent-growth selection:text-black`}
    >
      <body className="min-h-full bg-background text-foreground font-sans">
        <CommandProvider>
          {children}
          <CommandBar />
        </CommandProvider>
      </body>
    </html>
  );
}
