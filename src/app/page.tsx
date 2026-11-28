import { catalogPackages, featuredCatalogTherapies } from "@/lib/catalog";
﻿import Hero from "@/components/home/Hero";
import FeaturedTreatments from "@/components/home/FeaturedTreatments";
import TherapyShowcase from "@/components/home/TherapyShowcase";
import SpaPackages from "@/components/home/SpaPackages";
import ContactSection from "@/components/home/ContactSection";
import { homeDescription, homeTitle, pageMetadata } from "@/lib/site-metadata";

export const metadata = pageMetadata("/", homeTitle, homeDescription);

export default async function Home() {
  const [therapies, packages] = await Promise.all([featuredCatalogTherapies(), catalogPackages()]);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Hero />
      <FeaturedTreatments therapies={therapies} />
      {therapies.length > 0 && <TherapyShowcase therapies={therapies} />}
      <SpaPackages packages={packages} />
      <ContactSection />
    </div>
  );
}

