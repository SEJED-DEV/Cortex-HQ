import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.redirect("https://discord.gg/tzejFdV96j", 307);
}
