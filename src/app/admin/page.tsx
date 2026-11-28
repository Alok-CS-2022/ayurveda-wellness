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
            <a href="/admin/login" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-primary px-6 text-background">
              Sign in
            </a>
          </>
        )}
        {access.status === "forbidden" && (
          <>
            <p className="mt-3 text-muted">This identity does not have staff access.</p>
            <a href="/admin/login" className="mt-4 inline-flex min-h-11 items-center underline">Sign out</a>
          </>
        )}
        {access.status === "unavailable" && <p className="mt-3 text-muted">Staff sign-in is currently unavailable.</p>}
      </section>
    );
  }

  const therapies = await listAdminTherapies(access).catch(() => null);
  const publishedCount = therapies?.filter((therapy) => therapy.published).length ?? 0;
  const draftCount = therapies ? therapies.length - publishedCount : 0;

  return (
    <StaffShell name={access.name}>
      <h1 className="text-4xl">Clinic dashboard</h1>
      <p className="mt-3 text-muted">Manage your clinic services, prices, and visibility.</p>

      {therapies !== null && (
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            { label: "Total therapies", count: therapies.length },
            { label: "Published", count: publishedCount },
            { label: "Unpublished", count: draftCount },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl border border-border bg-surface p-5">
              <p className="text-sm text-muted">{stat.label}</p>
              <p className="mt-2 text-3xl font-semibold text-primary">{stat.count}</p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-semibold">Manage therapies</h2>
        <Link href="/admin/packages" className="inline-flex min-h-11 items-center rounded-full border border-primary px-5 font-semibold text-primary">
          Manage packages
        </Link>
      </div>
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
                <span className="inline-flex min-h-9 items-center rounded-full border border-primary px-4 text-sm font-semibold text-primary">
                  Edit
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </StaffShell>
  );
}
