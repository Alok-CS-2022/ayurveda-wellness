export type OwnerConfig = {
  email: string;
  passwordHash: string;
  sessionSecret: string;
  origin: string;
};

export function ownerConfig(
  env: NodeJS.ProcessEnv = process.env,
): OwnerConfig | null {
  const email = env.ADMIN_OWNER_EMAIL?.trim().toLowerCase();
  const passwordHash = env.ADMIN_OWNER_PASSWORD_HASH?.trim();
  const sessionSecret = env.ADMIN_OWNER_SESSION_SECRET?.trim();
  const baseUrl = env.APP_BASE_URL?.trim();

  if (
    !email ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !passwordHash ||
    !/^scrypt:v1:[a-f0-9]{32}:[a-f0-9]{128}$/.test(passwordHash) ||
    !sessionSecret ||
    !/^[a-f0-9]{64}$/.test(sessionSecret) ||
    !baseUrl
  ) return null;

  try {
    const url = new URL(baseUrl);
    if (
      url.protocol !== "https:" ||
      url.pathname !== "/" ||
      url.search ||
      url.hash ||
      url.username ||
      url.password
    ) return null;

    return {
      email,
      passwordHash,
      sessionSecret,
      origin: url.origin,
    };
  } catch {
    return null;
  }
}