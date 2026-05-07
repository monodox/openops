import type { Metadata } from "next";
import { CookieBanner } from "@/components/shared/cookie-banner";
import "./globals.css";

export const metadata: Metadata = {
  title: "OpenOps",
  description: "AI-native business operations service that replaces the fragmented back-office.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/icons/favicon.png" />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
