import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

export function proxy(request: NextRequest) {
  const sessionCookie = getSessionCookie(request);

  if (!sessionCookie) {
    const signInUrl = new URL("/sign-in", request.url);
    const nextPath = `${request.nextUrl.pathname}${request.nextUrl.search}`;
    signInUrl.searchParams.set("redirect", nextPath);
    const redirectRes = NextResponse.redirect(signInUrl);
    redirectRes.headers.set("X-Robots-Tag", "noindex, nofollow");
    return redirectRes;
  }

  const nextRes = NextResponse.next();
  nextRes.headers.set("X-Robots-Tag", "noindex, nofollow");
  return nextRes;
}

export const config = {
  matcher: ["/portal/:path*"],
};
