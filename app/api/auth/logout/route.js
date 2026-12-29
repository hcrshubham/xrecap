import { NextResponse } from "next/server";

export async function POST(request) {
  const host = request.headers.get("host") || "localhost:3000";
  const protocol = request.headers.get("x-forwarded-proto") || "http";
  const response = NextResponse.redirect(
    new URL("/login", `${protocol}://${host}`)
  );
  response.cookies.set("xrecap_admin", "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
