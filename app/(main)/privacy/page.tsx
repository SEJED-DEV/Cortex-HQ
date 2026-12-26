import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read the Cortex HQ privacy policy and learn how information is handled across our services.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  redirect("https://dashboard.cortexhq.net/privacy");
}
