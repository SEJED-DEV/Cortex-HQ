"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Bots", href: "/#bots" },
  { label: "Projects", href: "/#services" },
  { label: "Team", href: "/team" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div className={`mx-auto flex h-[58px] max-w-6xl items-center justify-between rounded-full border px-3 pl-5 transition-all duration-300 sm:pl-6 ${scrolled ? "border-white/15 bg-black/75 shadow-[0_12px_45px_rgba(0,0,0,.35)] backdrop-blur-2xl" : "border-white/10 bg-black/45 backdrop-blur-xl"}`}>
        <Link href="/" className="flex items-center gap-2.5" aria-label="Cortex HQ home">
          <img src="/assets/logo.png" alt="" className="h-7 w-auto" />
          <span className="text-[15px] font-semibold tracking-[-0.04em] text-white">cortex<span className="text-white/45">hq</span></span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link key={link.label} href={link.href} className="rounded-full px-4 py-2 text-[13px] text-white/60 transition-colors hover:bg-white/[0.07] hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link href="/discord" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[12px] font-semibold text-black transition-transform hover:scale-[1.03]">
            Join Discord <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <button onClick={() => setMobileOpen((value) => !value)} className="rounded-full p-2 text-white md:hidden" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen}>
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mx-auto mt-2 max-w-6xl rounded-3xl border border-white/10 bg-black/90 p-3 shadow-2xl backdrop-blur-2xl md:hidden" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link key={link.label} href={link.href} onClick={() => setMobileOpen(false)} className="block rounded-2xl px-4 py-3 text-sm text-white/75 hover:bg-white/[0.07] hover:text-white">{link.label}</Link>
            ))}
            <Link href="/discord" onClick={() => setMobileOpen(false)} className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-black">Join Discord <ArrowUpRight className="h-4 w-4" /></Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
