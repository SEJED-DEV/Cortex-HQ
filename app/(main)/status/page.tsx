import type { Metadata } from "next";
import { Activity, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Section, SectionDescription, SectionLabel, SectionTitle } from "@/app/components/shared/section";

export const metadata: Metadata = {
  title: "Service Status",
  description: "Cortex HQ service status and infrastructure monitoring information.",
  alternates: { canonical: "/status" },
};

export default function StatusPage() {
  return (
    <Section size="md" className="pt-36">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-white/70"><Activity className="h-6 w-6" /></div>
        <SectionLabel>Infrastructure</SectionLabel>
        <SectionTitle className="text-center">Service status</SectionTitle>
        <SectionDescription className="text-center">We are preparing the live status integration.</SectionDescription>
        <div className="mt-10 rounded-3xl border border-white/[0.09] bg-white/[0.03] p-7 text-left sm:p-9">
          <p className="text-sm leading-7 text-white/55">The previous status page displayed static uptime figures and operational states rather than verified live monitoring data. Those figures have been removed. Live service health will appear here once the monitoring source is connected.</p>
          <Link href="/discord" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-white">Get updates in Discord <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </Section>
  );
}
