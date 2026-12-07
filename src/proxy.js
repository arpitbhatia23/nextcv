import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function proxy(req) {
  const { pathname, search } = req.nextUrl;

  const guestRoute = pathname == "/dashboard/builder" || pathname.startsWith("/dashboard/builder");
  // guest user can acces builder and it childern
  if (guestRoute) return NextResponse.next();

  if (pathname.startsWith("/dashboard")) {
    const token = await getToken({ req });
    if (!token) {
      const loginUrl = new URL("/login", req.url);
      loginUrl.searchParams.set("callbackUrl", pathname + search);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  if (pathname === "/login") {
    const token = await getToken({ req });

    if (token) {
      const callbackUrl = req.nextUrl.searchParams.get("callbackUrl");

      const safeCallback =
        callbackUrl?.startsWith("/") && !callbackUrl.startsWith("//") ? callbackUrl : "/dashboard";

      return NextResponse.redirect(new URL(safeCallback, req.url));
    }
  }
  if (pathname === "/") {
    const token = await getToken({ req });
    if (token) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/dashboard/:path*", "/login"],
};
