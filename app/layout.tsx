import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ContextMenu } from "@/app/components/layout/context-menu";
import { JsonLd } from "@/app/components/seo/json-ld";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const siteDescription = "Discover Cortex Bot for Discord moderation and community management, QuranBot for Quran listening and reminders, and practical tools for online communities.";

export const metadata: Metadata = {
  metadataBase: new URL("https://cortexhq.net"),
  applicationName: "CortexHQ",
  title: { default: "CortexHQ | Discord Bots, Community Tools & QuranBot", template: "%s | CortexHQ" },
  description: siteDescription,
  keywords: ["CortexHQ", "Cortex Bot", "Discord bot", "Discord moderation bot", "Discord community management", "QuranBot", "Quran Discord bot"],
  creator: "CortexHQ",
  publisher: "CortexHQ",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: {
    type: "website", siteName: "CortexHQ", locale: "en_US",
    title: "CortexHQ | Discord Bots, Community Tools & QuranBot",
    description: siteDescription, url: "https://cortexhq.net",
    images: [{ url: "/brand/cortexhq-main-banner.png", width: 1600, height: 800, alt: "CortexHQ — build, connect, innovate" }],
  },
  twitter: { card: "summary_large_image", title: "CortexHQ | Discord Bots & Community Tools", description: siteDescription, images: ["/brand/cortexhq-main-banner.png"] },
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", type: "image/x-icon" },
      { url: "/icon.png?v=2", type: "image/png", sizes: "611x646" },
    ],
    shortcut: ["/favicon.ico?v=2"],
    apple: [{ url: "/assets/cortex-logo.png?v=2", sizes: "64x64", type: "image/png" }],
  },
};

const organization = {
  "@context": "https://schema.org", "@type": "Organization", "@id": "https://cortexhq.net/#organization",
  name: "CortexHQ", url: "https://cortexhq.net", logo: "https://cortexhq.net/assets/cortex-logo.png",
  sameAs: ["https://github.com/SEJED-DEV", "https://discord.gg/tzejFdV96j"],
};
const website = {
  "@context": "https://schema.org", "@type": "WebSite", "@id": "https://cortexhq.net/#website",
  name: "CortexHQ", url: "https://cortexhq.net", publisher: { "@id": "https://cortexhq.net/#organization" }, inLanguage: "en",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <JsonLd data={organization} />
        <JsonLd data={website} />
        {children}
        <ContextMenu />
      </body>
    </html>
  );
}
