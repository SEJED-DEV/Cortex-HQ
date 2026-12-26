import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Review the terms governing access to Cortex HQ websites, products, and services.",
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  redirect("https://dashboard.cortexhq.net/terms");
}
