import type { MetadataRoute } from "next";
import { ALL_SLUG, collections, pages, products, site } from "@/lib/content";
import { absoluteUrl } from "@/lib/asset";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    `/collections/${ALL_SLUG}`,
    ...collections.map((c) => `/collections/${c.slug}`),
    ...products.map((p) => `/products/${p.slug}`),
    "/about",
    "/contact",
    ...pages.policies.map((p) => `/policies/${p.slug}`),
  ];
  return paths.map((p) => ({ url: p === "/" ? `${site.seo.url}/` : absoluteUrl(site.seo.url, p) }));
}
