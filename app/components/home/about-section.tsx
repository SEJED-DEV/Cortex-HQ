"use client";

import { ArrowUpRight, ShieldCheck, Music2, Ticket, Sparkles, Users, Settings2 } from "lucide-react";
import { motion } from "framer-motion";
import { Section, SectionDescription, SectionHeader, SectionLabel, SectionTitle } from "@/app/components/shared/section";

const capabilities = [
  { icon: ShieldCheck, title: "Community tools", description: "Practical tools that help keep communities organized, safe, and welcoming." },
  { icon: Music2, title: "Experiences", description: "Bring useful and entertaining experiences directly into your Discord server." },
  { icon: Ticket, title: "Support workflows", description: "Give members a clear way to ask for help and give staff the tools to respond." },
  { icon: Settings2, title: "Control", description: "Configure products around the needs and rules of each community." },
];

const steps = [
  { number: "01", title: "Choose your tools", description: "Explore the Cortex HQ ecosystem and find what fits your community." },
  { number: "02", title: "Connect your server", description: "Invite a product and complete its setup in a few simple steps." },
  { number: "03", title: "Make it yours", description: "Adjust the settings and workflows to match how your community works." },
];

export function AboutSection() {
  return (
    <Section>
      <SectionHeader>
        <SectionLabel>What we do</SectionLabel>
        <SectionTitle>Technology should feel simple.</SectionTitle>
        <SectionDescription>We build connected tools that take friction out of managing online communities.</SectionDescription>
      </SectionHeader>

      <div className="grid gap-4 sm:grid-cols-2">
        {capabilities.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div key={item.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06, duration: 0.55 }} className="rounded-3xl border border-white/[0.09] bg-white/[0.025] p-6 transition-colors hover:bg-white/[0.045] sm:p-7">
              <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-white/75"><Icon className="h-5 w-5" /></div>
              <h3 className="text-base font-semibold tracking-tight text-white">{item.title}</h3>
              <p className="mt-2 max-w-sm text-sm leading-7 text-white/45">{item.description}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-24">
        <div className="mb-10 max-w-xl">
          <SectionLabel>Getting started</SectionLabel>
          <h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-white sm:text-3xl">From setup to up and running.</h3>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div key={step.number} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07, duration: 0.55 }} className="relative rounded-3xl border border-white/[0.09] bg-gradient-to-b from-white/[0.055] to-transparent p-6 sm:p-7">
              <span className="font-mono text-xs tracking-widest text-white/35">{step.number}</span>
              <h4 className="mt-8 text-lg font-semibold text-white">{step.title}</h4>
              <p className="mt-2 text-sm leading-7 text-white/45">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
