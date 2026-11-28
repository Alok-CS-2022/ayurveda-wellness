import Image from "next/image";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[36rem] items-center overflow-hidden bg-primary text-background sm:min-h-[40rem] lg:min-h-[min(48rem,85svh)]"
    >
      <Image
        src="/images/hero-ayurveda.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[62%_center] lg:object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/25"
      />

      <div className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="max-w-xl lg:max-w-2xl">
          <p className="flex items-center gap-4 font-body text-xs font-semibold uppercase tracking-[0.25em] text-background/90">
            <span aria-hidden="true" className="h-px w-10 bg-accent" />
            A Moment of Stillness
          </p>

          <h1
            id="hero-heading"
            className="mt-7 font-heading text-5xl font-medium leading-[1.06] tracking-tight text-background sm:text-6xl lg:text-7xl xl:text-8xl"
          >
            Relax. Renew. Rejuvenate.
          </h1>

          <p className="mt-7 max-w-lg font-body text-base leading-relaxed text-background/90 sm:text-lg">
            Unhurried massage and Ayurvedic-inspired therapies, offered in a
            quiet setting designed to help you slow down, breathe, and feel at
            ease.
          </p>

          <div className="mt-9 flex items-center gap-3 border-t border-background/25 pt-5">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
            <p className="font-body text-sm tracking-wide text-background/90">
              Traditional Therapies · Wellness Packages
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}