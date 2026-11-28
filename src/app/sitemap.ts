import type { MetadataRoute } from "next";
import { catalogPackages, publishedTherapySlugs } from "@/lib/catalog";
import { siteOrigin } from "@/lib/site-metadata";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!siteOrigin) return [];

  const [therapySlugs, packages] = await Promise.all([publishedTherapySlugs(), catalogPackages()]);
  const paths = [
    "/",
    "/about",
    "/membership",
    "/services/therapies",
    "/services/packages",
    ...therapySlugs.map((slug) => `/services/therapies/${slug}`),
    ...packages.map(({ slug }) => `/services/packages/${slug}`),
  ];

  return paths.map((path) => ({ url: new URL(path, siteOrigin).href }));
}
