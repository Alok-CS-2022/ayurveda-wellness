import "server-only";

import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import { ownerConfig } from "./owner-config.ts";
import { resolveOwnerAccess } from "./owner-access.ts";

const COOKIE_NAME = "__Host-owner-session";

export async function getOwnerAccess(request?: NextRequest) {
  const config = ownerConfig();

  const token = request
    ? request.cookies.get(COOKIE_NAME)?.value
    : (await cookies()).get(COOKIE_NAME)?.value;

  return resolveOwnerAccess(config, token);
}