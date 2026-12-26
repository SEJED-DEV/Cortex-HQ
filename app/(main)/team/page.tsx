import type { Metadata } from "next";
import { Section, SectionHeader, SectionLabel, SectionTitle, SectionDescription } from "@/app/components/shared/section";
import { TeamGrid } from "@/app/components/team/team-grid";

export const metadata: Metadata = {
  title: "Team",
  description: "Meet the people building and maintaining Cortex HQ products and community infrastructure.",
  alternates: { canonical: "/team" },
  openGraph: { title: "Meet the Cortex HQ Team", description: "The people building and maintaining the Cortex HQ ecosystem.", url: "/team", type: "website" },
  twitter: { card: "summary", title: "Meet the Cortex HQ Team", description: "The people building and maintaining the Cortex HQ ecosystem." },
};

export default function TeamPage() {
  return (
    <Section className="pt-36">
      <SectionHeader>
        <SectionLabel>People</SectionLabel>
        <SectionTitle>Meet the team.</SectionTitle>
        <SectionDescription>
          The people building and maintaining the Cortex HQ ecosystem.
        </SectionDescription>
      </SectionHeader>
      <TeamGrid />
    </Section>
  );
}
