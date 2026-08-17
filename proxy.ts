import { NextResponse, type NextRequest } from "next/server";
import { GATE_COOKIE, gateEnabled, sitePassword } from "@/lib/gate";

export function proxy(request: NextRequest) {
  if (!gateEnabled()) return NextResponse.next();

  // The cookie stores the password itself and is httpOnly, so forging it means
  // already knowing the password.
  if (request.cookies.get(GATE_COOKIE)?.value === sitePassword()) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = "/gate";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  /**
   * Everything except the gate itself, Next's assets, and the files link
   * previews need. The OG image and favicon must stay reachable or shared
   * links on LinkedIn render blank even for people who have the password.
   */
  matcher: [
    "/((?!gate|_next/|icon|apple-icon|opengraph-image|twitter-image|favicon\\.ico|robots\\.txt|sitemap\\.xml).*)",
  ],
};
