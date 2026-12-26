"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "@/app/components/ui";

export function Hero() {
  return (
    <section className="relative flex min-h-[92svh] items-center overflow-hidden pt-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[12%] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-white/[0.055] blur-[150px]" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[var(--color-bg)] to-transparent" />
        <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)", backgroundSize: "72px 72px", maskImage: "linear-gradient(to bottom, black, transparent 85%)" }} />
      </div>

      <Container className="relative z-10 w-full py-24 md:py-32">
        <motion.div initial={{ opacity: 0, y: 24, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.9, ease: [0.2, 0.75, 0.25, 1] }} className="mx-auto max-w-5xl text-center">
          <div className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.045] px-4 py-2 text-[11px] font-medium tracking-[0.12em] text-white/55 backdrop-blur-xl">
            <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
            A connected ecosystem by Cortex HQ
          </div>
          <h1 className="text-balance text-5xl font-semibold leading-[0.98] tracking-[-0.065em] text-white sm:text-7xl lg:text-[6.6rem]">
            Build better
            <span className="block text-white/45">communities.</span>
          </h1>
          <p className="mx-auto mt-8 max-w-xl text-base leading-8 text-white/50 sm:text-lg">
            Thoughtful Discord tools and digital infrastructure, designed to make running your community feel effortless.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/#bots" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-black transition-transform hover:scale-[1.03]">
              Explore the ecosystem <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link href="/discord" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.035] px-6 text-sm font-medium text-white/80 backdrop-blur-xl transition-colors hover:bg-white/[0.09]">
              Join our Discord
            </Link>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1 }} className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-white/30 md:flex">
          <ArrowDown className="h-3.5 w-3.5" /> Scroll to explore
        </motion.div>
      </Container>
    </section>
  );
}
