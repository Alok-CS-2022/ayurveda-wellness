import { NextResponse, type NextRequest } from "next/server";
import { getStaffAccess, identityClient, StaffSessionDenied } from "@/lib/admin/auth";
import { authSettings } from "@/lib/admin/security";

const authRoutes = new Set(["/auth/login", "/auth/callback", "/auth/logout"]);

function blocked(status: number) {
  return new Response(null, { status, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });
}

export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (path === "/admin" || path.startsWith("/admin/")) {
    // Deny editor requests before a loading response can commit status 200.
    // Pages and actions independently recheck the session and staff allowlist.
    if (path !== "/admin" || request.method === "POST") {
      const access = await getStaffAccess(request);
      if (access.status !== "authorized") return blocked(404);
      if (request.method === "POST" && request.headers.get("origin") !== access.origin) return blocked(403);
    }
    return NextResponse.next({ headers: { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" } });
  }
  if (!authRoutes.has(path)) return blocked(404);
  if (request.method !== "GET") return blocked(405);

  const settings = authSettings();
  if (!settings) return blocked(503);
  if (path !== "/auth/callback" && request.nextUrl.search) return blocked(400);
  if (path === "/auth/logout" && request.headers.get("sec-fetch-site") !== "same-origin") return blocked(403);

  try {
    const response = await identityClient(settings).middleware(request);
    response.headers.set("Cache-Control", "no-store");
    response.headers.set("X-Robots-Tag", "noindex");
    return response;
  } catch (error) {
    return blocked(error instanceof StaffSessionDenied ? 403 : 503);
  }
}

export const config = { matcher: ["/auth/:path*", "/admin/:path*"] };
