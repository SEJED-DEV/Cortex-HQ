"use client";

import Link from "next/link";
import { ArrowUpRight, BookOpen, Bot, Code2, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { Section, SectionDescription, SectionHeader, SectionLabel, SectionTitle } from "@/app/components/shared/section";

const products = [
  {
    name: "Cortex Bot", status: "Active",
    description: "An all-in-one Discord bot for moderation, community management, music, tickets, engagement, and everyday server operations.",
    features: ["Moderation and automod", "Music and entertainment", "Tickets and community tools", "Dashboard controls"],
    icon: Bot, href: "https://discord.com/oauth2/authorize?client_id=1481721720099569848",
    website: "https://dashboard.cortexhq.net", details: "/products/cortex-bot",
    legal: [{ label: "Privacy", href: "https://dashboard.cortexhq.net/privacy" }, { label: "Terms", href: "https://dashboard.cortexhq.net/terms" }],
  },
  {
    name: "QuranBot", status: "Active",
    description: "A Discord experience centered on Quran listening and useful Islamic reminders for your community.",
    features: ["Live Quran radio", "Azkar reminders", "Prayer times", "Role-based controls"],
    icon: BookOpen, href: "https://quranbot.cortexhq.net", website: "https://quranbot.cortexhq.net", details: "/products/quranbot",
    legal: [{ label: "Privacy", href: "https://quranbot.cortexhq.net/site/privacy" }, { label: "Terms", href: "https://quranbot.cortexhq.net/site/terms" }],
  },
];

export function BotsSection() {
  return (
    <Section id="bots">
      <SectionHeader>
        <SectionLabel>The ecosystem</SectionLabel>
        <SectionTitle>Purpose-built Discord tools.</SectionTitle>
        <SectionDescription>Explore CortexHQ products for server moderation, community management, Quran listening, and reminders.</SectionDescription>
      </SectionHeader>
      <div className="grid gap-5 lg:grid-cols-2">
        {products.map((product, index) => {
          const Icon = product.icon;
          return (
            <motion.article key={product.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-70px" }} transition={{ duration: 0.65, delay: index * 0.08 }} className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-white/[0.1] bg-gradient-to-b from-white/[0.075] to-white/[0.025] p-7 shadow-[0_20px_80px_rgba(0,0,0,.18)] backdrop-blur-xl transition-colors hover:border-white/20 sm:p-9">
              <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-white/[0.045] blur-3xl transition-opacity group-hover:bg-white/[0.08]" />
              <div className="relative flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.07] text-white"><Icon className="h-5 w-5" /></div>
                <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.15em] text-white/45">{product.status}</span>
              </div>
              <div className="relative mt-9">
                <h3 className="text-2xl font-semibold tracking-[-0.04em] text-white">{product.name}</h3>
                <p className="mt-3 max-w-lg text-sm leading-7 text-white/50">{product.description}</p>
              </div>
              <ul className="relative mt-7 grid gap-3 sm:grid-cols-2">
                {product.features.map((feature) => <li key={feature} className="flex items-center gap-2.5 text-xs text-white/65"><span className="h-1 w-1 rounded-full bg-white/70" />{feature}</li>)}
              </ul>
              <div className="relative mt-auto flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-7">
                <Link href={product.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-black transition-transform hover:scale-[1.03]">{product.name === "Cortex Bot" ? "Add to Discord" : "Visit QuranBot"} <ArrowUpRight className="h-3.5 w-3.5" /></Link>
                <Link href={product.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-xs text-white/70 transition-colors hover:bg-white/[0.07]">Website <ExternalLink className="h-3 w-3" /></Link>
                <Link href={product.details} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-xs text-white/70 transition-colors hover:bg-white/[0.07]">Product details <ArrowUpRight className="h-3 w-3" /></Link>
                <div className="ml-auto flex gap-3">{product.legal.map((item) => <Link key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className="text-[11px] text-white/35 transition-colors hover:text-white/75">{item.label}</Link>)}</div>
              </div>
            </motion.article>
          );
        })}
      </div>
      <div className="mt-6 flex flex-col justify-between gap-4 rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 sm:flex-row sm:items-center sm:p-7">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-white/60"><Code2 className="h-4 w-4" /></div>
          <div>
            <h3 className="text-sm font-semibold text-white">Cortex ModMail <span className="ml-2 text-[10px] font-medium uppercase tracking-[0.12em] text-white/35">Discontinued</span></h3>
            <p className="mt-1 max-w-2xl text-xs leading-6 text-white/40">The bot service has been shut down. The published single-server legacy version is archived, but support remains available for that release.</p>
          </div>
        </div>
        <Link href="https://github.com/SEJED-DEV/Discord-ModMail-Bot" target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-2 text-xs text-white/65 transition-colors hover:text-white">View source <ArrowUpRight className="h-3.5 w-3.5" /></Link>
      </div>
    </Section>
  );
}
