import type { MetadataRoute } from "next";
import { packages } from "@/data/packages";
import { featuredTherapies } from "@/data/therapies";
import { siteOrigin } from "@/lib/site-metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];

  const paths = [
    "/",
    "/about",
    "/membership",
    "/services/therapies",
    "/services/packages",
    ...featuredTherapies.map(({ slug }) => `/services/therapies/${slug}`),
    ...packages.map(({ slug }) => `/services/packages/${slug}`),
  ];

  return paths.map((path) => ({ url: new URL(path, siteOrigin).href }));
}
