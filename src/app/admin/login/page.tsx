import type { Metadata } from "next";
import { loginOwner } from "./actions";

export const metadata: Metadata = {
  title: "Owner Login | Kanchan Clinic",
  robots: { index: false, follow: false },
};

export default function OwnerLoginPage() {
  return (
    <main className="mx-auto max-w-md">
      <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-10">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Kanchan Ayurvedic Upachar Kendra
          </p>
          <h1 className="mt-3 text-3xl font-semibold">
            Owner Login
          </h1>
          <p className="mt-3 text-sm text-muted">
            Sign in to manage your clinic website.
          </p>
        </div>

        <form action={loginOwner} className="grid gap-5">
          <label className="grid gap-2 text-sm font-semibold">
            Email address
            <input
              type="email"
              name="email"
              autoComplete="username"
              required
              maxLength={254}
              className="min-h-12 w-full rounded-lg border border-border bg-background px-4 text-foreground"
              placeholder="owner@example.com"
            />
          </label>

          <label className="grid gap-2 text-sm font-semibold">
            Password
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              required
              className="min-h-12 w-full rounded-lg border border-border bg-background px-4 text-foreground"
              placeholder="Enter your password"
            />
          </label>

          <button
            type="submit"
            className="min-h-12 rounded-full bg-primary px-6 font-semibold text-background hover:opacity-90"
          >
            Sign In
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-muted">
          Authorized clinic owner only.
        </p>
      </div>
    </main>
  );
}