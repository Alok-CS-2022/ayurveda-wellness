import { NextResponse, type NextRequest } from "next/server";
import { ownerConfig } from "@/lib/admin/owner-config";

export async function POST(request: NextRequest) {
  const config = ownerConfig();

  if (!config) {
    return new Response(null, { status: 503 });
  }

  if (request.headers.get("origin") !== config.origin) {
    return new Response(null, { status: 403 });
  }

  const response = NextResponse.redirect(
    new URL("/admin/login", config.origin),
    { status: 303 },
  );

  response.cookies.set("__Host-owner-session", "", {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  response.headers.set("Cache-Control", "no-store");

  return response;
}