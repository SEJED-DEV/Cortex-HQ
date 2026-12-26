import Link from "next/link";
import { ArrowUpRight, Bot, ChartNoAxesCombined, MessageSquare, Settings2, ShieldCheck, Users } from "lucide-react";
import { motion } from "framer-motion";
import { Section, SectionDescription, SectionHeader, SectionLabel, SectionTitle } from "@/app/components/shared/section";

const features = [
  { icon: Bot, title: "Bot management", description: "Manage the Cortex products connected to your Discord communities." },
  { icon: ShieldCheck, title: "Moderation", description: "Keep moderation tools and community controls in one place." },
  { icon: Users, title: "Server settings", description: "Configure the experience around the needs of each server." },
  { icon: MessageSquare, title: "Support tools", description: "Access the tools designed to help your team support members." },
  { icon: ChartNoAxesCombined, title: "Insights", description: "Review the information made available by your connected products." },
  { icon: Settings2, title: "Configuration", description: "Adjust product settings through a focused control surface." },
];

export default function DashboardPage() {
  return (
    <Section className="pt-36">
      <SectionHeader>
        <SectionLabel>Control center</SectionLabel>
        <SectionTitle>Everything in its place.</SectionTitle>
        <SectionDescription>
          The Cortex HQ dashboard brings the controls for your connected community tools together in one workspace.
        </SectionDescription>
      </SectionHeader>

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative overflow-hidden rounded-[30px] border border-white/[0.1] bg-gradient-to-br from-white/[0.075] via-white/[0.025] to-transparent p-8 sm:p-12">
        <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-white/[0.06] blur-[100px]" />
        <div className="relative max-w-2xl">
          <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-white/75"><Settings2 className="h-5 w-5" /></div>
          <h2 className="text-2xl font-semibold tracking-[-0.045em] text-white sm:text-3xl">A clearer way to manage your setup.</h2>
          <p className="mt-4 text-sm leading-7 text-white/50">Sign in with Discord to access the dashboard and manage the products available to your server. Availability depends on the features enabled for each product.</p>
          <Link href="https://dashboard.cortexhq.net" target="_blank" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-semibold text-black transition-transform hover:scale-[1.03]">Open dashboard <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </motion.div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.article key={feature.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05, duration: 0.5 }} className="rounded-3xl border border-white/[0.09] bg-white/[0.025] p-6 transition-colors hover:bg-white/[0.045]">
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-white/65"><Icon className="h-4 w-4" /></div>
              <h3 className="text-sm font-semibold text-white">{feature.title}</h3>
              <p className="mt-2 text-xs leading-6 text-white/45">{feature.description}</p>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}
