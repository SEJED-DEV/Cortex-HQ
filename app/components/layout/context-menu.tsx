"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Copy, ExternalLink, Home, RefreshCw, X } from "lucide-react";

type MenuState = { x: number; y: number; href: string | null } | null;

export function ContextMenu() {
  const [menu, setMenu] = useState<MenuState>(null);

  useEffect(() => {
    const onContextMenu = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("input, textarea, select, [contenteditable='true'], [role='textbox']")) return;
      event.preventDefault();
      const link = target.closest("a[href]") as HTMLAnchorElement | null;
      const edge = 220;
      setMenu({
        x: Math.min(event.clientX, window.innerWidth - edge),
        y: Math.min(event.clientY, window.innerHeight - 270),
        href: link?.href ?? null,
      });
    };
    const close = () => setMenu(null);
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") close(); };
    window.addEventListener("contextmenu", onContextMenu);
    window.addEventListener("click", close);
    window.addEventListener("scroll", close, true);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("contextmenu", onContextMenu);
      window.removeEventListener("click", close);
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!menu) return null;

  const action = (callback: () => void) => (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    callback();
    setMenu(null);
  };
  const copy = (value: string) => {
    void navigator.clipboard?.writeText(value);
    setMenu(null);
  };

  return (
    <div
      role="menu"
      aria-label="Cortex quick menu"
      onClick={(event) => event.stopPropagation()}
      className="fixed z-[100] w-56 overflow-hidden rounded-2xl border border-white/15 bg-[#111]/95 p-1.5 text-white shadow-[0_20px_70px_rgba(0,0,0,.65)] backdrop-blur-2xl"
      style={{ left: menu.x, top: menu.y }}
    >
      <div className="flex items-center justify-between px-2.5 py-2">
        <span className="text-[10px] font-semibold uppercase tracking-[.2em] text-white/35">Cortex quick menu</span>
        <button onClick={() => setMenu(null)} aria-label="Close menu" className="rounded-md p-1 text-white/35 hover:bg-white/10 hover:text-white"><X className="h-3 w-3" /></button>
      </div>
      <div className="h-px bg-white/10" />
      <MenuButton icon={<ArrowLeft />} label="Go back" onClick={action(() => history.back())} />
      <MenuButton icon={<ArrowRight />} label="Go forward" onClick={action(() => history.forward())} />
      <MenuButton icon={<RefreshCw />} label="Reload page" onClick={action(() => window.location.reload())} />
      <MenuButton icon={<Home />} label="Go to homepage" onClick={action(() => { window.location.href = "/"; })} />
      <div className="my-1 h-px bg-white/10" />
      <MenuButton icon={<Copy />} label="Copy page link" onClick={action(() => copy(window.location.href))} />
      {menu.href && <>
        <MenuButton icon={<ExternalLink />} label="Open link in new tab" onClick={action(() => window.open(menu.href!, "_blank", "noopener,noreferrer"))} />
        <MenuButton icon={<Copy />} label="Copy link address" onClick={action(() => copy(menu.href!))} />
      </>}
      <div className="px-2.5 pb-1 pt-2 text-[9px] tracking-wide text-white/25">CORTEX HQ · QUICK ACTIONS</div>
    </div>
  );
}

function MenuButton({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: (event: React.MouseEvent<HTMLButtonElement>) => void }) {
  return (
    <button type="button" role="menuitem" onClick={onClick} className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left text-xs text-white/75 transition-colors hover:bg-white/[.09] hover:text-white">
      <span className="text-white/45 [&_svg]:h-3.5 [&_svg]:w-3.5">{icon}</span>{label}
    </button>
  );
}
