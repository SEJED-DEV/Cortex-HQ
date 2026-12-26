import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Support",
  description: "Get help with Cortex HQ products, report issues, share ideas, and connect with the community.",
  alternates: { canonical: "/support" },
  openGraph: { title: "Cortex HQ Support", description: "Help, issue reports, feature requests, and community support.", url: "/support", type: "website" },
  twitter: { card: "summary", title: "Cortex HQ Support", description: "Get help with Cortex HQ products and connect with the community." },
};

export default function SupportLayout({ children }: { children: React.ReactNode }) {
  return children;
}
