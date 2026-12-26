import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Music2, ShieldCheck, Ticket, Users } from "lucide-react";
import { Section, SectionDescription, SectionHeader, SectionLabel, SectionTitle } from "@/app/components/shared/section";
import { JsonLd } from "@/app/components/seo/json-ld";

const description = "Cortex Bot is a Discord bot for moderation, automod, music, tickets, and community management, with dashboard controls for connected servers.";
const features = [
  { icon: ShieldCheck, title: "Moderation and automod", text: "Tools to help moderators manage server rules and respond to unwanted activity." },
  { icon: Music2, title: "Music and entertainment", text: "Music features that add listening and entertainment options to your Discord server." },
  { icon: Ticket, title: "Tickets and support", text: "Community support workflows that give members a structured way to contact your team." },
  { icon: Users, title: "Community management", text: "Useful server tools and controls for the day-to-day work of running a Discord community." },
];
const faq = [
  { q: "What is Cortex Bot?", a: "Cortex Bot is a Discord bot that brings moderation, automod, music, ticketing, and community management features together for server owners and moderators." },
  { q: "How do I add Cortex Bot to my Discord server?", a: "Use the Add to Discord link on this page, choose a server where you have permission to manage integrations, and review the requested permissions before authorizing." },
  { q: "How do I configure Cortex Bot?", a: "Open the Cortex dashboard and sign in with Discord. Available configuration options depend on the features enabled for your server." },
];
const softwareSchema = { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Cortex Bot", applicationCategory: "CommunicationApplication", operatingSystem: "Discord", description, url: "https://cortexhq.net/products/cortex-bot", publisher: { "@id": "https://cortexhq.net/#organization" } };
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://cortexhq.net/" },
    { "@type": "ListItem", position: 2, name: "Products", item: "https://cortexhq.net/#bots" },
    { "@type": "ListItem", position: 3, name: "Cortex Bot" },
  ],
};
const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) };

export const metadata: Metadata = {
  title: "Cortex Bot | Discord Moderation & Community Management",
  description,
  alternates: { canonical: "/products/cortex-bot" },
  openGraph: { title: "Cortex Bot | Discord Moderation & Community Tools", description, url: "/products/cortex-bot", images: [{ url: "/og/cortex-bot", width: 1200, height: 630, alt: "Cortex Bot for Discord communities" }] },
  twitter: { card: "summary_large_image", title: "Cortex Bot | Discord Moderation & Community Tools", description, images: ["/og/cortex-bot"] },
};

export default function CortexBotPage() {
  return (
    <>
      <JsonLd data={softwareSchema} /><JsonLd data={faqSchema} /><JsonLd data={breadcrumbSchema} />
      <Section className="pt-36">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs text-white/40">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/#bots">Products</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-white/70">Cortex Bot</li>
          </ol>
        </nav>
        <SectionHeader>
          <SectionLabel>Discord bot · CortexHQ</SectionLabel>
          <SectionTitle>Cortex Bot for Discord communities.</SectionTitle>
          <SectionDescription>{description} It brings practical server tools together while leaving configuration in the hands of each community.</SectionDescription>
        </SectionHeader>
        <div className="grid gap-4 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-3xl border border-white/[0.09] bg-white/[0.025] p-7"><div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-white/70"><Icon className="h-5 w-5" /></div><h2 className="text-base font-semibold text-white">{title}</h2><p className="mt-2 text-sm leading-7 text-white/50">{text}</p></article>)}
        </div>
        <div className="mt-10 rounded-3xl border border-white/[0.1] bg-gradient-to-br from-white/[0.07] to-transparent p-8 sm:p-10">
          <h2 className="text-2xl font-semibold text-white">Set up Cortex Bot</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/50">Add the bot to your Discord server, then use the Cortex dashboard to manage the configuration options available to your community.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="https://discord.com/oauth2/authorize?client_id=1481721720099569848" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black">Add to Discord <ArrowUpRight className="h-4 w-4" /></Link>
            <Link href="https://dashboard.cortexhq.net" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm text-white/75">Open dashboard <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </div>
        <div className="mt-16">
          <h2 className="text-2xl font-semibold text-white">Cortex Bot questions</h2>
          <div className="mt-6 space-y-3">{faq.map((item) => <details key={item.q} className="rounded-2xl border border-white/[0.09] bg-white/[0.025] p-5"><summary className="cursor-pointer text-sm font-semibold text-white">{item.q}</summary><p className="mt-3 text-sm leading-7 text-white/50">{item.a}</p></details>)}</div>
        </div>
      </Section>
    </>
  );
}
