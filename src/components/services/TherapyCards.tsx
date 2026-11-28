import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { TherapyCategory } from "@/types/services";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

const therapyImages: Record<string, string> = {
  "ayurvedic-massage": "/images/therapies/ayurvedic-massage.png",
  "massageWithTherapy": "/images/therapies/massage-with-therapy.png",
  "potli-massage-therapy": "/images/therapies/potli-massage-therapy.png",
  "singleHerbalSteam": "/images/therapies/single-herbal-steam.png",
  "singleSaunaSteam": "/images/therapies/single-sauna-steam.png",
  "groupSaunaSteam": "/images/therapies/group-sauna-steam.png",
  "ayurvedic-massage-herbal-steam": "/images/therapies/ayurvedic-massage-herbal-steam.png",
  "ayurvedic-massage-sauna-steam": "/images/therapies/massage-sauna-steam.png",
  "headMassageShiroDhara": "/images/therapies/head-massage-shirodhara.png",
  "bastiCombination": "/images/therapies/basti-combination.png",
  "shiro-dhara-seven-day": "/images/therapies/shirodhara-seven-days.png",
  "matra-basti-one-week": "/images/therapies/matra-basti-one-week.png",
  "ayurvedic-facial": "/images/therapies/ayurvedic-facial.png",
  "acupuncture": "/images/therapies/acupuncture.png",
  "leechTherapy": "/images/therapies/leech-therapy.png",
  "kothiMusaKhil": "/images/therapies/kothi-musa-khil.png",
  "detox-foot-spa": "/images/therapies/detox-foot-spa.png"
};

function therapyImage(id: string) {
  return therapyImages[id] ?? "/images/therapies/ayurvedic-massage.png";
}

export default function TherapyCards({
  categories,
}: {
  categories: readonly TherapyCategory[];
}) {
  return (
    <div className="mt-8 space-y-12 sm:mt-10">
      {categories.map((category) => (
        <section
          key={category.id}
          aria-labelledby={`${category.id}-heading`}
          className="space-y-5"
        >
          <div className="max-w-2xl">
            <h2
              id={`${category.id}-heading`}
              className="font-heading text-3xl font-semibold leading-tight text-primary sm:text-4xl"
            >
              {category.title}
            </h2>
          </div>

          <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {category.services.map((service) => (
              <li key={service.id} className="list-none">
                <article className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-shadow hover:shadow-md">
                  <div className="relative aspect-[4/3] w-full bg-primary/5">
                    <Image
                      src={therapyImage(service.id)}
                      alt={service.name}
                      fill
                      sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="space-y-4 p-5">
                    <div className="space-y-2">
                      <h3 className="font-heading text-2xl font-semibold leading-tight text-primary">
                        {service.name}
                      </h3>
                      <p className="font-body text-sm font-semibold tracking-wide text-primary">
                        <span className="sr-only">Price: </span>
                        {service.price}
                      </p>
                    </div>

                    {service.slug ? (
                      <Link
                        href={`/services/therapies/${service.slug}`}
                        className={`inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-3 font-body text-sm font-semibold text-background transition-colors hover:bg-primary/90 ${focusRing}`}
                      >
                        View therapy details
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    ) : (
                      <p className="font-body text-sm text-muted">
                        Please contact the centre for more details.
                      </p>
                    )}
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}