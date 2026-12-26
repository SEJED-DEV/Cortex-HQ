import type { Metadata } from "next";
import { Section, SectionHeader, SectionLabel, SectionTitle, SectionDescription } from "@/app/components/shared/section";
import { TeamGrid } from "@/app/components/team/team-grid";

export const metadata: Metadata = {
  title: "Team",
  description: "Meet the people behind Cortex HQ.",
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
