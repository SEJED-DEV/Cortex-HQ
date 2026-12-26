import type { Metadata } from "next";
import { DiscordRedirect } from "@/app/components/layout/discord-redirect";

export const metadata: Metadata = {
  title: "Join the Discord Community",
  description: "Join the official Cortex HQ Discord community for support, announcements, product updates, and community discussions.",
  alternates: { canonical: "/discord" },
  openGraph: {
    title: "Join the Cortex HQ Discord Community",
    description: "Support, announcements, product updates, and community discussions — all in the official Cortex HQ Discord.",
    url: "/discord",
    type: "website",
    images: [{ url: "/og/discord.png", width: 1023, height: 793, alt: "Cortex HQ Discord banner" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Join the Cortex HQ Discord Community",
    description: "Join the official Cortex HQ Discord for support and updates.",
    images: ["/og/discord.png"],
  },
};

export default function DiscordPage() {
  return <DiscordRedirect />;
}
