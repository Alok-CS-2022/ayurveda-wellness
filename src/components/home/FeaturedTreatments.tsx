import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FeaturedVideo from "@/components/home/FeaturedVideo";
import type { TherapyDetail } from "@/types/services";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

export default function FeaturedTreatments({ therapies }: { therapies: readonly TherapyDetail[] }) {
  return (
    <section
      aria-labelledby="featured-treatments-heading"
      className="bg-background text-foreground"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[42fr_58fr] lg:gap-20">
          {/* Media: sticky on desktop only. top offset clears the 72px navbar plus breathing room. */}
          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <FeaturedVideo />
          </div>

          {/* Content */}
          <div className="min-w-0">
            <p className="flex items-center gap-4 font-body text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <span aria-hidden="true" className="h-px w-10 bg-accent" />
              Featured Treatments
            </p>
            <h2
              id="featured-treatments-heading"
              className="mt-4 font-heading text-4xl font-medium leading-tight text-primary sm:text-5xl"
            >
              Where Most People Start
            </h2>
            <p className="mt-5 max-w-lg font-body text-base leading-relaxed">
              A gentle introduction to massage and Ayurvedic-inspired therapies.
              Choose a treatment to learn more about what it involves.
            </p>
            <p className="mt-3 font-body text-sm opacity-80">
              Please confirm current prices with the centre.
            </p>

            <ul className="mt-10 border-t border-border">
              {therapies.map((t) => (
                <li key={t.slug} className="border-b border-border">
                  <Link
                    href={`/services/therapies/${t.slug}`}
                    className={`group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-2 py-6 transition-colors hover:bg-surface sm:px-4 ${focusRing}`}
                  >
                    <span className="font-heading text-2xl font-semibold text-primary transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 sm:text-3xl">
                      {t.name}
                    </span>
                    <span className="font-body text-sm font-semibold tracking-wide text-primary">
                      <span className="sr-only">Price: </span>
                      {t.price}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/services/therapies"
              className={`mt-10 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-8 font-body text-sm font-semibold tracking-wide text-background transition-opacity hover:opacity-90 ${focusRing}`}
            >
              Explore All Therapies
              <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
