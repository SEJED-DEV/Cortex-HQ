import type { Metadata } from "next";
import { Section, SectionHeader, SectionLabel, SectionTitle, SectionDescription } from "@/app/components/shared/section";
import { TeamGrid } from "@/app/components/team/team-grid";

export const metadata: Metadata = {
  title: "The CortexHQ Team",
  description: "Meet the people building, maintaining, and supporting CortexHQ products and digital tools for online communities.",
  alternates: { canonical: "/team" },
  openGraph: {
    title: "Meet the CortexHQ Team",
    description: "The people behind CortexHQ products and community infrastructure.",
    url: "/team",
    images: [{ url: "/og/team", width: 1200, height: 630, alt: "The CortexHQ team" }],
  },
  twitter: { card: "summary_large_image", title: "The CortexHQ Team", description: "Meet the people behind CortexHQ.", images: ["/og/team"] },
};

export default function TeamPage() {
  return (
    <Section className="pt-36">
      <SectionHeader>
        <SectionLabel>People</SectionLabel>
        <SectionTitle>Meet the team.</SectionTitle>
        <SectionDescription>
          CortexHQ products are built and maintained by people focused on useful software, dependable community tools, and a better experience for Discord communities. Public team profiles appear here when the official directory is available.
        </SectionDescription>
      </SectionHeader>
      <TeamGrid />
    </Section>
  );
}
