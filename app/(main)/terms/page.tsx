import type { Metadata } from "next";
import { Section, SectionDescription, SectionHeader, SectionLabel, SectionTitle } from "@/app/components/shared/section";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms that apply when accessing the CortexHQ website and official CortexHQ community.",
  alternates: { canonical: "/terms" },
  openGraph: {
    type: "website",
    siteName: "CortexHQ",
    title: "CortexHQ Terms of Service",
    description: "Terms for using the CortexHQ website and official community.",
    url: "https://cortexhq.net/terms",
    images: [{ url: "https://cortexhq.net/og/terms", width: 1200, height: 630, alt: "CortexHQ Terms of Service" }],
  },
  twitter: { card: "summary_large_image", title: "CortexHQ Terms of Service", description: "Terms for using the CortexHQ website and official community.", images: ["https://cortexhq.net/og/terms"] },
  robots: { index: true, follow: true },
};

const sections = [
  {
    title: "1. About these terms",
    paragraphs: [
      "These Terms of Service govern your access to and use of the CortexHQ website, its public pages, and the official CortexHQ community spaces operated by CortexHQ.",
      "These are organization-level terms. They do not replace separate terms, licenses, or policies that may govern an individual CortexHQ product, third-party service, or external platform. If a separate agreement applies to a particular service, that agreement governs that service.",
    ],
  },
  {
    title: "2. Acceptable use",
    paragraphs: [
      "You agree to use CortexHQ lawfully and respectfully. You must not attempt to disrupt, damage, overload, probe, or gain unauthorized access to our website, systems, accounts, or community spaces.",
      "You must not use our services to distribute malware, conduct fraud, harass others, violate another person's rights, or interfere with other users' access. You are responsible for activity carried out through accounts or credentials under your control.",
    ],
  },
  {
    title: "3. Community conduct",
    paragraphs: [
      "Participation in the official CortexHQ Discord community is also subject to the published community rules at /rules and the applicable Discord terms and policies.",
      "CortexHQ moderators may remove content, restrict access, or take other reasonable moderation action when needed to protect the community or enforce its rules.",
    ],
  },
  {
    title: "4. Intellectual property",
    paragraphs: [
      "Unless otherwise stated, the CortexHQ name, branding, website design, and original website content are owned by or used with permission by CortexHQ. These terms do not grant you ownership of those materials.",
      "You may link to public CortexHQ pages and refer to CortexHQ accurately. You may not falsely imply endorsement, impersonate CortexHQ, or reproduce protected materials in a misleading or unauthorized way.",
    ],
  },
  {
    title: "5. Third-party services and links",
    paragraphs: [
      "The website may link to or rely on services operated by third parties, including Discord and infrastructure providers. Those services are controlled by their respective operators and are subject to their own terms and privacy practices.",
      "CortexHQ is not responsible for the availability, content, or policies of third-party services. A link does not by itself mean CortexHQ endorses every product or statement on that service.",
    ],
  },
  {
    title: "6. Availability and changes",
    paragraphs: [
      "We aim to keep the website available and accurate, but we do not guarantee uninterrupted access, error-free operation, or that every page or feature will remain available. We may modify, suspend, or discontinue parts of the website when reasonably necessary.",
      "We may update these terms from time to time. The current version will be published on this page with an updated effective date. Continued use after an update means you accept the updated terms to the extent permitted by applicable law.",
    ],
  },
  {
    title: "7. Disclaimers and liability",
    paragraphs: [
      "The website and its general information are provided on an “as is” and “as available” basis, to the extent permitted by applicable law. Nothing in these terms excludes rights or remedies that cannot legally be excluded.",
      "To the extent permitted by applicable law, CortexHQ is not liable for indirect, incidental, special, or consequential loss arising from use of, or inability to use, the website. This section does not limit liability where such limitation is prohibited by law.",
    ],
  },
  {
    title: "8. Suspension and termination",
    paragraphs: [
      "We may restrict or end access to website or community features where we reasonably believe these terms, community rules, or applicable law have been violated, or where action is needed to protect users, systems, or the service.",
    ],
  },
  {
    title: "9. Contact",
    paragraphs: [
      "Questions about these terms can be directed to the CortexHQ team through our official Discord community at https://cortexhq.net/discord.",
    ],
  },
];

export default function TermsPage() {
  return (
    <Section className="pt-36">
      <SectionHeader>
        <SectionLabel>Legal</SectionLabel>
        <SectionTitle>CortexHQ Terms of Service</SectionTitle>
        <SectionDescription>
          These terms apply to CortexHQ's website and official community as an organization. Individual products and third-party platforms may have their own separate terms.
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
