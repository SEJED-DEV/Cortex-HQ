"use client";

import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { motion } from "framer-motion";
import { Section, SectionDescription, SectionHeader, SectionLabel, SectionTitle } from "@/app/components/shared/section";

export function ServicesSection() {
  return (
    <Section id="services">
      <SectionHeader>
        <SectionLabel>Beyond the products</SectionLabel>
        <SectionTitle>Built in the open.</SectionTitle>
        <SectionDescription>Explore the work, experiments, and tools coming from the Cortex HQ ecosystem.</SectionDescription>
      </SectionHeader>

      <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative overflow-hidden rounded-[30px] border border-white/[0.1] bg-gradient-to-br from-white/[0.075] via-white/[0.025] to-transparent p-8 sm:p-12">
        <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-white/[0.06] blur-[90px]" />
        <div className="relative max-w-2xl">
          <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-white/80"><Github className="h-5 w-5" /></div>
          <h3 className="text-2xl font-semibold tracking-[-0.04em] text-white sm:text-3xl">A growing collection of ideas.</h3>
          <p className="mt-4 max-w-xl text-sm leading-7 text-white/50">We are refreshing the public project catalogue. Until the verified project directory is connected, browse the organization directly for current repositories and source code.</p>
          <Link href="https://github.com/SEJED-DEV" target="_blank" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-semibold text-black transition-transform hover:scale-[1.03]">Explore GitHub <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </motion.div>
    </Section>
  );
}
