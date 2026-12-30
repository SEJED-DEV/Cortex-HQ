import type { Metadata } from "next";
import { Section, SectionHeader, SectionLabel, SectionTitle, SectionDescription } from "@/app/components/shared/section";
import { TeamGrid } from "@/app/components/team/team-grid";

export const metadata: Metadata = {
  title: "The CortexHQ Team",
  description: "Meet the people behind CortexHQ through the public team roles directory.",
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
          Meet the people behind CortexHQ, organized by their public team roles. Role details and member profiles are loaded directly from the official CortexHQ directory.
        </SectionDescription>
      </SectionHeader>
      <TeamGrid />
    </Section>
  );
}
