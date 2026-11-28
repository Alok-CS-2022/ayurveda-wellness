import Link from "next/link";
import { getStaffAccess } from "@/lib/admin/auth";
import { listAdminTherapies } from "@/lib/admin/therapies";
import { adminWritesEnabled } from "@/lib/admin/security";
import { formatCatalogPrice } from "@/lib/db/price";
import StaffShell from "./StaffShell";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const access = await getStaffAccess();

  if (access.status !== "authorized") {
    return (
      <section className="mx-auto max-w-lg rounded-xl border border-border bg-surface p-6 sm:p-8">
        <h1 className="text-4xl">Staff administration</h1>
        {access.status === "anonymous" && (
          <>
            <p className="mt-3 text-muted">Sign in with your authorized clinic staff account.</p>
            <a href="/auth/login" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-primary px-6 text-background">
              Sign in
            </a>
          </>
        )}
        {access.status === "forbidden" && (
          <>
            <p className="mt-3 text-muted">This identity does not have staff access.</p>
            <a href="/auth/logout" className="mt-4 inline-flex min-h-11 items-center underline">Sign out</a>
          </>
        )}
        {access.status === "unavailable" && <p className="mt-3 text-muted">Staff sign-in is currently unavailable.</p>}
      </section>
    );
  }

  const therapies = await listAdminTherapies(access).catch(() => null);

  return (
    <StaffShell name={access.name}>
      <h1 className="text-4xl">Therapies</h1>
      {!adminWritesEnabled() && <p className="mt-3 text-sm text-muted">Editing is disabled for this deployment.</p>}
      {therapies === null && <p role="alert" className="mt-5">The therapy list is temporarily unavailable.</p>}
      {therapies?.length === 0 && <p className="mt-5 text-muted">There are no therapy records to edit.</p>}
      {!!therapies?.length && (
        <ul className="mt-6 divide-y divide-border rounded-lg border border-border bg-surface">
          {therapies.map((therapy) => (
            <li key={therapy.id}>
              <Link href={`/admin/therapies/${encodeURIComponent(therapy.id)}`}
                className="flex min-h-16 flex-wrap items-center justify-between gap-3 p-4 hover:bg-secondary/40">
                <div>
                  <p className="font-semibold text-primary">{therapy.name}</p>
                  <p className="text-xs text-muted">{therapy.category_id} · Order {therapy.display_order}</p>
                </div>
                <span className="text-sm text-muted">
                  {therapy.published ? "Published" : "Unpublished"} · {therapy.price_minor === null ? "Package price" : formatCatalogPrice(therapy.price_minor)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </StaffShell>
  );
}
