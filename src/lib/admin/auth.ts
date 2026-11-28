import "server-only";
import { NextResponse, type NextRequest } from "next/server";
import { Auth0Client } from "@auth0/nextjs-auth0/server";
import { authSettings, isStaffSubject, resolveStaff, type AuthSettings } from "./security.ts";

export class StaffSessionDenied extends Error {}

let client: Auth0Client | undefined;

export function identityClient(settings: AuthSettings): Auth0Client {
  client ??= new Auth0Client({
    domain: settings.domain,
    clientId: settings.clientId,
    clientSecret: settings.clientSecret,
    secret: settings.secret,
    appBaseUrl: settings.origin,
    signInReturnToPath: "/admin",
    authorizationParameters: { scope: "openid profile" },
    enableAccessTokenEndpoint: false,
    async onCallback(error) {
      // Keep provider errors and callback parameters out of the response body.
      if (error) return new NextResponse("Staff sign-in could not be completed.", { status: 400 });
      return NextResponse.redirect(new URL("/admin", settings.origin));
    },
    async beforeSessionSaved(session) {
      if (!isStaffSubject(settings, session.user.sub)) throw new StaffSessionDenied();
      // Keep only the identity claims this app uses.
      return { ...session, user: { sub: session.user.sub, name: session.user.name } };
    },
    transactionCookie: { prefix: "admin-txn_", secure: true, sameSite: "lax", path: "/", domain: "", maxAge: 600 },
    session: {
      rolling: false,
      absoluteDuration: 3600,
      cookie: { name: "__Host-admin-session", secure: true, sameSite: "lax", path: "/", domain: "" },
    },
  });
  return client;
}

export async function getStaffAccess(request?: NextRequest) {
  const settings = authSettings();
  return resolveStaff(settings, async () => {
    if (!settings) return undefined;
    const client = identityClient(settings);
    return (await (request ? client.getSession(request) : client.getSession()))?.user;
  });
}
