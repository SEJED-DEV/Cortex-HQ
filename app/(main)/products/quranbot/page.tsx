import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Clock3, Radio, ShieldCheck } from "lucide-react";
import { Section, SectionDescription, SectionHeader, SectionLabel, SectionTitle } from "@/app/components/shared/section";
import { JsonLd } from "@/app/components/seo/json-ld";

const description = "QuranBot is a Discord experience for Quran listening and Islamic reminders, with live Quran radio, Azkar reminders, prayer times, and role-based controls.";
const features = [
  { icon: Radio, title: "Live Quran radio", text: "Bring Quran listening into your Discord community through the QuranBot radio experience." },
  { icon: BookOpen, title: "Azkar reminders", text: "Provide reminders for Azkar as part of your community's server experience." },
  { icon: Clock3, title: "Prayer times", text: "Make prayer-time information available to members through the bot." },
  { icon: ShieldCheck, title: "Role-based controls", text: "Use role-based controls to tailor access and configuration for your Discord server." },
];
const faq = [
  { q: "What is QuranBot?", a: "QuranBot is a Discord experience focused on Quran listening and useful Islamic reminders for online communities." },
  { q: "What features does QuranBot include?", a: "The listed features include live Quran radio, Azkar reminders, prayer times, and role-based controls." },
  { q: "Where can I find QuranBot?", a: "Visit the official QuranBot website at quranbot.cortexhq.net for product information and access." },
];
const softwareSchema = { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "QuranBot", applicationCategory: "LifestyleApplication", operatingSystem: "Discord", description, url: "https://cortexhq.net/products/quranbot", publisher: { "@id": "https://cortexhq.net/#organization" } };
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://cortexhq.net/" },
    { "@type": "ListItem", position: 2, name: "Products", item: "https://cortexhq.net/#bots" },
    { "@type": "ListItem", position: 3, name: "QuranBot" },
  ],
};
const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) };

export const metadata: Metadata = {
  title: "QuranBot | Quran Listening & Islamic Reminders on Discord",
  description,
  alternates: { canonical: "/products/quranbot" },
  openGraph: { title: "QuranBot | Quran Listening and Reminders on Discord", description, url: "/products/quranbot", images: [{ url: "/og/quranbot", width: 1200, height: 630, alt: "QuranBot for Discord communities" }] },
  twitter: { card: "summary_large_image", title: "QuranBot | Quran Listening and Reminders", description, images: ["/og/quranbot"] },
};

export default function QuranBotPage() {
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
            <li aria-current="page" className="text-white/70">QuranBot</li>
          </ol>
        </nav>
        <SectionHeader>
          <SectionLabel>Discord bot · CortexHQ</SectionLabel>
          <SectionTitle>QuranBot for your Discord community.</SectionTitle>
          <SectionDescription>{description} QuranBot brings these features into the spaces where your community already connects.</SectionDescription>
        </SectionHeader>
        <div className="grid gap-4 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-3xl border border-white/[0.09] bg-white/[0.025] p-7"><div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-white/70"><Icon className="h-5 w-5" /></div><h2 className="text-base font-semibold text-white">{title}</h2><p className="mt-2 text-sm leading-7 text-white/50">{text}</p></article>)}
        </div>
        <div className="mt-10 rounded-3xl border border-white/[0.1] bg-gradient-to-br from-white/[0.07] to-transparent p-8 sm:p-10">
          <h2 className="text-2xl font-semibold text-white">Explore QuranBot</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/50">Visit the official QuranBot website for current product information, access, and setup details.</p>
          <Link href="https://quranbot.cortexhq.net" target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black">Visit QuranBot <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-16">
          <h2 className="text-2xl font-semibold text-white">QuranBot questions</h2>
          <div className="mt-6 space-y-3">{faq.map((item) => <details key={item.q} className="rounded-2xl border border-white/[0.09] bg-white/[0.025] p-5"><summary className="cursor-pointer text-sm font-semibold text-white">{item.q}</summary><p className="mt-3 text-sm leading-7 text-white/50">{item.a}</p></details>)}</div>
        </div>
      </Section>
    </>
  );
}
