import type { Metadata } from "next";
import { Section, SectionDescription, SectionHeader, SectionLabel, SectionTitle } from "@/app/components/shared/section";

export const metadata: Metadata = {
  title: "Discord Server Rules",
  description: "Read the community rules and platform requirements for the official CortexHQ Discord server.",
  alternates: { canonical: "/rules" },
  openGraph: {
    type: "website",
    siteName: "CortexHQ",
    title: "CortexHQ Discord Server Rules",
    description: "The rules and platform requirements for the official CortexHQ Discord community.",
    url: "https://cortexhq.net/rules",
    images: [{ url: "https://cortexhq.net/og/rules", width: 1200, height: 630, alt: "CortexHQ Discord Server Rules" }],
  },
  twitter: { card: "summary_large_image", title: "CortexHQ Discord Server Rules", description: "The rules for the official CortexHQ Discord community.", images: ["https://cortexhq.net/og/rules"] },
  robots: { index: true, follow: true },
};

const rules = [
  { title: "Be Respectful", description: "Treat everyone with respect and kindness. No hate speech, harassment, or personal attacks." },
  { title: "Stay On Topic", description: "Keep discussions related to the Cortex bot and server support. For casual chats, use #general-chat." },
  { title: "No Spamming", description: "Avoid spamming messages, links, or excessive emojis. Keep conversations meaningful." },
  { title: "Use Clean Language", description: "Keep it family-friendly. Profanity or inappropriate content will not be tolerated." },
  { title: "Follow Staff Instructions", description: "Listen to moderators and admins. They're here to help and maintain order." },
  { title: "No Advertising", description: "Do not promote other bots, servers, or services without permission." },
  { title: "Report Issues Properly", description: "If you encounter bugs or issues, report them in the right channel and provide as much detail as possible." },
  { title: "No Impersonation", description: "Do not impersonate staff, other members, or the bot." },
  { title: "Respect Privacy", description: "Don't share personal or private information about other members." },
  { title: "Be Patient", description: "Support might take some time. Avoid spamming for quicker responses." },
];

export default function RulesPage() {
  return (
    <Section className="pt-36">
      <SectionHeader>
        <SectionLabel>Community</SectionLabel>
        <SectionTitle>Cortex HQ — Server Rules</SectionTitle>
        <SectionDescription>
          These rules apply to our official Discord server. Help us keep the community welcoming, safe, and useful for everyone.
        </SectionDescription>
      </SectionHeader>
      <div className="mx-auto mt-12 max-w-3xl space-y-4">
        {rules.map((rule, index) => (
          <section key={rule.title} className="flex gap-5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6">
            <span className="pt-0.5 font-mono text-sm text-white/30">{String(index + 1).padStart(2, "0")}</span>
            <div className="space-y-2">
              <h2 className="text-base font-semibold text-white">{rule.title}</h2>
              <p className="text-sm leading-7 text-white/55">{rule.description}</p>
            </div>
          </section>
        ))}

        <section className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-7">
          <h2 className="text-base font-semibold text-white">Platform &amp; Legal Requirements</h2>
          <p className="mt-3 text-sm leading-7 text-white/60">
            By joining or participating in the CortexHQ Discord community, you agree to follow these community rules, the CortexHQ Terms of Service, and Discord's applicable terms and policies. You are responsible for reading the policies that apply to your use of each platform.
          </p>
          <p className="mt-3 text-sm leading-7 text-white/60">
            Our Privacy Policy explains how CortexHQ handles information. Please read it so you understand how information may be collected, used, and shared when interacting with our website and official community.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm">
            <a href="/terms" className="text-white underline decoration-white/30 underline-offset-4 transition hover:decoration-white">CortexHQ Terms of Service</a>
            <a href="/privacy" className="text-white underline decoration-white/30 underline-offset-4 transition hover:decoration-white">CortexHQ Privacy Policy</a>
            <a href="https://discord.com/terms" target="_blank" rel="noopener noreferrer" className="text-white underline decoration-white/30 underline-offset-4 transition hover:decoration-white">Discord Terms of Service</a>
            <a href="https://discord.com/guidelines" target="_blank" rel="noopener noreferrer" className="text-white underline decoration-white/30 underline-offset-4 transition hover:decoration-white">Discord Community Guidelines</a>
            <a href="https://discord.com/privacy" target="_blank" rel="noopener noreferrer" className="text-white underline decoration-white/30 underline-offset-4 transition hover:decoration-white">Discord Privacy Policy</a>
          </div>
        </section>

        <div className="rounded-2xl border border-white/[0.12] bg-white/[0.04] p-6">
          <p className="text-sm leading-7 text-white/70">
            Breaking these rules may result in a warning, mute, or ban, depending on the situation.
          </p>
        </div>
      </div>
    </Section>
  );
}
