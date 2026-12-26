"use client";

import Link from "next/link";
import { ArrowLeft, RefreshCw } from "lucide-react";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#050505] px-6 py-16 text-white">
      <div className="w-full max-w-4xl text-center">
        <img src="/brand/cortexhq-error-banner.jpg" alt="CortexHQ error page banner" className="mb-10 w-full rounded-2xl border border-white/10" />
        <p className="font-mono text-xs tracking-[0.28em] text-white/35">CORTEXHQ / ERROR</p>
        <h1 className="mt-5 text-3xl font-semibold tracking-tight">Something went wrong.</h1>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-white/50">The page could not be loaded as expected. You can try again or return to the CortexHQ homepage.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button onClick={() => reset()} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black"><RefreshCw className="h-4 w-4" /> Try again</button>
          <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm text-white/75"><ArrowLeft className="h-4 w-4" /> Back home</Link>
        </div>
      </div>
    </main>
  );
}
