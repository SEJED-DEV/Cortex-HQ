import type { Metadata } from "next";
import { Hero } from "@/app/components/home/hero";
import { BotsSection } from "@/app/components/home/bots-section";
import { ServicesSection } from "@/app/components/home/services-section";
import { AboutSection } from "@/app/components/home/about-section";
import { TeamPreview } from "@/app/components/home/team-preview";

export const metadata: Metadata = {
  title: "Discord Bots & Community Tools",
  description: "Explore CortexHQ: Cortex Bot for Discord moderation and community management, QuranBot for Quran listening and reminders, and tools for online communities.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "CortexHQ | Discord Bots & Community Tools",
    description: "Discover Cortex Bot, QuranBot and practical tools built for Discord communities.",
    url: "/",
    images: [{ url: "/brand/cortexhq-main-banner.jpg", width: 1600, height: 800, alt: "CortexHQ ecosystem — build, connect, innovate" }],
  },
  twitter: { card: "summary_large_image", title: "CortexHQ | Discord Bots & Community Tools", description: "Discover Cortex Bot, QuranBot and practical tools built for Discord communities.", images: ["/brand/cortexhq-main-banner.jpg"] },
};

export default function HomePage() {
  return <><Hero /><BotsSection /><AboutSection /><ServicesSection /><TeamPreview /></>;
}
