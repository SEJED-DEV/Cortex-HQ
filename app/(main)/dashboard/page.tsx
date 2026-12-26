import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Bot, ChartNoAxesCombined, MessageSquare, Settings2, ShieldCheck, Users } from "lucide-react";
import { Section, SectionDescription, SectionHeader, SectionLabel, SectionTitle } from "@/app/components/shared/section";

const features = [
  { icon: Bot, title: "Bot management", description: "Manage the Cortex products connected to your Discord communities." },
  { icon: ShieldCheck, title: "Moderation", description: "Keep moderation tools and community controls in one place." },
  { icon: Users, title: "Server settings", description: "Configure the experience around the needs of each server." },
  { icon: MessageSquare, title: "Support tools", description: "Access the tools designed to help your team support members." },
  { icon: ChartNoAxesCombined, title: "Insights", description: "Review the information made available by your connected products." },
  { icon: Settings2, title: "Configuration", description: "Adjust product settings through a focused control surface." },
];

export const metadata: Metadata = {
  title: "Cortex Dashboard | Manage Your Discord Server Tools",
  description: "Access the CortexHQ dashboard to configure connected Discord bots, manage server settings, and work with the community tools enabled for your server.",
  alternates: { canonical: "/dashboard" },
  openGraph: {
    title: "CortexHQ Dashboard | Community Control Center",
    description: "Manage connected Cortex products and Discord server settings from one workspace.",
    url: "/dashboard",
    images: [{ url: "/og/dashboard", width: 1200, height: 630, alt: "CortexHQ dashboard" }],
  },
  twitter: { card: "summary_large_image", title: "CortexHQ Dashboard", description: "Manage connected Cortex products and Discord server settings.", images: ["/og/dashboard"] },
};

export default function DashboardPage() {
  return (
    <Section className="pt-36">
      <SectionHeader>
        <SectionLabel>Control center</SectionLabel>
        <SectionTitle>Manage your community setup.</SectionTitle>
        <SectionDescription>The CortexHQ dashboard brings configuration for connected community products together in one workspace. Sign in with Discord to access the controls available to your server.</SectionDescription>
      </SectionHeader>
      <div className="relative overflow-hidden rounded-[30px] border border-white/[0.1] bg-gradient-to-br from-white/[0.075] via-white/[0.025] to-transparent p-8 sm:p-12">
        <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-white/[0.06] blur-[100px]" />
        <div className="relative max-w-2xl">
          <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-white/75"><Settings2 className="h-5 w-5" /></div>
          <h2 className="text-2xl font-semibold tracking-[-0.045em] text-white sm:text-3xl">One place for connected Cortex tools.</h2>
          <p className="mt-4 text-sm leading-7 text-white/50">Sign in with Discord to access the dashboard and manage products connected to your server. Available controls depend on the product and the features enabled for your community.</p>
          <Link href="https://dashboard.cortexhq.net" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-semibold text-black transition-transform hover:scale-[1.03]">Open dashboard <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, description }) => (
          <article key={title} className="rounded-3xl border border-white/[0.09] bg-white/[0.025] p-6 transition-colors hover:bg-white/[0.045]">
            <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-white/65"><Icon className="h-4 w-4" /></div>
            <h3 className="text-sm font-semibold text-white">{title}</h3>
            <p className="mt-2 text-xs leading-6 text-white/45">{description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
