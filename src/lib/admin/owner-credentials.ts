import { createHash, timingSafeEqual } from "node:crypto";
import type { OwnerConfig } from "./owner-config.ts";
import { verifyAdminPassword } from "./password.ts";

export async function verifyOwnerCredentials(
  config: OwnerConfig | null,
  email: unknown,
  password: unknown,
): Promise<boolean> {
  if (
    !config ||
    typeof email !== "string" ||
    typeof password !== "string" ||
    email.length > 254 ||
    Buffer.byteLength(password, "utf8") > 1024
  ) return false;

  const normalizedEmail = email.trim().toLowerCase();

  const supplied = createHash("sha256").update(normalizedEmail).digest();
  const expected = createHash("sha256").update(config.email).digest();

  const emailMatches = timingSafeEqual(supplied, expected);
  const passwordMatches = await verifyAdminPassword(password, config.passwordHash);

  return emailMatches && passwordMatches;
}