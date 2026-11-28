import "server-only";
import { connection } from "next/server";
import { cache } from "react";
import { packages } from "@/data/packages";
import { featuredTherapies, therapyCategories } from "@/data/therapies";
import * as database from "@/lib/db/catalog";
import type { TherapyDetail } from "@/types/services";

export function catalogSource(): "static" | "database" {
  const source = process.env.CATALOG_SOURCE;
  if (source !== "static" && source !== "database") {
    throw new Error("Set CATALOG_SOURCE to static or database.");
  }
  return source;
}

async function usesDatabase(): Promise<boolean> {
  if (catalogSource() === "static") return false;
  // Keep database reads out of the build and the full-route cache.
  await connection();
  return true;
}

export async function featuredCatalogTherapies() {
  return await usesDatabase() ? database.listFeaturedTherapies() : featuredTherapies;
}

export async function catalogTherapyCategories() {
  return await usesDatabase() ? database.listTherapyCategories() : therapyCategories;
}

export async function catalogPackages() {
  return await usesDatabase() ? database.listPackages() : packages;
}

export const catalogTherapy = cache(async (slug: string): Promise<TherapyDetail | null> =>
  await usesDatabase()
    ? database.findTherapy(slug)
    : featuredTherapies.find((therapy) => therapy.slug === slug) ?? null,
);

export const catalogPackage = cache(async (slug: string) =>
  await usesDatabase()
    ? database.findPackage(slug)
    : packages.find((entry) => entry.slug === slug) ?? null,
);

export async function publishedTherapySlugs() {
  return await usesDatabase()
    ? database.listPublishedTherapySlugs()
    : featuredTherapies.map(({ slug }) => slug);
}
