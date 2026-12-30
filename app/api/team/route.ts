import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const PUBLIC_ROLES_API_URL = "https://dev.cortexhq.net/api/public/roles";

interface PublicRoleMember {
  discordId: string;
  username: string | null;
  displayName: string | null;
  avatarUrl: string | null;
}

interface PublicRole {
  key: string;
  name: string;
  description: string;
  color: string;
  icon: string;
  position: number;
  members: PublicRoleMember[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isPublicRoleMember(value: unknown): value is PublicRoleMember {
  return (
    isRecord(value) &&
    typeof value.discordId === "string" &&
    (value.username === null || typeof value.username === "string") &&
    (value.displayName === null || typeof value.displayName === "string") &&
    (value.avatarUrl === null || typeof value.avatarUrl === "string")
  );
}

function isPublicRole(value: unknown): value is PublicRole {
  return (
    isRecord(value) &&
    typeof value.key === "string" &&
    typeof value.name === "string" &&
    typeof value.description === "string" &&
    typeof value.color === "string" &&
    /^#[0-9a-fA-F]{6}$/.test(value.color) &&
    typeof value.icon === "string" &&
    typeof value.position === "number" &&
    Array.isArray(value.members) &&
    value.members.every(isPublicRoleMember)
  );
}

export async function GET() {
  try {
    const response = await fetch(PUBLIC_ROLES_API_URL, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "The public roles service is temporarily unavailable." },
        { status: 502, headers: { "Cache-Control": "no-store" } },
      );
    }

    const payload: unknown = await response.json();
    const roles = isRecord(payload) ? payload.roles : null;

    if (!Array.isArray(roles) || !roles.every(isPublicRole)) {
      return NextResponse.json(
        { error: "The public roles service returned an unsupported response." },
        { status: 502, headers: { "Cache-Control": "no-store" } },
      );
    }

    const safeRoles = roles.map((role) => ({
      ...role,
      members: role.members.map((member) => {
        let avatarUrl: string | null = null;

        if (member.avatarUrl) {
          try {
            const avatar = new URL(member.avatarUrl);
            if (avatar.protocol === "https:") avatarUrl = avatar.toString();
          } catch {
            avatarUrl = null;
          }
        }

        return { ...member, avatarUrl };
      }),
    }));

    return NextResponse.json(safeRoles, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return NextResponse.json(
      { error: "The public roles service could not be reached." },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
