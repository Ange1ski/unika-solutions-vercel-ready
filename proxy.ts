import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 301 redirect /ru/* → /* (root already serves RU content)
  if (pathname === "/ru" || pathname.startsWith("/ru/")) {
    const newPath = pathname.replace(/^\/ru/, "") || "/";
    const url = request.nextUrl.clone();
    url.pathname = newPath;
    return NextResponse.redirect(url, 301);
  }

  let lang = "ru";
  if (pathname.startsWith("/en")) lang = "en";
  else if (pathname.startsWith("/uz")) lang = "uz";

  const response = NextResponse.next();
  response.headers.set("x-lang", lang);

  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
