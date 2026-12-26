import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CortexHQ Support | Product Help & Community Assistance",
  description: "Find help with Cortex Bot, QuranBot, dashboard setup, troubleshooting, and other CortexHQ products through the official support community.",
  alternates: { canonical: "/support" },
  openGraph: {
    title: "CortexHQ Support",
    description: "Product assistance, troubleshooting and community support for CortexHQ.",
    url: "/support",
    images: [{ url: "/og/support", width: 1200, height: 630, alt: "CortexHQ support" }],
  },
  twitter: { card: "summary_large_image", title: "CortexHQ Support", description: "Get help with CortexHQ products and services.", images: ["/og/support"] },
};

export default function SupportLayout({ children }: { children: React.ReactNode }) {
  return children;
}
