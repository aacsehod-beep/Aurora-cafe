import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // Middleware is disabled - auth is handled in layout.tsx via localStorage
  // This allows client-side auth to work properly with localStorage
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/customer/:path*"],
};

