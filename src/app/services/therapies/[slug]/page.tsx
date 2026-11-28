import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { notFound } from "next/navigation";
import { ArrowLeft, Leaf } from "lucide-react";
import { pageMetadata } from "@/lib/site-metadata";
import { catalogTherapy } from "@/lib/catalog";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const treatment = await catalogTherapy(slug);

  if (!treatment) {
    return { title: "Treatment not found" };
  }

  return pageMetadata(
    `/services/therapies/${treatment.slug}`,
    treatment.name,
    treatment.description ?? `${treatment.name} at Kanchan Ayurvedic Upachar Kendra, Naya Thimi, Bhaktapur, Nepal. ${treatment.price}.`,
  );
}

export default async function TreatmentPage({ params }: PageProps) {
  const { slug } = await params;
  const treatment = await catalogTherapy(slug);

  if (!treatment) {
    notFound();
  }

  const whatsappUrl = getWhatsAppUrl("Namaste! I would like to inquire about this therapy: " + treatment.name + ".");

  return (
    <div className="bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 sm:py-14 lg:px-10">
        <Link
          href="/services/therapies"
          className={`inline-flex items-center gap-2 rounded-sm font-body text-sm font-semibold text-primary transition-opacity hover:opacity-80 ${focusRing}`}
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
          Back to Treatments &amp; Therapies
        </Link>

        <article className="mt-7 grid gap-8 lg:mt-10 lg:grid-cols-[3fr_2fr] lg:gap-12">
          <header className="min-w-0">
            <p className="flex items-center gap-4 font-body text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <span aria-hidden="true" className="h-px w-10 bg-accent" />
              Kanchan Ayurvedic Upachar Kendra
            </p>
            <h1 className="mt-5 font-heading text-4xl font-medium leading-[1.05] text-primary sm:text-5xl lg:text-6xl">
              {treatment.name}
            </h1>

            <div aria-hidden="true" className="mt-8 flex items-center gap-4">
              <span className="h-px w-16 bg-accent" />
              <Leaf className="h-5 w-5 text-accent" strokeWidth={1.25} />
            </div>

            <p className="mt-8 max-w-xl font-body text-base leading-relaxed">
              {treatment.description ?? (
                <>
                  Our centre in Naya Thimi, Bhaktapur, can share more details about{" "}
                  {treatment.name} on inquiry. Please get in touch with the centre
                  to ask about this treatment.
                </>
              )}
            </p>
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-11 items-center rounded-full bg-primary px-5 py-2 text-sm font-semibold text-background hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                Inquire about this therapy on WhatsApp
              </a>
            )}
          </header>

          <aside
            aria-labelledby="treatment-price-heading"
            className="min-w-0 self-start rounded-lg border border-border bg-surface p-3"
          >
            {[
              "ayurvedic-massage",
              "ayurvedic-massage-herbal-steam",
              "potli-massage-therapy",
              "ayurvedic-facial",
              "acupuncture",
              "detox-foot-spa",
            ].includes(treatment.slug) && (
              <div className="relative mb-3 aspect-[4/3] overflow-hidden rounded-md">
                <Image
                  src={`/images/therapies/${treatment.slug}.png`}
                  alt={`${treatment.name} treatment illustration`}
                  fill
                  sizes="(min-width: 1024px) 35vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}
            <div className="relative overflow-hidden rounded-md border border-accent/60 px-6 py-9 sm:px-8">
              <Leaf
                aria-hidden="true"
                strokeWidth={1}
                className="pointer-events-none absolute right-4 top-4 h-14 w-14 rotate-12 text-accent/30"
              />
              <h2
                id="treatment-price-heading"
                className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-primary"
              >
                Price (NPR)
              </h2>
              <p className="mt-4 font-heading text-5xl font-semibold leading-none text-primary sm:text-6xl">
                {treatment.price}
              </p>
              <p className="mt-6 border-t border-border pt-5 font-body text-sm opacity-80">
                Please confirm current prices with the centre.
              </p>
            </div>
          </aside>
        </article>
      </div>
    </div>
  );
}
