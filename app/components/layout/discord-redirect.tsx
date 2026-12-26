"use client";

import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";

export function DiscordRedirect() {
  useEffect(() => {
    const timer = window.setTimeout(() => window.location.replace("https://discord.gg/tzejFdV96j"), 450);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#050505] px-6 text-center text-white">
      <div className="max-w-md">
        <img src="/og/discord.png" alt="Cortex HQ Discord community" className="mb-8 w-full rounded-2xl border border-white/10" />
        <p className="text-xs font-medium uppercase tracking-[.25em] text-white/40">Cortex HQ Community</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">Taking you to Discord.</h1>
        <p className="mt-3 text-sm leading-6 text-white/50">You’re being redirected to the official Cortex HQ community.</p>
        <a href="https://discord.gg/tzejFdV96j" className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black">Continue to Discord <ArrowUpRight className="h-4 w-4" /></a>
      </div>
    </main>
  );
}
