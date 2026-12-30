import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { hostname, search } = new URL(request.url);

  if (hostname === "support.cortexhq.net") {
    const destination = new URL("/support", "https://cortexhq.net");
    destination.search = search;
    return NextResponse.redirect(destination, 308);
  }

  return NextResponse.next();
}
