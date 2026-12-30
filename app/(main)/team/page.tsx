import type { Metadata } from "next";
import { Section, SectionHeader, SectionLabel, SectionTitle, SectionDescription } from "@/app/components/shared/section";
import { TeamGrid } from "@/app/components/team/team-grid";

export const metadata: Metadata = {
  title: "The People Behind CortexHQ",
  description: "Get to know the people who contribute to CortexHQ and help build, maintain, and improve its services.",
  alternates: { canonical: "/team" },
  openGraph: {
    type: "website",
    siteName: "CortexHQ",
    locale: "en_US",
    title: "The People Behind CortexHQ",
    description: "Get to know the people who contribute to CortexHQ and help build, maintain, and improve its services.",
    url: "https://cortexhq.net/team",
    images: [{ url: "https://cortexhq.net/og/team?v=2", width: 1200, height: 630, alt: "The people behind CortexHQ" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The People Behind CortexHQ",
    description: "Get to know the people who contribute to CortexHQ and help build, maintain, and improve its services.",
    images: ["https://cortexhq.net/og/team?v=2"],
  },
  robots: { index: true, follow: true },
};

export default function TeamPage() {
  return (
    <Section className="pt-36">
      <SectionHeader>
        <SectionLabel>The People Behind CortexHQ</SectionLabel>
        <SectionTitle>The team behind the platform.</SectionTitle>
        <SectionDescription>
          Get to know the people who contribute to CortexHQ and help build, maintain, and improve its services. Explore the team by role and discover who's behind the work.
        </SectionDescription>
      </SectionHeader>
      <TeamGrid />
    </Section>
  );
}
