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
   * Gate pages, not files.
   *
   * Any path containing a dot is treated as a static asset and skipped — the
   * case study mockups, the avatar, the favicon and the OG image all live in
   * /public. They have to stay reachable for two reasons: next/image fetches
   * the source file to optimise it, so gating it breaks every image on the
   * site, and link previews need the OG card even while the gate is up.
   *
   * The trade-off is that someone who guesses an exact asset URL can load that
   * file. Pages, which are what the gate is actually protecting, stay closed.
   */
  matcher: ["/((?!gate|_next/|.*\\.).*)"],
};
