import type { Metadata } from "next";
import { DiscordRedirect } from "@/app/components/layout/discord-redirect";

export const metadata: Metadata = {
  title: "Join the CortexHQ Discord Community",
  description: "Join the official CortexHQ Discord community for product support, announcements, updates, and community discussions.",
  robots: { index: false, follow: true },
  openGraph: {
    title: "Join the CortexHQ Discord Community",
    description: "Support, announcements, product updates, and community discussions in the official CortexHQ Discord.",
    url: "/discord",
    type: "website",
    images: [{ url: "/og/discord.png", width: 1982, height: 793, alt: "CortexHQ Discord community banner" }],
  },
  twitter: { card: "summary_large_image", title: "Join the CortexHQ Discord Community", description: "Join the official CortexHQ Discord for support and product updates.", images: ["/og/discord.png"] },
};

export default function DiscordPage() {
  return <DiscordRedirect />;
}
