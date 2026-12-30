"use client";

import { useEffect, useState } from "react";
import { Users } from "lucide-react";
import { motion } from "framer-motion";

interface TeamMember {
  discordId: string;
  username: string | null;
  displayName: string | null;
  avatarUrl: string | null;
}

interface TeamRole {
  key: string;
  name: string;
  description: string;
  color: string;
  icon: string;
  position: number;
  members: TeamMember[];
}

export function TeamGrid({ preview = false }: { preview?: boolean }) {
  const [roles, setRoles] = useState<TeamRole[] | null>(null);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/team", { cache: "no-store", signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Public roles source unavailable");
        return response.json() as Promise<TeamRole[]>;
      })
      .then((data) => setRoles(Array.isArray(data) ? data : []))
      .catch(() => {
        if (!controller.signal.aborted) {
          setUnavailable(true);
          setRoles([]);
        }
      });

    return () => controller.abort();
  }, []);

  if (roles === null) {
    return <div className="h-40 animate-pulse rounded-3xl border border-white/[0.08] bg-white/[0.025]" aria-label="Loading team directory" />;
  }

  if (roles.length === 0) {
    return (
      <div className="rounded-3xl border border-white/[0.09] bg-gradient-to-br from-white/[0.055] to-transparent px-6 py-12 text-center sm:px-10">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-white/65">
          <Users className="h-5 w-5" />
        </div>
        {unavailable ? (
          <>
            <h3 className="mt-5 text-base font-semibold text-white">The team directory is temporarily unavailable.</h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-white/45">
              We could not load the public roles right now. Please try again later or reach us on Discord.
            </p>
          </>
        ) : (
          <>
            <h3 className="mt-5 text-base font-semibold text-white">We’re open for applications.</h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-white/45">
              Want to help build CortexHQ? We’re always glad to meet people who care about useful tools and great communities.
              Join our Discord to learn about opportunities and how to apply.
            </p>
          </>
        )}
        <a
          href="https://cortexhq.net/discord"
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.07] px-5 py-2.5 text-sm font-medium text-white transition hover:border-white/30 hover:bg-white/[0.12]"
        >
          Join the CortexHQ Discord
        </a>
      </div>
    );
  }

  const visibleRoles = preview ? roles.slice(0, 4) : roles;

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {visibleRoles.map((role, index) => (
        <motion.section
          key={role.key}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.05, duration: 0.45 }}
          className="rounded-3xl border bg-white/[0.025] p-5 sm:p-6"
          style={{ borderColor: `${role.color}44` }}
          aria-labelledby={`team-role-${role.key}`}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 id={`team-role-${role.key}`} className="text-lg font-semibold" style={{ color: role.color }}>{role.name}</h3>
              {role.description && <p className="mt-1 text-sm leading-6 text-white/45">{role.description}</p>}
            </div>
            <span className="shrink-0 rounded-full border px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-white/55" style={{ borderColor: `${role.color}55` }}>
              {role.members.length} {role.members.length === 1 ? "member" : "members"}
            </span>
          </div>

          {role.members.length > 0 ? (
            <ul className="mt-5 grid gap-3">
              {role.members.map((member) => {
                const name = member.displayName || member.username || "CortexHQ member";
                return (
                  <li key={member.discordId} className="flex min-w-0 items-center gap-3">
                    {member.avatarUrl ? (
                      <img src={member.avatarUrl} alt="" loading="lazy" className="h-10 w-10 rounded-full border border-white/10 object-cover" />
                    ) : (
                      <div aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-sm font-semibold text-white/65">
                        {name.slice(0, 1).toUpperCase()}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-white">{name}</p>
                      {member.username && member.displayName && <p className="truncate text-xs text-white/35">@{member.username}</p>}
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-5 text-sm text-white/35">No public members are assigned to this role yet.</p>
          )}
        </motion.section>
      ))}
    </div>
  );
}
