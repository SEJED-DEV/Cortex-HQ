import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ContextMenu } from "@/app/components/layout/context-menu";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cortexhq.net"),
  title: {
    default: "Cortex HQ",
    template: "%s | Cortex HQ",
  },
  description: "Thoughtful Discord tools and digital infrastructure for modern communities.",
  openGraph: {
    title: "Cortex HQ",
    description: "Infrastructure for modern Discord communities.",
    siteName: "Cortex HQ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cortex HQ",
    description: "Infrastructure for modern Discord communities.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        {children}
        <ContextMenu />
      </body>
    </html>
  );
}
