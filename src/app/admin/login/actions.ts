"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { ownerConfig } from "@/lib/admin/owner-config";
import { verifyOwnerCredentials } from "@/lib/admin/owner-credentials";
import { ownerLoginLimiter } from "@/lib/admin/login-limit";
import { createOwnerSession } from "@/lib/admin/session";

export async function loginOwner(formData: FormData): Promise<void> {
  const config = ownerConfig();
  if (!config) {
    throw new Error("Owner login is not configured.");
  }

  const requestHeaders = await headers();
  if (requestHeaders.get("origin") !== config.origin) {
    throw new Error("Invalid login origin.");
  }

  const email = formData.get("email");
  const password = formData.get("password");

  // Temporary single-server protection; replace before commercial deployment.
  const key = "owner-login";

  if (!ownerLoginLimiter.check(key)) {
    redirect("/admin/login?error=limited");
  }

  const valid = await verifyOwnerCredentials(config, email, password);

  if (!valid) {
    ownerLoginLimiter.fail(key);
    redirect("/admin/login?error=invalid");
  }

  const token = await createOwnerSession(config.sessionSecret);
  const cookieStore = await cookies();

  cookieStore.set("__Host-owner-session", token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 3600,
  });

  ownerLoginLimiter.clear(key);
  redirect("/admin");
}