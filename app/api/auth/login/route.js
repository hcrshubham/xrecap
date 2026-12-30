import { NextResponse } from "next/server";

export async function POST(request) {
  const formData = await request.formData();
  const username = formData.get("username");
  const password = formData.get("password");
  const next = formData.get("next") || "/dashboard";
  const host = request.headers.get("host") || "localhost:3000";
  const protocol = request.headers.get("x-forwarded-proto") || "http";
  const baseUrl = `${protocol}://${host}`;

  if (username !== "admin" || password !== "admin") {
    return NextResponse.redirect(new URL("/login?error=1", baseUrl));
  }

  const response = NextResponse.redirect(
    new URL(next.startsWith("/") ? next : "/", baseUrl)
  );
  response.cookies.set("xrecap_admin", "authenticated", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24,
  });
  return response;
}
