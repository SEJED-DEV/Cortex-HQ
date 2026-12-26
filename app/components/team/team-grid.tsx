"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Users } from "lucide-react";
import { motion } from "framer-motion";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar?: string | null;
  department?: string | null;
}

export function TeamGrid({ preview = false }: { preview?: boolean }) {
  const [members, setMembers] = useState<TeamMember[] | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/team", { cache: "no-store", signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Team source unavailable");
        return response.json() as Promise<TeamMember[]>;
      })
      .then((data) => setMembers(Array.isArray(data) ? data : []))
      .catch(() => setMembers([]));

    return () => controller.abort();
  }, []);

  if (members === null) {
    return <div className="h-40 animate-pulse rounded-3xl border border-white/[0.08] bg-white/[0.025]" aria-label="Loading team directory" />;
  }

  if (members.length === 0) {
    return (
      <div className="rounded-3xl border border-white/[0.09] bg-gradient-to-br from-white/[0.055] to-transparent px-6 py-12 text-center sm:px-10">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-white/65"><Users className="h-5 w-5" /></div>
        <h3 className="mt-5 text-base font-semibold text-white">The team directory is being connected.</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-white/45">Live team profiles will appear here once the official data source is configured.</p>
      </div>
    );
  }

  const visible = preview ? members.slice(0, 4) : members;

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {visible.map((member, index) => (
        <motion.article key={member.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05, duration: 0.5 }} className="flex items-center gap-4 rounded-2xl border border-white/[0.09] bg-white/[0.025] p-4 transition-colors hover:bg-white/[0.05]">
          {member.avatar ? <img src={member.avatar} alt="" loading="lazy" className="h-12 w-12 rounded-full border border-white/10 object-cover" /> : <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-sm font-semibold text-white/65">{member.name.slice(0, 1).toUpperCase()}</div>}
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-white">{member.name}</h3>
            <p className="mt-1 truncate text-xs text-white/45">{member.role}</p>
            {member.department && <p className="mt-1 truncate text-[10px] uppercase tracking-[0.12em] text-white/25">{member.department}</p>}
          </div>
        </motion.article>
      ))}
    </div>
  );
}
