import type { Metadata } from "next";
import { Section, SectionHeader, SectionLabel, SectionTitle, SectionDescription } from "@/app/components/shared/section";
import { TeamGrid } from "@/app/components/team/team-grid";

export const metadata: Metadata = {
  title: "CortexHQ Team & Applications",
  description: "Meet the people behind CortexHQ, explore our public team roles, and find out how to apply to join the community.",
  alternates: { canonical: "/team" },
  openGraph: {
    type: "website",
    siteName: "CortexHQ",
    locale: "en_US",
    title: "Join the CortexHQ Team",
    description: "Explore the people and roles behind CortexHQ. Interested in contributing? Applications and opportunities are shared through our Discord community.",
    url: "https://cortexhq.net/team",
    images: [{ url: "https://cortexhq.net/og/team?v=2", width: 1200, height: 630, alt: "Join the CortexHQ team" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Join the CortexHQ Team",
    description: "Meet the people behind CortexHQ and discover how to get involved.",
    images: ["https://cortexhq.net/og/team?v=2"],
  },
  robots: { index: true, follow: true },
};

export default function TeamPage() {
  return (
    <Section className="pt-36">
      <SectionHeader>
        <SectionLabel>People</SectionLabel>
        <SectionTitle>Meet the team.</SectionTitle>
        <SectionDescription>
          Meet the people behind CortexHQ, organized by their public team roles. Role details and member profiles are loaded directly from the official CortexHQ directory.
        </SectionDescription>
      </SectionHeader>
      <TeamGrid />
    </Section>
  );
}
