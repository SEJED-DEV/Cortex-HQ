import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

interface PublicTeamMember {
  id: string;
  name: string;
  role: string;
  avatar?: string | null;
  department?: string | null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isPublicTeamMember(value: unknown): value is PublicTeamMember {
  if (!isRecord(value)) return false;

  return (
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    typeof value.role === "string" &&
    (value.avatar === undefined || value.avatar === null || typeof value.avatar === "string") &&
    (value.department === undefined || value.department === null || typeof value.department === "string")
  );
}

export async function GET() {
  const endpoint = process.env.CORTEX_TEAM_API_URL;

  if (!endpoint) {
    return NextResponse.json(
      { error: "The team data source has not been configured yet." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const url = new URL(endpoint);
    if (url.protocol !== "https:") {
      return NextResponse.json(
        { error: "The team data source must use HTTPS." },
        { status: 500, headers: { "Cache-Control": "no-store" } },
      );
    }

    const response = await fetch(url, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "The team data source is temporarily unavailable." },
        { status: 502, headers: { "Cache-Control": "no-store" } },
      );
    }

    const payload: unknown = await response.json();
    const candidates = Array.isArray(payload)
      ? payload
      : isRecord(payload) && Array.isArray(payload.members)
        ? payload.members
        : null;

    if (!candidates || !candidates.every(isPublicTeamMember)) {
      return NextResponse.json(
        { error: "The team data source returned an unsupported response." },
        { status: 502, headers: { "Cache-Control": "no-store" } },
      );
    }

    const safeMembers = candidates.map((member) => {
      let avatar: string | null = null;
      if (member.avatar) {
        try {
          const avatarUrl = new URL(member.avatar);
          if (avatarUrl.protocol === "https:") avatar = avatarUrl.toString();
        } catch {
          avatar = null;
        }
      }

      return { ...member, avatar };
    });

    return NextResponse.json(safeMembers, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return NextResponse.json(
      { error: "The team data source could not be reached." },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
