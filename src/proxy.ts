import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, decrypt } from "@/lib/token";

// Pemeriksaan optimistis saja; otorisasi sebenarnya dilakukan di requireSession().
export async function proxy(req: NextRequest) {
  const session = await decrypt(req.cookies.get(SESSION_COOKIE)?.value);
  const path = req.nextUrl.pathname;

  if (!session && (path.startsWith("/app") || path.startsWith("/print"))) {
    return NextResponse.redirect(new URL("/login", req.nextUrl));
  }
  if (session && (path === "/login" || path === "/register")) {
    return NextResponse.redirect(new URL("/app", req.nextUrl));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/app/:path*", "/print/:path*", "/login", "/register"],
};
