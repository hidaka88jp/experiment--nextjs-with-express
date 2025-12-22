import type { Metadata, Viewport } from "next";
import { Inter } from 'next/font/google';
import "./globals.css";

import { Header } from "@/components/Header";

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: "Message Board Demo",
  description: "Next.js + Express message board demo application",
};

export const viewport: Viewport = {
  themeColor: "#f9fafb",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} antialiased bg-gray-50 text-zinc-800`}
      >
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
