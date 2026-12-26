import type { Metadata } from "next";
import { Hero } from "@/app/components/home/hero";
import { BotsSection } from "@/app/components/home/bots-section";
import { ServicesSection } from "@/app/components/home/services-section";
import { AboutSection } from "@/app/components/home/about-section";
import { TeamPreview } from "@/app/components/home/team-preview";

export const metadata: Metadata = {
  title: "Cortex HQ — Tools for Modern Communities",
  description: "Explore Cortex HQ products, community tools, and infrastructure built to make Discord communities easier to run.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <BotsSection />
      <AboutSection />
      <ServicesSection />
      <TeamPreview />
    </>
  );
}
