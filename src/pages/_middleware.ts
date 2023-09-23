import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  // const token = req.cookies[CookieKey.JwtAuthToken];

  // if (!token || token.length === 0) {
  //   if (
  //     req.url.includes(`login`) ||
  //     req.url.includes(`sign-up`) ||
  //     req.url.includes(`reset-password`)
  //   )
  //     return;

  //   return NextResponse.redirect(`${req.nextUrl.origin}/login`);
  // }
  console.log(req);
  return NextResponse.next();
}
