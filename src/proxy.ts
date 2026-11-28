import { NextResponse, type NextRequest } from "next/server";
import { getOwnerAccess } from "@/lib/admin/owner-auth";

function blocked(status: number) {
  return new Response(null, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}

export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;

  if (path.startsWith("/auth/")) return blocked(404);

  if (path === "/admin/login") {
    if (request.method !== "GET" && request.method !== "POST") {
      return blocked(405);
    }
    return NextResponse.next({
      headers: {
        "Cache-Control": "private, no-store",
        "X-Robots-Tag": "noindex",
      },
    });
  }

  if (path === "/admin/logout") {
    if (request.method !== "POST") return blocked(405);
    return NextResponse.next({
      headers: { "Cache-Control": "no-store" },
    });
  }

  if (path === "/admin" || path.startsWith("/admin/")) {
    if (path !== "/admin" || request.method === "POST") {
      const access = await getOwnerAccess(request);
      if (access.status !== "authorized") return blocked(404);
      if (
        request.method === "POST" &&
        request.headers.get("origin") !== access.origin
      ) return blocked(403);
    }

    return NextResponse.next({
      headers: {
        "Cache-Control": "private, no-store",
        "X-Robots-Tag": "noindex",
      },
    });
  }

  return blocked(404);
}

export const config = {
  matcher: ["/auth/:path*", "/admin/:path*"],
};