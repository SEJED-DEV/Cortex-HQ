import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section, SectionDescription, SectionHeader, SectionLabel, SectionTitle } from "@/app/components/shared/section";
import { TeamGrid } from "@/app/components/team/team-grid";

export function TeamPreview() {
  return (
    <Section>
      <SectionHeader>
        <SectionLabel>People</SectionLabel>
        <SectionTitle>Built by a team.</SectionTitle>
        <SectionDescription>
          Meet the people behind the products and infrastructure.
        </SectionDescription>
      </SectionHeader>
      <TeamGrid preview />
      <div className="mt-10">
        <Link href="/team" className="inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-white">
          Meet the full team <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </Section>
  );
}
