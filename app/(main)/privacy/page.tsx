import type { Metadata } from "next";
import { Section, SectionDescription, SectionHeader, SectionLabel, SectionTitle } from "@/app/components/shared/section";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how CortexHQ handles information when you visit our website or use CortexHQ-operated community services.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    type: "website",
    siteName: "CortexHQ",
    title: "CortexHQ Privacy Policy",
    description: "How CortexHQ handles information across its website and community services.",
    url: "https://cortexhq.net/privacy",
    images: [{ url: "https://cortexhq.net/og/privacy", width: 1200, height: 630, alt: "CortexHQ Privacy Policy" }],
  },
  twitter: { card: "summary_large_image", title: "CortexHQ Privacy Policy", description: "How CortexHQ handles information across its website and community services.", images: ["https://cortexhq.net/og/privacy"] },
  robots: { index: true, follow: true },
};

const sections = [
  {
    title: "1. Scope",
    paragraphs: [
      "This policy explains how CortexHQ handles information in connection with the CortexHQ website, our official Discord community, and services or features operated directly by CortexHQ as an organization.",
      "This is the general CortexHQ policy. It does not replace or describe separate privacy notices that may apply to independently operated products, third-party platforms, or external services linked from our website.",
    ],
  },
  {
    title: "2. Information we may receive",
    paragraphs: [
      "Depending on how you interact with CortexHQ, we may receive information you choose to provide, such as messages sent to our support channels, application or contact details, and information you submit through website forms.",
      "When you use account or community features, we may process basic account identifiers and profile information made available by the platform you use, such as a Discord user ID, username, display name, or avatar.",
      "Our website infrastructure may automatically process technical information such as IP address, browser and device details, requested pages, timestamps, and security or diagnostic logs. Infrastructure and analytics providers may collect information through their own technologies when enabled.",
    ],
  },
  {
    title: "3. How we use information",
    paragraphs: [
      "We use relevant information to operate and secure CortexHQ, respond to support requests, review team applications, communicate service announcements, prevent abuse, troubleshoot errors, and improve the reliability and usability of our website and community.",
      "We do not use information for purposes unrelated to the interaction without an appropriate basis or notice.",
    ],
  },
  {
    title: "4. Sharing and service providers",
    paragraphs: [
      "We may make information available to providers that help us host, secure, operate, or measure the performance of CortexHQ, and to platform providers when needed to deliver a feature you choose to use.",
      "We may also disclose information where reasonably necessary to comply with applicable law, respond to valid legal requests, protect users, or address security and abuse incidents. We do not sell personal information.",
    ],
  },
  {
    title: "5. Retention and security",
    paragraphs: [
      "We retain information only for as long as reasonably needed for the purposes described in this policy, including operational, security, dispute-resolution, and legal requirements. Retention periods vary by information type and system.",
      "We use reasonable technical and organizational safeguards designed to protect information. No website, transmission, or storage system can be guaranteed to be completely secure.",
    ],
  },
  {
    title: "6. Your choices",
    paragraphs: [
      "You can choose what information to provide, avoid optional interactions, and manage permissions through the third-party platforms you use to access CortexHQ. You may contact us to ask about personal information we hold or request correction or deletion where applicable.",
      "Some information may need to be retained for security, legal, or legitimate operational reasons. Requests involving information held by Discord, hosting providers, or other third parties may need to be directed to those providers.",
    ],
  },
  {
    title: "7. Children",
    paragraphs: [
      "CortexHQ's public website and community are not intended to knowingly collect personal information from children in violation of applicable law. If you believe a child has provided personal information to us, contact us so we can review the situation.",
    ],
  },
  {
    title: "8. Changes and contact",
    paragraphs: [
      "We may update this policy as CortexHQ's website or operations change. The current version will be published on this page with an updated effective date.",
      "For privacy questions or requests, contact the CortexHQ team through our official Discord community at https://cortexhq.net/discord.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <Section className="pt-36">
      <SectionHeader>
        <SectionLabel>Legal</SectionLabel>
        <SectionTitle>CortexHQ Privacy Policy</SectionTitle>
        <SectionDescription>
          This policy covers CortexHQ as an organization and the information connected with our website and official community — not the separate privacy policies of individual products.
        </SectionDescription>
      </SectionHeader>
      <div className="mx-auto mt-12 max-w-3xl space-y-10">
        <p className="text-xs text-white/35">Effective date: December 30, 2026</p>
        {sections.map((section) => (
          <section key={section.title} className="space-y-3">
            <h2 className="text-lg font-semibold tracking-tight text-white">{section.title}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph} className="text-sm leading-8 text-white/60">{paragraph}</p>)}
          </section>
        ))}
      </div>
    </Section>
  );
}
