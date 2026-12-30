import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/app/components/ui";

const columns = [
  { title: "Explore", links: [{ label: "Home", href: "/" }, { label: "Bots", href: "/#bots" }, { label: "Projects", href: "/#services" }, { label: "Team", href: "/team" }] },
  { title: "Resources", links: [{ label: "Support", href: "/support" }, { label: "Privacy", href: "https://dashboard.cortexhq.net/privacy" }, { label: "Terms", href: "https://dashboard.cortexhq.net/terms" }] },
  { title: "Connect", links: [{ label: "Discord", href: "/discord" }, { label: "GitHub", href: "https://github.com/SEJED-DEV" }, { label: "Dashboard", href: "https://dashboard.cortexhq.net" }] },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08]">
      <Container className="py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <img src="/assets/logo.png" alt="" className="h-7 w-auto" />
              <span className="text-base font-semibold tracking-[-0.04em] text-white">cortex<span className="text-white/40">hq</span></span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-7 text-white/45">Tools, infrastructure, and experiences for communities that want to do more.</p>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/35">{column.title}</h3>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.href === "/support" ? (
                      <a href={link.href} className="text-sm text-white/60 transition-colors hover:text-white">{link.label}</a>
                    ) : (
                      <Link href={link.href} className="text-sm text-white/60 transition-colors hover:text-white">{link.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/[0.08] pt-6 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Cortex HQ. All rights reserved.</span>
          <Link href="/discord" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">Built for communities <ArrowUpRight className="h-3 w-3" /></Link>
        </div>
      </Container>
    </footer>
  );
}
