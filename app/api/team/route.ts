import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const endpoint = process.env.CORTEX_TEAM_API_URL;

  if (!endpoint) {
    return NextResponse.json(
      { error: "The team data source has not been configured yet." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const response = await fetch(endpoint, {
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
    const members = Array.isArray(payload)
      ? payload
      : typeof payload === "object" && payload !== null && "members" in payload && Array.isArray(payload.members)
        ? payload.members
        : null;

    if (!members) {
      return NextResponse.json(
        { error: "The team data source returned an unsupported response." },
        { status: 502, headers: { "Cache-Control": "no-store" } },
      );
    }

    return NextResponse.json(members, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return NextResponse.json(
      { error: "The team data source could not be reached." },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
