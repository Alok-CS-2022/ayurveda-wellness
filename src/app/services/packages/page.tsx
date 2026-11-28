import { catalogPackages } from "@/lib/catalog";
﻿import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PackageCards from "@/components/services/PackageCards";
import { pageMetadata } from "@/lib/site-metadata";

export const metadata = pageMetadata(
  "/services/packages",
  "Treatment Plans & Combinations",
  "Explore treatment plans and combinations at Kanchan Ayurvedic Upachar Kendra in Naya Thimi, Bhaktapur.",
);

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

export default async function PackagesPage() {
  const packages = await catalogPackages();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-24 lg:px-10">
        <Link
          href="/"
          className={`inline-flex items-center gap-2 font-body text-sm font-semibold text-primary hover:opacity-80 ${focusRing}`}
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Back to Home
        </Link>

        <header className="mt-12 max-w-3xl">
          <p className="flex items-center gap-4 font-body text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <span aria-hidden="true" className="h-px w-10 bg-accent" />
            Kanchan Ayurvedic Upachar Kendra
          </p>

          <h1 className="mt-5 font-heading text-4xl font-medium leading-tight text-primary sm:text-5xl lg:text-6xl">
            Treatment Plans &amp; Combinations
          </h1>

          <p className="mt-6 max-w-2xl font-body text-base leading-relaxed">
            Explore our listed Ayurvedic treatment plans and combinations.
            Select an offering to view its price and available details.
          </p>

          <p className="mt-4 font-body text-sm opacity-75">
            Please confirm current prices with the centre.
          </p>
        </header>

        <PackageCards context="catalog" packages={packages} />
      </div>
    </div>
  );
}
