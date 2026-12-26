import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/app/components/ui";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you requested could not be found. Return to the Cortex HQ homepage or contact support.",
  robots: { index: false, follow: true },
  openGraph: {
    title: "Page Not Found | Cortex HQ",
    description: "The page you requested could not be found.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Page Not Found | Cortex HQ",
    description: "The page you requested could not be found.",
  },
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-[85svh] items-center justify-center overflow-hidden pt-20">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.045] blur-[140px]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.025]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)", backgroundSize: "64px 64px" }} />
      <Container className="relative z-10 text-center">
        <div className="mx-auto max-w-2xl">
          <p className="font-mono text-xs tracking-[0.28em] text-white/35">ERROR / 404</p>
          <h1 className="mt-5 text-[clamp(7rem,24vw,15rem)] font-semibold leading-[.8] tracking-[-0.09em] text-white">404</h1>
          <h2 className="mt-10 text-2xl font-semibold tracking-[-0.04em] text-white">This page isn’t here.</h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-white/45">The link may be outdated, or the page may have moved. Let’s get you back to the right place.</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-black transition-transform hover:scale-[1.03]"><ArrowLeft className="h-4 w-4" /> Back home</Link>
            <Link href="/discord" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.035] px-5 text-sm text-white/75 backdrop-blur-xl transition-colors hover:bg-white/[0.08]">Contact support <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </Container>
    </main>
  );
}
